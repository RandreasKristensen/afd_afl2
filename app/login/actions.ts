"use server";

import { redirect } from "next/navigation";
import { api } from "@/lib/api";
import { deleteToken, saveToken } from "@/lib/session";

export type LoginState = { error: string } | undefined;

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  try {
    const { jwt } = await api<{ jwt: string }>("/Users/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    await saveToken(jwt);
  } catch {
    return { error: "Wrong email or password" };
  }

  // Outside try/catch: redirect() works by throwing.
  redirect("/");
}

export async function logout() {
  await deleteToken();
  redirect("/login");
}
