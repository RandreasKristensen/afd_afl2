import { verifySession } from "@/lib/session";
import type { Role } from "@/lib/types";
export async function RequireRole({ role }: {
    role: Role;
}) {
    await verifySession(role);
    return null;
}
