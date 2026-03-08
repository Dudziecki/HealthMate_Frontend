import { RegisterForm } from "../../../features/auth/ui/register-form/RegisterForm";

import styles from "../ui/AuthPage.module.css";

export const RegisterPage = () => {
  return (
    <section className={styles.page}>
      <RegisterForm />
    </section>
  );
};
