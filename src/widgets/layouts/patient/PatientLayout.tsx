import { Outlet } from "react-router-dom";

export const PatientLayout = () => {
  return (
    <div>
      <h1>Patient</h1>
      <Outlet />
    </div>
  );
};
