import { GoldSale } from '@/lib/models';
import connectDB from '@/lib/mongodb';
import { goldSaleSchema, validationError } from '@/lib/validation';
import { allowRequest, requestKey } from '@/lib/rate-limit';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    if (!allowRequest(requestKey(request, "gold-sell"))) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }
    const parsed = goldSaleSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: validationError(parsed.error.issues) },
        { status: 400 },
      );
    }

    await connectDB();

    const {
      customerName,
      customerPhone,
      customerEmail,
      goldType,
      weight,
      purity,
      currentPrice,
      sellingPrice,
      customerAddress,
    } = parsed.data;

    // Calculate gold value
    const purityMultiplier = purity / 100;
    const goldValue = weight * purityMultiplier * currentPrice;

    // Generate unique transaction ID
    const transactionId = `GS-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Save to MongoDB
    const goldSaleData = {
      transactionId,
      customerName,
      customerPhone,
      customerEmail: customerEmail || '',
      customerAddress: customerAddress || '',
      goldType,
      weight,
      purity,
      currentPrice,
      sellingPrice,
      goldValue,
      timestamp: new Date(),
      status: 'pending'
    };

    const savedGoldSale = await GoldSale.create(goldSaleData);

    return NextResponse.json({
      success: true,
      data: {
        transactionId: savedGoldSale.transactionId,
        customerName: savedGoldSale.customerName,
        customerPhone: savedGoldSale.customerPhone,
        goldType: savedGoldSale.goldType,
        weight: savedGoldSale.weight,
        sellingPrice: savedGoldSale.sellingPrice,
        goldValue: savedGoldSale.goldValue,
        status: savedGoldSale.status,
      },
      message: 'Gold selling request submitted successfully and saved to database',
      nextSteps: [
        'Our team will contact you within 24 hours',
        'Please keep your ID proof ready',
        'Gold will be tested at our facility',
        'Payment will be processed after verification'
      ]
    });

  } catch (error) {
    console.error('Gold sell error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Gold Sell API - Use POST method to submit gold selling request',
    requiredFields: ['customerName', 'customerPhone', 'goldType', 'weight', 'purity', 'currentPrice', 'sellingPrice'],
    optionalFields: ['customerEmail', 'customerAddress', 'idProof', 'idNumber']
  });
}
