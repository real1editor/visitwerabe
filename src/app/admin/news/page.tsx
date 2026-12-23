import type { Metadata } from "next";
import { AdminPublisher } from "@/components/admin/AdminPublisher";
import { SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Demo Publisher",
  description: "Local demonstration of the Visit Werabe news and newsletter publishing workflow.",
  robots: { index: false, follow: false },
};

export default function AdminNewsPage() {
  return (
    <section className="wrap py-16">
      <SectionHeader
        as="h1"
        eyebrow="Admin demo"
        title="News & announcement publisher"
        description="A local, no-server demonstration of the editorial workflow. Nothing here is published to the live site or emailed to subscribers."
      />
      <div className="mt-10">
        <AdminPublisher />
      </div>
    </section>
  );
}
