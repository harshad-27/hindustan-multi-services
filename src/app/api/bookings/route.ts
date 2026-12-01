import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generateBookingRef } from "@/lib/utils";

const bookingSchema = z.object({
  customerName: z.string().min(2),
  customerPhone: z.string().regex(/^[6-9]\d{9}$/),
  customerEmail: z.string().email().optional().or(z.literal("")),
  customerType: z.string().min(1),
  fullAddress: z.string().min(5),
  building: z.string().min(1),
  flat: z.string().min(1),
  landmark: z.string().optional(),
  area: z.string().min(1),
  city: z.string().min(1),
  pinCode: z.string().regex(/^\d{6}$/),
  products: z.array(z.string()).min(1),
  approximateArea: z.string().optional(),
  installationTimeline: z.string().min(1),
  notes: z.string().optional(),
  visitDate: z.string().min(1),
  visitSlot: z.string().min(1),
  paymentMethod: z.enum(["online", "cash"]),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = bookingSchema.parse(body);

    const bookingRef = generateBookingRef();

    // TODO Phase 4: persist to Supabase, create Razorpay order for online payment
    // For now return the booking reference
    return NextResponse.json({ bookingRef, status: "pending" }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid booking data", details: error.issues },
        { status: 400 }
      );
    }
    console.error("[bookings/POST]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
