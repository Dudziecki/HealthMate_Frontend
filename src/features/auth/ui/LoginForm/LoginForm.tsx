import type { SubmitEventHandler } from "react";

import { useLazyGetMeQuery, useLoginMutation } from "../../api/authApi";
import styles from "./LoginForm.module.css";
import { useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../../../shared/lib/getErrorMessage.ts";
import { getRedirectPathByRole } from "../../model/lib/getRedirectPathByRole.ts";

export const LoginForm = () => {
  const [login, { isLoading: isLoginLoading, isError, error }] =
    useLoginMutation();
  const [getMe, { isLoading: isMeLoading }] = useLazyGetMeQuery();

  const navigate = useNavigate();

  const onSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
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

      {isError && (
        <p className={styles.errorText}>
          {getErrorMessage(error, "Login failed")}
        </p>
      )}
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
