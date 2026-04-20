import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Settings = dynamic(() => import("@/views/Settings"), {
  loading: () => <PageSkeleton />,
});

export default function SettingsPage() {
  return <Settings />;
}
