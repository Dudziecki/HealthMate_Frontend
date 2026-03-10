import { RegisterForm } from "../../../features/auth/ui/RegisterForm/RegisterForm";

import styles from "../styles/AuthPage.module.css";

export const RegisterPage = () => {
  return (
    <section className={styles.page}>
      <RegisterForm />
    </section>
  );
};
