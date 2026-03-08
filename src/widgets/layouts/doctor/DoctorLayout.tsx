import { Outlet } from "react-router-dom";

export const DoctorLayout = () => {
  return (
    <div>
      <h1>Doctor</h1>
      <Outlet />
    </div>
  );
};
