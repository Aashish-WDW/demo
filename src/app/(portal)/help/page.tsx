import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const HelpHome = dynamic(() => import("@/views/help/HelpHome"), {
  loading: () => <PageSkeleton />,
});

export default function HelpPage() {
  return <HelpHome />;
}
