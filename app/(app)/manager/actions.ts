"use server";
import { api } from "@/lib/api";
import { text, value, type FormState } from "@/lib/form";
import { verifySession } from "@/lib/session";
import type { CreateUser } from "@/lib/types";
export async function createTrainer(_prev: FormState, formData: FormData): Promise<FormState> {
    await verifySession("Manager");
    const trainer: CreateUser = {
        firstName: text(formData, "firstName"),
        lastName: text(formData, "lastName"),
        email: text(formData, "email"),
        password: value(formData, "password"),
        accountType: "PersonalTrainer",
    };
    try {
        await api("/Users", { method: "POST", body: JSON.stringify(trainer) });
    }
    catch {
        return { error: "Could not create the trainer. Is the email already in use?" };
    }
    return { message: `${trainer.firstName} ${trainer.lastName} was created` };
}
