import { supabaseAdmin } from "@/lib/supabase/admin";
import type { Lead } from "@/types";

export interface CreateLeadInput {
  name: string;
  phone: string;
  email?: string;
  productInterest?: string[];
  message?: string;
  source?: string;
}

export async function createLead(input: CreateLeadInput) {
  const { data, error } = await supabaseAdmin
    .from("leads")
    .insert({
      name: input.name,
      phone: input.phone,
      email: input.email ?? null,
      product_interest: input.productInterest ?? [],
      message: input.message ?? null,
      source: input.source ?? "website",
    })
    .select("id")
    .single();

  if (error) throw error;
  return data;
}

export async function getLeads(options?: {
  status?: string;
  limit?: number;
  offset?: number;
}) {
  let query = supabaseAdmin
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (options?.status) query = query.eq("status", options.status);
  if (options?.limit) query = query.limit(options.limit);
  if (options?.offset) query = query.range(options.offset, (options.offset + (options.limit ?? 20)) - 1);

  const { data, error } = await query;
  if (error) throw error;
  return data;
}
