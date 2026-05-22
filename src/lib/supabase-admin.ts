import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { EnergyGoal } from "@/types";

// ── Admin Client (service role — server only) ─────────────────────────
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

// ── Goal to EnergyGoal enum mapper ────────────────────────────────────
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
