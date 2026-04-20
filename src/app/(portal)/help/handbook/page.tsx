import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Handbook = dynamic(() => import("@/views/help/Handbook"), {
  loading: () => <PageSkeleton />,
});

export default function HandbookPage() {
  return <Handbook />;
}
