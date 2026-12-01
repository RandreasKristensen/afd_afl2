import { Suspense } from "react";
import { redirect } from "next/navigation";
import { navLinks } from "@/components/nav";
import { verifySession } from "@/lib/session";
export default function Home() {
    return (<Suspense>
      <RedirectToHome />
    </Suspense>);
}
async function RedirectToHome() {
    const { role } = await verifySession();
    return redirect(navLinks[role]?.[0].href ?? "/login");
}
