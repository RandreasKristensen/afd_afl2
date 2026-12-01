"use server";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/lib/api";
import { text, value, positiveInteger, type FormState } from "@/lib/form";
import { verifySession } from "@/lib/session";
import type { CreateExercise, CreateUser, CreateWorkoutProgram, WorkoutProgram } from "@/lib/types";
export async function createClient(_prev: FormState, formData: FormData): Promise<FormState> {
    const { userId } = await verifySession("PersonalTrainer");
    const client: CreateUser = {
        firstName: text(formData, "firstName"),
        lastName: text(formData, "lastName"),
        email: text(formData, "email"),
        password: value(formData, "password"),
        accountType: "Client",
        personalTrainerId: userId,
    };
    try {
        await api("/Users", { method: "POST", body: JSON.stringify(client) });
    }
    catch {
        return { error: "Could not create the client. Is the email already in use?" };
    }
    redirect("/trainer/clients");
}
export async function createProgram(_prev: FormState, formData: FormData): Promise<FormState> {
    await verifySession("PersonalTrainer");
    const clientId = positiveInteger(text(formData, "clientId"));
    if (clientId === null)
        return { error: "Choose a valid client." };
    const program: CreateWorkoutProgram = {
        name: text(formData, "name"),
        description: text(formData, "description"),
        clientId,
        exercises: [],
    };
    let created: WorkoutProgram;
    try {
        created = await api<WorkoutProgram>("/WorkoutPrograms", { method: "POST", body: JSON.stringify(program) });
    }
    catch {
        return { error: "Could not create the program." };
    }
    redirect(`/trainer/programs/${created.workoutProgramId}`);
}
export async function addExercise(programId: number, _prev: FormState, formData: FormData): Promise<FormState> {
    await verifySession("PersonalTrainer");
    if (!Number.isSafeInteger(programId) || programId < 1)
        return { error: "Invalid program." };
    const sets = positiveInteger(text(formData, "sets"), 2147483647);
    if (sets === null)
        return { error: "Sets must be a whole number between 1 and 2147483647." };
    const repetitions = text(formData, "repetitions");
    const time = text(formData, "time");
    if (Boolean(repetitions) === Boolean(time)) {
        return { error: "Fill in reps or time (only one of them)." };
    }
    const reps = repetitions ? positiveInteger(repetitions, 2147483647) : null;
    if (repetitions && reps === null)
        return { error: "Reps must be a whole number between 1 and 2147483647." };
    const exercise: CreateExercise = {
        name: text(formData, "name"),
        description: text(formData, "description"),
        sets,
        ...(reps !== null ? { repetitions: reps } : { time }),
    };
    try {
        await api(`/Exercises/Program/${programId}`, { method: "POST", body: JSON.stringify(exercise) });
    }
    catch {
        return { error: "Could not add the exercise." };
    }
    refresh();
    return { message: `${exercise.name} was added` };
}
