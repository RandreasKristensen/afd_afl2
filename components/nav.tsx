import { logout } from "@/app/login/actions";
import { verifySession } from "@/lib/session";
import type { Role } from "@/lib/types";
import { NavLink } from "./nav-link";

export const navLinks: Record<Role, { href: string; label: string }[]> = {
  Manager: [{ href: "/manager/trainers/new", label: "New trainer" }],
  PersonalTrainer: [
    { href: "/trainer/programs", label: "Programs" },
    { href: "/trainer/clients", label: "Clients" },
  ],
  Client: [{ href: "/client/programs", label: "My programs" }],
};

// Server Component: reads the role on the server, only the links reach the browser.
export async function Nav() {
  const { role, name } = await verifySession();

  return (
    <nav className="flex flex-1 flex-wrap items-center gap-4">
      {navLinks[role]?.map((link) => (
        <NavLink key={link.href} href={link.href}>
          {link.label}
        </NavLink>
      ))}
      <span className="ml-auto text-sm text-lilac">Hi, {name}</span>
      <form action={logout}>
        <button className="text-sm text-lilac hover:text-neon">Log out</button>
      </form>
    </nav>
  );
}
