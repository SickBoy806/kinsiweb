import { SafariPlannerPage } from "@/components/safari-planner-page";
import { getSafariEvents } from "@/lib/safari-service";
import { seedInitialData } from "@/lib/data";

export default async function Home() {
  // await seedInitialData(); // This was moved to a separate script or should be run manually
  const safariEvents = await getSafariEvents();
  return <SafariPlannerPage initialSafariEvents={safariEvents} />;
}
