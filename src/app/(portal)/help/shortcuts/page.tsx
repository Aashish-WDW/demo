import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Shortcuts = dynamic(() => import("@/views/help/Shortcuts"), {
  loading: () => <PageSkeleton />,
});

export default function ShortcutsPage() {
  return <Shortcuts />;
}
