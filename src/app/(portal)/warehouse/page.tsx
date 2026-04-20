import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Warehouse = dynamic(() => import("@/views/Warehouse"), {
  loading: () => <PageSkeleton />,
});

export default function WarehousePage() {
  return <Warehouse />;
}
