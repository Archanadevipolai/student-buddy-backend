import { Outlet } from "react-router-dom";
import cn from "../utils/cn";
import useUI from "../hooks/useUI";
import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileNavigation from "./MobileNavigation";
import DecorativeShapes from "../components/common/DecorativeShapes";
import ErrorBoundary from "../components/common/ErrorBoundary";

/** Application shell: sidebar + header + scrollable content region. */
export default function AppLayout() {
  const { isSidebarCollapsed } = useUI();

  return (
    <div className="relative min-h-screen bg-background">
      <DecorativeShapes />
      <Sidebar />
      <MobileNavigation />

      <div
        className={cn(
          "relative transition-[padding] duration-300 ease-soft",
          isSidebarCollapsed ? "lg:pl-20" : "lg:pl-64",
        )}
      >
        <Header />
        <main className="pb-24 md:pb-8">
          <div className="sb-page">
            <ErrorBoundary>
              <Outlet />
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  );
}
