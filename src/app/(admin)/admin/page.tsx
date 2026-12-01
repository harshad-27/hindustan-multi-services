import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { CalendarDays, Users, TrendingUp, Clock } from "lucide-react";

async function getDashboardStats() {
  try {
    const [bookingsRes, leadsRes, todayRes] = await Promise.all([
      supabaseAdmin.from("bookings").select("id, booking_status, payment_status", { count: "exact" }),
      supabaseAdmin.from("leads").select("id, status", { count: "exact" }),
      supabaseAdmin
        .from("bookings")
        .select("id")
        .eq("visit_date", new Date().toISOString().split("T")[0]),
    ]);

    const bookings = bookingsRes.data ?? [];
    const leads = leadsRes.data ?? [];

    return {
      totalBookings: bookingsRes.count ?? 0,
      confirmedBookings: bookings.filter((b) => b.booking_status === "confirmed").length,
      pendingBookings: bookings.filter((b) => b.booking_status === "pending").length,
      todayBookings: todayRes.data?.length ?? 0,
      totalLeads: leadsRes.count ?? 0,
      newLeads: leads.filter((l) => l.status === "new").length,
      paidBookings: bookings.filter((b) => b.payment_status === "paid").length,
    };
  } catch {
    return {
      totalBookings: 0,
      confirmedBookings: 0,
      pendingBookings: 0,
      todayBookings: 0,
      totalLeads: 0,
      newLeads: 0,
      paidBookings: 0,
    };
  }
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const cards = [
    { label: "Total Bookings", value: stats.totalBookings, icon: CalendarDays, sub: `${stats.confirmedBookings} confirmed` },
    { label: "Today's Visits", value: stats.todayBookings, icon: Clock, sub: "Scheduled today" },
    { label: "Total Leads", value: stats.totalLeads, icon: Users, sub: `${stats.newLeads} new` },
    { label: "Paid Bookings", value: stats.paidBookings, icon: TrendingUp, sub: "Online payments" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-charcoal">Dashboard</h1>
        <p className="text-muted text-sm mt-1">
          {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
        {cards.map(({ label, value, icon: Icon, sub }) => (
          <div key={label} className="bg-white rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-muted text-sm">{label}</p>
              <div className="w-9 h-9 bg-forest/10 rounded-lg flex items-center justify-center">
                <Icon className="w-4 h-4 text-forest" />
              </div>
            </div>
            <p className="font-heading font-bold text-3xl text-charcoal">{value}</p>
            <p className="text-muted text-xs mt-1">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-border p-6">
          <h2 className="font-heading font-semibold text-charcoal mb-4">Booking Status</h2>
          <div className="space-y-3">
            {[
              { label: "Pending", value: stats.pendingBookings, color: "bg-yellow-400" },
              { label: "Confirmed", value: stats.confirmedBookings, color: "bg-forest" },
              { label: "Paid Online", value: stats.paidBookings, color: "bg-brass" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                <span className="text-sm text-charcoal flex-1">{item.label}</span>
                <span className="font-semibold text-charcoal text-sm">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6">
          <h2 className="font-heading font-semibold text-charcoal mb-4">Quick Actions</h2>
          <div className="space-y-2">
            {[
              { href: "/admin/bookings", label: "View all bookings" },
              { href: "/admin/leads", label: "View all leads" },
              { href: "/book-site-visit", label: "Open booking form ↗", external: true },
            ].map((action) => (
              <a
                key={action.href}
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between px-4 py-3 rounded-lg border border-border hover:border-forest/30 hover:bg-ivory transition-colors text-sm text-charcoal"
              >
                {action.label}
                <span className="text-muted">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
