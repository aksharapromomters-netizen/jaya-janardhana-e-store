import * as crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

export const handler = async (event: any, context: any) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const body = JSON.parse(event.body || '{}');
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            formData
        } = body;

        const secret = process.env.RAZORPAY_KEY_SECRET as string;

        const generated_signature = crypto
            .createHmac('sha256', secret)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest('hex');

        if (generated_signature !== razorpay_signature) {
            return {
                statusCode: 400,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ error: 'Invalid signature' }),
            };
        }

        // Signature is valid, proceed to insert into Supabase
        const supabaseUrl = process.env.SUPABASE_URL as string;
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string;

        const supabase = createClient(supabaseUrl, supabaseServiceKey);

        const today = new Date();
        const nextDeliveryDate = new Date(today);
        nextDeliveryDate.setDate(today.getDate() + 30);

        const subscriptionData = {
            user_email: formData.user_email,
            user_phone: formData.user_phone,
            shipping_address: formData.shipping_address,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
            plan_name: "Monthly Pooja Kit",
            amount: 450,
            interval: "monthly",
            status: "active",
            start_date: today.toISOString(),
            next_delivery_date: nextDeliveryDate.toISOString(),
        };

        const { data, error } = await supabase
            .from('subscriptions')
            .insert([subscriptionData]);

        if (error) {
            console.error("Supabase insert error:", error);
            throw error;
        }

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ success: true }),
        };
    } catch (error: any) {
        console.error("Error verifying payment:", error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ error: 'Internal Server Error', details: error.message }),
        };
    }
};
