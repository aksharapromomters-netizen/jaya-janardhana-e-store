import Razorpay from 'razorpay';

export const handler = async (event: any, context: any) => {
    try {
        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID as string,
            key_secret: process.env.RAZORPAY_KEY_SECRET as string,
        });

        let amount = 45000;
        if (event.body) {
            try {
                const body = JSON.parse(event.body);
                if (body.amount) {
                    amount = body.amount;
                }
            } catch (e) {
                // Ignore parse errors, fallback to 45000
            }
        }

        const options = {
            amount: amount,
            currency: "INR",
            receipt: `receipt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        };

        const order = await razorpay.orders.create(options);

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id: order.id,
                amount: order.amount,
                currency: order.currency,
                receipt: order.receipt,
            }),
        };
    } catch (error: any) {
        console.error("Error creating order:", error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ error: 'Failed to create Razorpay order', details: error.message }),
        };
    }
};
