import type { FormEvent } from "react";

import { useLazyGetMeQuery, useLoginMutation } from "../../api/authApi";
import styles from "./LoginForm.module.css";
import { useNavigate } from "react-router-dom";
import { resolveRole } from "../../model/resolveRole.ts";

type ErrorShape = {
  data?: {
    message?: string;
  };
};

const getErrorMessage = (error: unknown) => {
  if (typeof error === "object" && error !== null && "data" in error) {
    const typedError = error as ErrorShape;
    return typedError.data?.message ?? "Login failed";
  }

  return "Login failed";
};
const getRedirectPathByRole = (roles: string[] | undefined) => {
  const role = resolveRole(roles);

  if (role === "admin") return "/admin";
  if (role === "doctor") return "/doctor";
  if (role === "patient") return "/patient";

  return "/";
};
export const LoginForm = () => {
  const [login, { isLoading: isLoginLoading, isError, error }] =
    useLoginMutation();
  const [getMe, { isLoading: isMeLoading }] = useLazyGetMeQuery();
  const navigate = useNavigate();
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const payload = {
      username: String(formData.get("username") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    if (!payload.username || !payload.password) {
      return;
    }

    await login(payload).unwrap();
    const me = await getMe().unwrap();

    navigate(getRedirectPathByRole(me.roles), { replace: true });
    event.currentTarget.reset();
  };
  const isSubmitting = isLoginLoading || isMeLoading;
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <h1 className={styles.title}>Sign in</h1>

      <label className={styles.field}>
        <span>Username</span>
        <input
          type="text"
          name="username"
          autoComplete="username"
          placeholder="john_doe"
          required
        />
      </label>

      <label className={styles.field}>
        <span>Password</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="StrongPass123!"
          required
        />
      </label>

      {isError && <p className={styles.errorText}>{getErrorMessage(error)}</p>}
      {/*{isSuccess && (*/}
      {/*  <p className={styles.successText}>Successfully logged in.</p>*/}
      {/*)}*/}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Loading..." : "Login"}
      </button>
    </form>
  );
};
