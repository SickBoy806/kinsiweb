import { SafariPlannerPage } from "@/components/safari-planner-page";
import { getSafariEvents } from "@/lib/safari-service";
import { seedInitialData } from "@/lib/data";

export default async function Home() {
  await seedInitialData();
  const safariEvents = await getSafariEvents();
  return <SafariPlannerPage initialSafariEvents={safariEvents} />;
}
