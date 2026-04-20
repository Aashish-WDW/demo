import dynamic from "next/dynamic";
import { PageSkeleton } from "@/components/portal/PageSkeleton";

const Contact = dynamic(() => import("@/views/help/Contact"), {
  loading: () => <PageSkeleton />,
});

export default function ContactPage() {
  return <Contact />;
}
