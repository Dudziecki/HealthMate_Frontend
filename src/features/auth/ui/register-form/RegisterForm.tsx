import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useRegisterMutation } from "../../api/authApi";
import styles from "./RegisterForm.module.css";

type ErrorShape = {
  data?: {
    message?: string;
  };
};

const getErrorMessage = (error: unknown) => {
  if (typeof error === "object" && error !== null && "data" in error) {
    const typedError = error as ErrorShape;
    return typedError.data?.message ?? "Registration failed";
  }

  return "Registration failed";
};

export const RegisterForm = () => {
  const navigate = useNavigate();
  const [register, { isLoading, isError, error }] = useRegisterMutation();

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const payload = {
      username: String(formData.get("username") ?? ""),
      password: String(formData.get("password") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      first_name: String(formData.get("first_name") ?? ""),
      last_name: String(formData.get("last_name") ?? ""),
    };

    await register(payload).unwrap();
    navigate("/auth/login", { replace: true });
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <h1 className={styles.title}>Create account</h1>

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
          autoComplete="new-password"
          placeholder="StrongPass123!"
          required
        />
      </label>

      <label className={styles.field}>
        <span>Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="john@example.com"
          required
        />
      </label>

      <label className={styles.field}>
        <span>Phone</span>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder="+375291112233"
          required
        />
      </label>

      <div className={styles.row}>
        <label className={styles.field}>
          <span>First name</span>
          <input
            type="text"
            name="first_name"
            autoComplete="given-name"
            placeholder="John"
            required
          />
        </label>

        <label className={styles.field}>
          <span>Last name</span>
          <input
            type="text"
            name="last_name"
            autoComplete="family-name"
            placeholder="Doe"
            required
          />
        </label>
      </div>

      <label className={styles.terms}>
        <input type="checkbox" name="agreeToTerms" required />
        <span>
          I have read and agree to the{" "}
          <Link to="terms" className={styles.info}>
            Terms
          </Link>{" "}
          and{" "}
          <Link to="conditions" className={styles.info}>
            Conditions
          </Link>
        </span>
      </label>

      {isError && <p className={styles.errorText}>{getErrorMessage(error)}</p>}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isLoading}
      >
        {isLoading ? "Loading..." : "Register"}
      </button>
    </form>
  );
};
