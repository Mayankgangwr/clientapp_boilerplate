import { Outlet } from "react-router-dom";
import { Sidebar } from "./components/DashboardLayout/Sidebar";
import { Topbar } from "./components/DashboardLayout/Topbar";

export const DashboardLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
