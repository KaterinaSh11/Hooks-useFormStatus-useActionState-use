"use server";

import type { User } from "./types";

export type State = {
  user: User | null;
  error: string | null;
};

export async function loginAction(
  prevState: State,
  formData: FormData
): Promise<State> {

  if (formData.get("logout")) {
    return { user: null, error: null };
  }

  const email = formData.get("email");

  if (typeof email !== "string" || !email.includes("@")) {
    return {
      user: null,
      error: "Invalid email",
    };
  }

  const user: User = {
    id: 1,
    name: email,
    email,
  };

  return {
    user,
    error: null,
  };
}
