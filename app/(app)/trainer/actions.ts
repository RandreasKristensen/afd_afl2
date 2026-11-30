"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/lib/api";
import { text, type FormState } from "@/lib/form";
import { verifySession } from "@/lib/session";
import type { CreateExercise, CreateUser, CreateWorkoutProgram, WorkoutProgram } from "@/lib/types";

// Every action checks the session itself: Server Actions are public endpoints.

export async function createClient(_prev: FormState, formData: FormData): Promise<FormState> {
  const { userId } = await verifySession("PersonalTrainer");

  const client: CreateUser = {
    firstName: text(formData, "firstName"),
    lastName: text(formData, "lastName"),
    email: text(formData, "email"),
    password: text(formData, "password"),
    accountType: "Client",
    personalTrainerId: userId,
  };

  try {
    await api("/Users", { method: "POST", body: JSON.stringify(client) });
  } catch {
    return { error: "Could not create the client. Is the email already in use?" };
  }
  redirect("/trainer/clients");
}

export async function createProgram(_prev: FormState, formData: FormData): Promise<FormState> {
  await verifySession("PersonalTrainer");

  const program: CreateWorkoutProgram = {
    name: text(formData, "name"),
    description: text(formData, "description"),
    clientId: Number(text(formData, "clientId")),
    exercises: [], // exercises are added afterwards on the program page
  };

  let created: WorkoutProgram;
  try {
    created = await api<WorkoutProgram>("/WorkoutPrograms", { method: "POST", body: JSON.stringify(program) });
  } catch {
    return { error: "Could not create the program." };
  }
  redirect(`/trainer/programs/${created.workoutProgramId}`);
}

// Bound in the page: addExercise.bind(null, programId)
export async function addExercise(programId: number, _prev: FormState, formData: FormData): Promise<FormState> {
  await verifySession("PersonalTrainer");

  const repetitions = text(formData, "repetitions");
  const time = text(formData, "time");
  if (Boolean(repetitions) === Boolean(time)) {
    return { error: "Fill in reps or time (only one of them)." };
  }

  const exercise: CreateExercise = {
    name: text(formData, "name"),
    description: text(formData, "description"),
    sets: Number(text(formData, "sets")),
    ...(repetitions ? { repetitions: Number(repetitions) } : { time }),
  };

  try {
    await api(`/Exercises/Program/${programId}`, { method: "POST", body: JSON.stringify(exercise) });
  } catch {
    return { error: "Could not add the exercise." };
  }
  refresh(); // re-render the page so the new exercise shows in the table
  return { message: `${exercise.name} was added` };
}
