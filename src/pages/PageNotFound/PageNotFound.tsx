import "./PageNotFound.css";
import { PageNotFoundIcon } from "../../shared/assets/icons/PageNotFoundIcon.tsx";

export const PageNotFound = () => {
  return (
    <section className="page-not-found">
      <div className="wrapper">
        <PageNotFoundIcon />
        <h2>Page Not Found</h2>
      </div>
    </section>
  );
};
