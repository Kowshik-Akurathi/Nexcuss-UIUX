import { useEffect, useState } from "react";
import LandingPage from "@/components/landing/LandingPage";
import AuthView from "@/components/AuthView";

export default function AppRouteController({ app }: { app: React.ReactNode }) {
  const [path, setPath] = useState(window.location.pathname);
  const navigate = (next: "/" | "/auth" | "/app") => {
    if (window.location.pathname === next) return;
    window.history.pushState({}, "", next);
    window.scrollTo({ top: 0, behavior: "auto" });
    setPath(next);
  };
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  if (path === "/auth") return <AuthView onBack={() => navigate("/")} />;
  if (path === "/app") return <>{app}</>;
  return <LandingPage onNavigateAuth={() => navigate("/auth")} onNavigateApp={() => navigate("/app")} />;
}
