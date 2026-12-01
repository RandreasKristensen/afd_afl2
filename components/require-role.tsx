import { verifySession } from "@/lib/session";
import type { Role } from "@/lib/types";

// For pages without a data component: checks the role, renders nothing.
export async function RequireRole({ role }: { role: Role }) {
  await verifySession(role);
  return null;
}
