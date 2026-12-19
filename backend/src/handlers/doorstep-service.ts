import { DoorStepService } from '../lib/models';
import connectDB from '../lib/db';
import { doorstepSchema, validationError } from '../lib/validation';
import { allowRequest, requestKey } from '../lib/rate-limit';

export async function POST(request: Request) {
  try {
    if (!allowRequest(requestKey(request, "doorstep-service"))) {
      return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }
    const parsed = doorstepSchema.safeParse(await request.json());
    if (!parsed.success) {
      return Response.json(
        { error: validationError(parsed.error.issues) },
        { status: 400 },
      );
    }

    await connectDB();

    const {
      customerName,
      customerPhone,
      customerEmail,
      serviceType,
      address,
      preferredDate,
      preferredTime,
      additionalNotes,
    } = parsed.data;

    // Generate service ID
    const serviceId = `DS-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Save to MongoDB
    const doorStepServiceData = {
      customerName,
      customerPhone,
      customerEmail: customerEmail || '',
      serviceType,
      address,
      preferredDate,
      preferredTime,
      additionalNotes: additionalNotes || '',
      timestamp: new Date(),
      status: 'pending'
    };

    const savedDoorStepService = await DoorStepService.create(doorStepServiceData);

    return Response.json({
      success: true,
      data: {
        _id: savedDoorStepService._id,
        customerName: savedDoorStepService.customerName,
        customerPhone: savedDoorStepService.customerPhone,
        serviceType: savedDoorStepService.serviceType,
        address: savedDoorStepService.address,
        preferredDate: savedDoorStepService.preferredDate,
        preferredTime: savedDoorStepService.preferredTime,
        status: savedDoorStepService.status,
        timestamp: savedDoorStepService.timestamp,
      },
      message: 'Door-step service request submitted successfully and saved to database',
      nextSteps: [
        'Our team will contact you within 2 hours to confirm your appointment',
        'Please keep your ID proof and gold items ready',
        'Our expert will visit your location at the scheduled time',
        'Service will be completed at your doorstep'
      ]
    });

  } catch (error) {
    console.error('Door-step service error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({
    message: 'Door-step Service API - Use POST method to request door-step service',
    requiredFields: ['customerName', 'customerPhone', 'serviceType', 'address', 'preferredDate', 'preferredTime'],
    optionalFields: ['customerEmail', 'additionalNotes'],
    serviceTypes: ['gold-check', 'gold-sell', 'loan']
  });
}
