import { supabaseAdmin } from "@/lib/supabase/admin";
import { formatCurrency } from "@/lib/utils";

async function getBookings() {
  try {
    const { data } = await supabaseAdmin
      .from("bookings")
      .select("id, booking_ref, customer_name, customer_phone, visit_date, visit_slot, products, booking_status, payment_status, payment_method, amount_paise, created_at")
      .order("created_at", { ascending: false })
      .limit(50);
    return data ?? [];
  } catch {
    return [];
  }
}

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  completed: "bg-blue-100 text-blue-800",
  cancelled: "bg-red-100 text-red-800",
  rescheduled: "bg-purple-100 text-purple-800",
};

const PAYMENT_STYLES: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  paid: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  refunded: "bg-gray-100 text-gray-800",
};

export default async function AdminBookingsPage() {
  const bookings = await getBookings();

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="font-heading font-bold text-2xl text-charcoal">Bookings</h1>
        <p className="text-muted text-sm mt-1">{bookings.length} total bookings</p>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-ivory">
                <th className="text-left px-4 py-3 font-medium text-muted">Ref</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Customer</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Visit Date</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Products</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Payment</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Status</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-muted">
                    No bookings yet
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-ivory/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-charcoal">{b.booking_ref}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-charcoal">{b.customer_name}</p>
                      <p className="text-muted text-xs">{b.customer_phone}</p>
                    </td>
                    <td className="px-4 py-3 text-charcoal">
                      <p>{new Date(b.visit_date).toLocaleDateString("en-IN")}</p>
                      <p className="text-muted text-xs">{b.visit_slot}</p>
                    </td>
                    <td className="px-4 py-3 text-muted text-xs max-w-[160px] truncate">
                      {(b.products as string[]).join(", ")}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${PAYMENT_STYLES[b.payment_status] ?? ""}`}>
                        {b.payment_method === "cash" ? "Cash" : "Online"} · {b.payment_status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[b.booking_status] ?? ""}`}>
                        {b.booking_status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-charcoal font-medium">
                      {formatCurrency(b.amount_paise)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
