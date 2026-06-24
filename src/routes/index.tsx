import { createFileRoute } from "@tanstack/react-router";
import CampusDashboard from "@/components/CampusDashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TPObridge — Campus Drive Dashboard" },
      { name: "description", content: "Launch campus drives, manage TPO conversations, and track every offer from one beautiful dashboard." },
      { property: "og:title", content: "TPObridge — Campus Drive Dashboard" },
      { property: "og:description", content: "Launch campus drives, manage TPO conversations, and track every offer from one beautiful dashboard." },
    ],
  }),
  component: CampusDashboard,
});
