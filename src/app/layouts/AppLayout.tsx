import { Outlet } from "react-router-dom";
import { Header } from "./components/AapLayout/Header";
import { Footer } from "./components/AapLayout/Footer";

export const AppLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
