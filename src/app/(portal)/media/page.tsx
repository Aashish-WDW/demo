import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const MediaBucket = dynamic(() => import("@/views/MediaBucket"), {
  loading: () => <PageSkeleton />,
});

export default function MediaPage() {
  return <MediaBucket />;
}
