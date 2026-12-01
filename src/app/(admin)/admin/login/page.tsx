import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin Login" };

export default async function AdminLoginPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/admin");

  return (
    <div className="min-h-screen bg-forest flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-brass rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-heading font-bold text-lg">H</span>
          </div>
          <h1 className="font-heading font-bold text-2xl text-ivory">Admin Login</h1>
          <p className="text-ivory/60 text-sm mt-1">Hindustan Multi Services</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
