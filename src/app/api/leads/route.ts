import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createLead } from "@/features/leads/repository";

const leadSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email().optional().or(z.literal("")),
  productInterest: z.array(z.string()).optional(),
  message: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = leadSchema.parse(body);

    const lead = await createLead({
      name: data.name,
      phone: data.phone,
      email: data.email || undefined,
      productInterest: data.productInterest,
      message: data.message,
      source: data.source ?? "website",
    });

    return NextResponse.json({ id: lead.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid data", details: error.issues },
        { status: 400 }
      );
    }
    console.error("[leads/POST]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
