import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the BostonX Marketing website.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms & Conditions">
      <p>This website provides general information about BostonX Marketing services. By using the website, you agree to use it lawfully and not attempt to interfere with its operation.</p>
      <p>Submitting an enquiry does not create a client relationship or guarantee service availability. Scope, timelines, pricing, deliverables, and responsibilities are discussed before any engagement begins.</p>
      <p>BostonX Marketing does not guarantee specific advertising, SEO, revenue, ranking, or business results unless explicitly agreed in writing. Performance depends on market conditions, budgets, offers, tracking, execution, and other business factors.</p>
      <p>Website content, structure, design direction, and brand materials are protected intellectual property unless otherwise stated.</p>
      <p>For terms questions, contact team@bostonxmarketing.com.</p>
    </LegalPageLayout>
  );
}
