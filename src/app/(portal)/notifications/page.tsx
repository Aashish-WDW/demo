import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Notifications = dynamic(() => import("@/views/Notifications"), {
  loading: () => <PageSkeleton />,
});

export default function NotificationsPage() {
  return <Notifications />;
}
