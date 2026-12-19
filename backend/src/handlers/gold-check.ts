import { GoldCheck } from '../lib/models';
import connectDB from '../lib/db';
import { goldCheckSchema, validationError } from '../lib/validation';
import { allowRequest, requestKey } from '../lib/rate-limit';

export async function POST(request: Request) {
  try {
    if (!allowRequest(requestKey(request, "gold-check"))) {
      return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }
    const parsed = goldCheckSchema.safeParse(await request.json());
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
      goldType,
      weight,
      purity,
      currentPrice,
    } = parsed.data;

    // Calculate gold value
    const purityMultiplier = purity / 100;
    const goldValue = weight * purityMultiplier * currentPrice;

    // Calculate market value (with some margin for business)
    const marketValue = goldValue * 0.95; // 5% margin

    // Generate unique transaction ID
    const transactionId = `GC-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Create gold check data
    const goldCheckData = {
      transactionId,
      customerName,
      customerPhone,
      customerEmail: customerEmail || '',
      goldType,
      weight,
      purity,
      currentPrice,
      goldValue,
      marketValue,
      timestamp: new Date(),
      status: 'completed'
    };

    // Save to MongoDB
    const savedGoldCheck = await GoldCheck.create(goldCheckData);

    return Response.json({
      success: true,
      data: {
        transactionId: savedGoldCheck.transactionId,
        goldType: savedGoldCheck.goldType,
        weight: savedGoldCheck.weight,
        purity: savedGoldCheck.purity,
        currentPrice: savedGoldCheck.currentPrice,
        goldValue: savedGoldCheck.goldValue,
        marketValue: savedGoldCheck.marketValue,
        timestamp: savedGoldCheck.timestamp,
        status: savedGoldCheck.status,
      },
      message: 'Gold check completed successfully and saved to database'
    });

  } catch (error) {
    console.error('Gold check error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({
    message: 'Gold Check API - Use POST method to check gold',
    requiredFields: ['customerName', 'customerPhone', 'goldType', 'weight', 'purity', 'currentPrice'],
    optionalFields: ['customerEmail']
  });
}
