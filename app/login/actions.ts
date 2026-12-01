"use server";
import { redirect } from "next/navigation";
import { api } from "@/lib/api";
import { text, value, type FormState } from "@/lib/form";
import { deleteToken, saveToken } from "@/lib/session";
export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
    try {
        const { jwt } = await api<{
            jwt: string;
        }>("/Users/login", {
            method: "POST",
            body: JSON.stringify({ email: text(formData, "email"), password: value(formData, "password") }),
        });
        await saveToken(jwt);
    }
    catch {
        return { error: "Wrong email or password" };
    }
    redirect("/");
}
export async function logout() {
    await deleteToken();
    redirect("/login");
}
