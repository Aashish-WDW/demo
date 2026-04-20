import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Overview = dynamic(() => import("@/views/Overview"), {
  loading: () => <PageSkeleton />,
});

export default function OverviewPage() {
  return <Overview />;
}
