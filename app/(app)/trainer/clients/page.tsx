import { Suspense } from "react";
import Link from "next/link";
import { Loading } from "@/components/loading";
import { api } from "@/lib/api";
import { verifySession } from "@/lib/session";
import type { User } from "@/lib/types";

// Pattern for every list page:
// static shell (title, button) renders instantly, data streams in behind <Suspense>.
export default function ClientsPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="page-title">Clients</h1>
        <Link href="/trainer/clients/new" className="btn">
          New client
        </Link>
      </div>
      <Suspense fallback={<Loading what="clients" />}>
        <ClientList />
      </Suspense>
    </>
  );
}

async function ClientList() {
  await verifySession("PersonalTrainer");
  const clients = await api<User[]>("/Users/Clients");

  if (clients.length === 0) return <p className="text-lilac">No clients yet.</p>;

  return (
    <ul className="card divide-y divide-violet p-0">
      {clients.map((client) => (
        <li key={client.userId} className="px-6 py-4">
          <p className="font-medium">
            {client.firstName} {client.lastName}
          </p>
          <p className="text-sm text-lilac">{client.email}</p>
        </li>
      ))}
    </ul>
  );
}
