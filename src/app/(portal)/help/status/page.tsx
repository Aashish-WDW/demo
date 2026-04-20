import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Status = dynamic(() => import("@/views/help/Status"), {
  loading: () => <PageSkeleton />,
});

export default function StatusPage() {
  return <Status />;
}
