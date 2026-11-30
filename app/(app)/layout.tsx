import { Suspense, type ReactNode } from "react";
import { Nav } from "@/components/nav";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-violet bg-plum">
        <div className="mx-auto flex max-w-4xl items-center gap-6 p-4">
          <span className="text-lg font-bold">
            <span className="text-neon">Fit</span>ness
          </span>
          {/* Nav reads the session, so it streams in instead of blocking the header */}
          <Suspense>
            <Nav />
          </Suspense>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 p-4">{children}</main>
    </>
  );
}
