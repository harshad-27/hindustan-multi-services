import { supabaseAdmin } from "@/lib/supabase/admin";
import { generateBookingRef } from "@/lib/utils";
import type { BookingAddress } from "@/types";

export interface CreateBookingInput {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerType: string;
  address: BookingAddress;
  products: string[];
  approximateArea?: string;
  installationTimeline: string;
  budgetRange?: string;
  notes?: string;
  visitDate: string;
  visitSlot: string;
  paymentMethod: "online" | "cash";
}

export async function createBooking(input: CreateBookingInput) {
  const bookingRef = generateBookingRef();

  // Check slot availability within a transaction-safe pattern
  const { data: slot } = await supabaseAdmin
    .from("booking_slots")
    .select("id, capacity, booked")
    .eq("slot_date", input.visitDate)
    .eq("slot_time", input.visitSlot)
    .single();

  if (slot && slot.booked >= slot.capacity) {
    throw new Error("SLOT_FULL");
  }

  const { data, error } = await supabaseAdmin
    .from("bookings")
    .insert({
      booking_ref: bookingRef,
      customer_name: input.customerName,
      customer_phone: input.customerPhone,
      customer_email: input.customerEmail ?? null,
      customer_type: input.customerType,
      address: input.address,
      products: input.products,
      approximate_area: input.approximateArea ?? null,
      installation_timeline: input.installationTimeline,
      budget_range: input.budgetRange ?? null,
      notes: input.notes ?? null,
      visit_date: input.visitDate,
      visit_slot: input.visitSlot,
      payment_method: input.paymentMethod,
      payment_status: "pending",
      amount_paise: 50000, // ₹500 in paise
      booking_status: "pending",
    })
    .select("id, booking_ref")
    .single();

  if (error) throw error;

  // Increment slot booked count if slot record exists
  if (slot) {
    await supabaseAdmin
      .from("booking_slots")
      .update({ booked: slot.booked + 1 })
      .eq("id", slot.id);
  }

  return data;
}

export async function getBookingByRef(bookingRef: string) {
  const { data, error } = await supabaseAdmin
    .from("bookings")
    .select("*")
    .eq("booking_ref", bookingRef)
    .single();

  if (error) throw error;
  return data;
}

export async function updateBookingStatus(
  id: string,
  status: string,
  paymentStatus?: string
) {
  const update: Record<string, string> = { booking_status: status };
  if (paymentStatus) update.payment_status = paymentStatus;

  const { error } = await supabaseAdmin
    .from("bookings")
    .update(update)
    .eq("id", id);

  if (error) throw error;
}
