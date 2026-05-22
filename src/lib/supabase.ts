import { createBrowserClient, createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// ── Browser Client (use in Client Components) ─────────────────────────
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

// ── Server Client (use in Server Components + API Routes) ─────────────
export async function createServerSupabaseClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value; },
        set(name: string, value: string, options: any) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options: any) {
          cookieStore.set({ name, value: "", ...options });
        },
      },
    }
  );
}

// ── Admin Client (service role — server only) ─────────────────────────
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

// ── Goal to EnergyGoal enum mapper ────────────────────────────────────
import type { EnergyGoal } from "@/types";

export function mapGoalToEnergyGoal(goal?: string): EnergyGoal {
  if (!goal) return "wealth";
  const mapping: Record<string, EnergyGoal> = {
    money: "wealth",
    love: "love",
    health: "health",
    career: "wealth",
    power: "power",
    "inner-peace": "protection",
    confidence: "power",
    communication: "power",
    spiritual: "protection",
    wealth: "wealth",
    protection: "protection",
  };
  return mapping[goal] || "wealth";
}
