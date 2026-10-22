import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ShieldCheck, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/constants";

export const metadata: Metadata = {
  title: "Terms of Service & Educational Use | Prerana Digital Magazine",
  description:
    "Terms of service and fair educational usage policy for Prerana Digital Children's Magazine and free e-book downloads.",
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-warm-500 mb-6">
          <Link href="/" className="hover:text-saffron-600">Home</Link>
          <span>/</span>
          <span className="text-saffron-700 font-bold">Terms of Service</span>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-saffron-200 shadow-sm">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-golden-100 text-golden-800 text-xs font-bold mb-4">
            <BookOpen className="w-4 h-4 text-golden-600" />
            <span>Fair Educational Use License</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-heading text-warm-900 mb-3">
            Terms of Service & Usage Guidelines
          </h1>
          
          <p className="text-xs text-warm-500 font-medium mb-8">
            Effective Date: September 2026 • Prerana Shiksha Foundation (Section 8 Company)
          </p>

          <div className="space-y-6 text-warm-700 text-sm sm:text-base leading-relaxed">
            
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">1. Free Educational License</h2>
              <p>
                All digital editions of <strong>Prerana Digital Children&apos;s Magazine</strong>, e-books, worksheets, and activity guides published on this website are distributed under a <strong>Free Non-Profit Educational License</strong>.
              </p>
              <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200/70 space-y-2 text-xs sm:text-sm text-warm-800">
                <p className="font-bold text-saffron-800">You are warmly encouraged to:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Download, print, and freely distribute PDF magazines and e-books in rural schools, libraries, and homes.</li>
                  <li>Use our storybooks and worksheets for classroom teaching, storytelling circles, and FLN literacy camps.</li>
                  <li>Share digital links with educators, parents, and community workers.</li>
                </ul>
              </div>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">2. Prohibited Commercial Exploitation</h2>
              <p>
                To preserve the sacred non-profit mission of Prerana:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-warm-700">
                <li>No entity may sell, re-package, or charge fees for downloading or accessing Prerana Digital Magazines or e-books.</li>
                <li>You may not remove the Prerana logo, founder messages, or editorial attributions from the publications.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">3. Intellectual Property & Submissions</h2>
              <p>
                Original stories, poems, drawings, and characters (including <em>Chatur the Tiger</em>) are protected intellectual assets of <strong>{SITE_CONFIG.foundationName}</strong>. Student creators retain personal creative authorship of their submitted works.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">4. Jurisdiction</h2>
              <p>
                These terms are governed by the laws of India, subject to the exclusive jurisdiction of the competent courts in <strong>Khammam, Telangana</strong>.
              </p>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
}
