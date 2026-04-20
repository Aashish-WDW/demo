import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Orders = dynamic(() => import("@/views/Orders"), {
  loading: () => <PageSkeleton />,
});

export default function OrdersPage() {
  return <Orders />;
}
