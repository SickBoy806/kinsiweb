import { SafariPlannerPage } from "@/components/safari-planner-page";
import { getSafariEvents } from "@/lib/safari-service";

export default async function Home() {
  // The initial data seeding should be done manually after enabling the Firestore API
  // await seedInitialData(); 
  const safariEvents = await getSafariEvents();
  return <SafariPlannerPage initialSafariEvents={safariEvents} />;
}
