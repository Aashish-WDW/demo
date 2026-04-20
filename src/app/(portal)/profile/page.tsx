import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Profile = dynamic(() => import("@/views/Profile"), {
  loading: () => <PageSkeleton />,
});

export default function ProfilePage() {
  return <Profile />;
}
