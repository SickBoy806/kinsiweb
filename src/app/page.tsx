import { SafariPlannerPage } from "@/components/safari-planner-page";
import { getSafariEvents } from "@/lib/data";

export default function Home() {
  const safariEvents = getSafariEvents();
  return <SafariPlannerPage initialSafariEvents={safariEvents} />;
}
