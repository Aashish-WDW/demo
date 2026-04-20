import dynamic from "next/dynamic";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Products = dynamic(() => import("@/views/Products"), {
  loading: () => <PageSkeleton />,
});

export default function ProductsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Products />
    </Suspense>
  );
}
