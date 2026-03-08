import { LoginForm } from "../../../features/auth/ui/login-form/LoginForm";

import styles from "../ui/AuthPage.module.css";

export const LoginPage = () => {
  return (
    <section className={styles.page}>
      <LoginForm />
    </section>
  );
};
