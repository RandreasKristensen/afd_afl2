import { Suspense } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { verifySession } from "@/lib/session";
import type { User } from "@/lib/types";

// Reference pattern for every page:
// static shell (title, links) renders instantly, data streams in behind <Suspense>.
export default function ClientsPage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="page-title">Clients</h1>
        <Link href="/trainer/clients/new" className="btn">
          New client
        </Link>
      </div>
      <Suspense fallback={<p className="text-gray-500">Loading clients...</p>}>
        <ClientList />
      </Suspense>
    </>
  );
}

async function ClientList() {
  await verifySession("PersonalTrainer");
  const clients = await api<User[]>("/Users/Clients");

  if (clients.length === 0) return <p>No clients yet.</p>;

  return (
    <ul className="card divide-y divide-gray-200 p-0">
      {clients.map((client) => (
        <li key={client.userId} className="p-4">
          <p className="font-medium">
            {client.firstName} {client.lastName}
          </p>
          <p className="text-sm text-gray-500">{client.email}</p>
        </li>
      ))}
    </ul>
  );
}
