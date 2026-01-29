"use client";

import { useActionState } from "react";
import type { User } from "../types";
import { loginAction, type State } from "../actions";
import { SubmitButton } from "./SubmitButton";

type Props = {
  initialUser: User | null;
};

const initialState: State = {
  user: null,
  error: null,
};

export default function LoginForm({ initialUser }: Props) {
  const [state, action] = useActionState(loginAction, {
    ...initialState,
    user: initialUser,
  });

  return (
    <div>
      {!state.user ? (
        <form action={action}>
          <input name="email" type="email" placeholder="email" />
          <input name="password" type="password" placeholder="password" />

          <SubmitButton />

          {state.error && <p>{state.error}</p>}
        </form>
      ) : (
        <>
          <p>Welcome back, {state.user.name}!</p>

          <form action={action}>
            <button type="submit" name="logout" value="true">
              Logout
            </button>
          </form>
        </>
      )}
    </div>
  );
}
