import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  ssr: false,
  component: RouteComponent,
});

function RouteComponent() {
  return <AppMount />;
}

function AppMount() {
  const [App, setApp] = useState<null | React.ComponentType>(null);
  useEffect(() => {
    import("../App.jsx").then((m) => setApp(() => m.default));
  }, []);
  if (!App) return null;
  return <App />;
}
