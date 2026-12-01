import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/razorpay";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";

  if (!verifyWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: { event: string; payload: Record<string, unknown> };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const paymentEntity = (event.payload as any)?.payment?.entity;
  if (!paymentEntity) return NextResponse.json({ received: true });

  const orderId: string = paymentEntity.order_id;
  const paymentId: string = paymentEntity.id;
  const idempotencyKey = `${orderId}:${paymentId}`;

  // Idempotency — skip if already processed
  const { data: existing } = await supabaseAdmin
    .from("payments")
    .select("id")
    .eq("idempotency_key", idempotencyKey)
    .maybeSingle();

  if (existing) return NextResponse.json({ received: true });

  if (event.event === "payment.captured") {
    const { data: booking } = await supabaseAdmin
      .from("bookings")
      .select("id")
      .eq("razorpay_order_id", orderId)
      .single();

    if (booking) {
      await supabaseAdmin
        .from("bookings")
        .update({
          payment_status: "paid",
          booking_status: "confirmed",
          razorpay_payment_id: paymentId,
        })
        .eq("id", booking.id);

      await supabaseAdmin.from("payments").insert({
        booking_id: booking.id,
        amount_paise: paymentEntity.amount,
        method: "online",
        status: "paid",
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: signature,
        idempotency_key: idempotencyKey,
      });
    }
  }

  if (event.event === "payment.failed") {
    const { data: booking } = await supabaseAdmin
      .from("bookings")
      .select("id")
      .eq("razorpay_order_id", orderId)
      .single();

    if (booking) {
      await supabaseAdmin
        .from("bookings")
        .update({ payment_status: "failed" })
        .eq("id", booking.id);
    }
  }

  return NextResponse.json({ received: true });
}
