"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
export function NavLink({ href, children }: {
    href: string;
    children: ReactNode;
}) {
    const active = usePathname().startsWith(href);
    return (<Link href={href} className={active ? "font-semibold text-neon" : "text-lilac hover:text-mist"}>
      {children}
    </Link>);
}
