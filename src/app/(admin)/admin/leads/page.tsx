import { supabaseAdmin } from "@/lib/supabase/admin";

async function getLeads() {
  try {
    const { data } = await supabaseAdmin
      .from("leads")
      .select("id, name, phone, email, product_interest, source, status, created_at")
      .order("created_at", { ascending: false })
      .limit(50);
    return data ?? [];
  } catch {
    return [];
  }
}

const STATUS_STYLES: Record<string, string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  qualified: "bg-purple-100 text-purple-800",
  converted: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-800",
};

export default async function AdminLeadsPage() {
  const leads = await getLeads();

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="font-heading font-bold text-2xl text-charcoal">Leads</h1>
        <p className="text-muted text-sm mt-1">{leads.length} total leads</p>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-ivory">
                <th className="text-left px-4 py-3 font-medium text-muted">Name</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Contact</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Products</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Source</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Status</th>
                <th className="text-left px-4 py-3 font-medium text-muted">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-muted">
                    No leads yet
                  </td>
                </tr>
              ) : (
                leads.map((l) => (
                  <tr key={l.id} className="hover:bg-ivory/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-charcoal">{l.name}</td>
                    <td className="px-4 py-3">
                      <p className="text-charcoal">{l.phone}</p>
                      {l.email && <p className="text-muted text-xs">{l.email}</p>}
                    </td>
                    <td className="px-4 py-3 text-muted text-xs max-w-[160px] truncate">
                      {(l.product_interest as string[])?.join(", ") || "—"}
                    </td>
                    <td className="px-4 py-3 text-muted">{l.source}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[l.status] ?? ""}`}>
                        {l.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted text-xs">
                      {new Date(l.created_at).toLocaleDateString("en-IN")}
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
