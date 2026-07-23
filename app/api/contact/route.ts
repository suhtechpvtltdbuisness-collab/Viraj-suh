import { UserInquiry } from '@/lib/models';
import connectDB from '@/lib/mongodb';
import { contactSchema, validationError } from '@/lib/validation';
import { allowRequest, requestKey } from '@/lib/rate-limit';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    if (!allowRequest(requestKey(request, "contact"))) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }
    const parsed = contactSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: validationError(parsed.error.issues) },
        { status: 400 },
      );
    }

    await connectDB();

    const {
      name,
      email,
      phone,
      subject,
      message,
      preferredContact,
      inquiryType,
    } = parsed.data;

    // Generate contact ID
    const contactId = `CT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Save to MongoDB
    const userInquiryData = {
      name,
      phone,
      email,
      inquiryType,
      message: `${subject}: ${message}`,
      timestamp: new Date(),
      status: 'new'
    };

    const savedUserInquiry = await UserInquiry.create(userInquiryData);

    return NextResponse.json({
      success: true,
      data: { contactId, status: savedUserInquiry.status },
      message: 'Contact form submitted successfully and saved to database',
      nextSteps: [
        'We will respond within 24 hours',
        'For urgent inquiries, please call our helpline',
        'Check your email for confirmation'
      ]
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Contact API - Use POST method to submit contact form',
    requiredFields: ['name', 'email', 'phone', 'subject', 'message'],
    optionalFields: ['preferredContact', 'inquiryType'],
    inquiryTypes: ['general', 'gold-check', 'gold-sell', 'loan', 'urgent']
  });
}
