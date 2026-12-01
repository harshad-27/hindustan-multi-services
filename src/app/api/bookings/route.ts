import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createBooking } from "@/features/bookings/repository";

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

    const booking = await createBooking({
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      customerEmail: data.customerEmail || undefined,
      customerType: data.customerType,
      address: {
        fullAddress: data.fullAddress,
        building: data.building,
        flat: data.flat,
        landmark: data.landmark ?? "",
        area: data.area,
        city: data.city,
        pinCode: data.pinCode,
        mapsLink: null,
      },
      products: data.products,
      approximateArea: data.approximateArea,
      installationTimeline: data.installationTimeline,
      notes: data.notes,
      visitDate: data.visitDate,
      visitSlot: data.visitSlot,
      paymentMethod: data.paymentMethod,
    });

    return NextResponse.json(
      { bookingRef: booking.booking_ref, status: "pending" },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid booking data", details: error.issues },
        { status: 400 }
      );
    }
    if (error instanceof Error && error.message === "SLOT_FULL") {
      return NextResponse.json(
        { error: "Selected slot is no longer available. Please choose another." },
        { status: 409 }
      );
    }
    console.error("[bookings/POST]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
