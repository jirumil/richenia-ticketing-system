import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { TicketsProvider } from "../context/TicketsContext";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

const ROUTE_META = {
  "/": { title: "Dashboard Overview", breadcrumb: "Dashboard / Overview" },
  "/analytics": { title: "Analytics & Reports", breadcrumb: "Dashboard / Analytics" },
  "/knowledge-base": { title: "Knowledge Base / FAQ", breadcrumb: "Dashboard / Knowledge Base" },
  "/settings": { title: "System Settings", breadcrumb: "Dashboard / Settings" },
};

const Layout = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const meta = ROUTE_META[location.pathname] || ROUTE_META["/"];
  const roleLabel = user?.role === "admin" ? "Admin" : "Client";
  const title = location.pathname === "/" ? `${roleLabel} / ${meta.title}` : meta.title;
  const breadcrumb =
    location.pathname === "/" ? `${roleLabel} / Ticket Portal` : meta.breadcrumb;

  return (
    <TicketsProvider>
      <div className="w-full md:pl-64 min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
        <Sidebar
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />
        <Header
          title={title}
          breadcrumb={breadcrumb}
          onOpenMobile={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-4 md:p-8">{children}</main>
        <Footer />
      </div>
    </TicketsProvider>
  );
};

export default Layout;