import "./App.css";
import { Header } from "./shared/components/Header/Header.tsx";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Outlet />
      </main>
    </>
  );
}

export default App;
