// Types mirroring the backend DTOs (from swagger/v1/swagger.json).

export type Role = "Manager" | "PersonalTrainer" | "Client";

export type User = {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  accountType: Role;
  personalTrainerId: number | null;
};

export type CreateUser = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  accountType: "PersonalTrainer" | "Client";
  personalTrainerId?: number;
};

export type Exercise = {
  exerciseId: number;
  name: string | null;
  description: string | null;
  sets: number | null;
  repetitions: number | null;
  time: string | null;
  workoutProgramId: number | null;
  personalTrainerId: number | null;
};

export type CreateExercise = {
  name: string;
  description: string;
  sets: number;
  repetitions?: number;
  time?: string;
};

export type WorkoutProgram = {
  workoutProgramId: number;
  name: string | null;
  description: string | null;
  exercises: Exercise[] | null;
  personalTrainerId: number;
  clientId: number | null;
};

export type CreateWorkoutProgram = {
  name: string;
  description: string;
  exercises: CreateExercise[];
  clientId: number;
};
