import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for BostonX Marketing.",
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout title="Privacy Policy">
      <p>BostonX Marketing collects information submitted through enquiry forms, unsubscribe forms, and direct contact links. This may include your name, business name, email address, phone number, website or social link, business location, selected service, budget range, and message.</p>
      <p>We use this information to review enquiries, respond to service requests, improve communication, and understand which marketing support may be relevant to your business.</p>
      <p>We take reasonable care to protect submitted information and do not sell personal information. Future backend integrations may store form submissions in a CRM, Google Sheet, or email notification workflow.</p>
      <p>Marketing communication may be sent only where relevant. You can request removal or do-not-contact status using the unsubscribe page.</p>
      <p>For privacy questions, contact team@bostonxmarketing.com.</p>
    </LegalPageLayout>
  );
}
