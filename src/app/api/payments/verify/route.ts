import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { supabaseAdmin } from "@/lib/supabase/admin";

const schema = z.object({
  bookingRef: z.string().min(1),
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookingRef, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
      schema.parse(body);

    const isValid = verifyRazorpaySignature(
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature
    );

    if (!isValid) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    const { data: booking } = await supabaseAdmin
      .from("bookings")
      .select("id, amount_paise")
      .eq("booking_ref", bookingRef)
      .single();

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    const idempotencyKey = `${razorpayOrderId}:${razorpayPaymentId}`;

    const { data: existing } = await supabaseAdmin
      .from("payments")
      .select("id")
      .eq("idempotency_key", idempotencyKey)
      .maybeSingle();

    if (!existing) {
      await supabaseAdmin.from("payments").insert({
        booking_id: booking.id,
        amount_paise: booking.amount_paise,
        method: "online",
        status: "paid",
        razorpay_order_id: razorpayOrderId,
        razorpay_payment_id: razorpayPaymentId,
        razorpay_signature: razorpaySignature,
        idempotency_key: idempotencyKey,
      });

      await supabaseAdmin
        .from("bookings")
        .update({
          payment_status: "paid",
          booking_status: "confirmed",
          razorpay_payment_id: razorpayPaymentId,
        })
        .eq("id", booking.id);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    console.error("[payments/verify]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
