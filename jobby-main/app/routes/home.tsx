import type { Route } from "./+types/home";
import { OverviewHome } from "~/pages/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Jobby | Home" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <OverviewHome/>;
}
