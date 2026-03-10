import { LoginForm } from "../../../features/auth/ui/LoginForm/LoginForm";

import styles from "../styles/AuthPage.module.css";

export const LoginPage = () => {
  return (
    <section className={styles.page}>
      <LoginForm />
    </section>
  );
};
