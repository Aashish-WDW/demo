import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Approvals = dynamic(() => import("@/views/Approvals"), {
  loading: () => <PageSkeleton />,
});

export default function ApprovalsPage() {
  return <Approvals />;
}
