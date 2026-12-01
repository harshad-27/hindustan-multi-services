import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createRazorpayOrder } from "@/lib/razorpay";
import { supabaseAdmin } from "@/lib/supabase/admin";

const schema = z.object({ bookingRef: z.string().min(1) });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookingRef } = schema.parse(body);

    const { data: booking, error } = await supabaseAdmin
      .from("bookings")
      .select("id, amount_paise, payment_status")
      .eq("booking_ref", bookingRef)
      .single();

    if (error || !booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    if (booking.payment_status === "paid") {
      return NextResponse.json({ error: "Already paid" }, { status: 409 });
    }

    const order = await createRazorpayOrder(booking.amount_paise, bookingRef);

    await supabaseAdmin
      .from("bookings")
      .update({ razorpay_order_id: order.id })
      .eq("id", booking.id);

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    console.error("[payments/create-order]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
