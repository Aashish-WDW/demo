import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Analytics = dynamic(() => import("@/views/Analytics"), {
  loading: () => <PageSkeleton />,
});

export default function AnalyticsPage() {
  return <Analytics />;
}
