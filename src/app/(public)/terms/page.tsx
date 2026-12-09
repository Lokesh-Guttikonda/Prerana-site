import { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/constants";

export const metadata: Metadata = {
  title: "Terms of Service & Educational Use | Prerana Digital Magazine",
  description:
    "Terms of service and fair educational usage policy for Prerana Digital Children's Magazine and free e-book downloads.",
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-warm-500 mb-6">
          <Link href="/" className="hover:text-forest-700">Home</Link>
          <span>/</span>
          <span className="text-forest-800 font-bold">Terms of Service</span>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-sage-200 shadow-xs">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-100 text-forest-800 text-xs font-bold mb-4 border border-sage-200">
            <BookOpen className="w-4 h-4 text-forest-700" />
            <span>Fair Educational Use License</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-heading text-forest-950 mb-3">
            Terms of Service &amp; Usage Guidelines
          </h1>

          <p className="text-xs text-warm-500 font-medium mb-8">
            Effective Date: September 2026 • Prerana Shiksha Foundation (Section 8 Company)
          </p>

          <div className="space-y-6 text-warm-700 text-sm sm:text-base leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">1. Free Educational License</h2>
              <p>
                All digital editions of <strong>Prerana Digital Children&apos;s Magazine</strong>, e-books, worksheets, and activity guides published here are distributed under a <strong>Free Non-Profit Educational License</strong>.
              </p>
              <div className="p-4 bg-sage-50 rounded-2xl border border-sage-200 space-y-2 text-xs sm:text-sm text-forest-950">
                <p className="font-bold text-forest-800">You are warmly encouraged to:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Download, print, and freely distribute PDF magazines and e-books in Government &amp; Private schools, libraries, and homes.</li>
                  <li>Use our storybooks and handwriting worksheets for classroom teaching, storytelling circles, and FLN literacy camps.</li>
                  <li>Share links freely with educators, parents, and community mentors.</li>
                </ul>
              </div>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">2. Prohibited Commercial Exploitation</h2>
              <p>To protect our non-profit educational mission:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-warm-700">
                <li>No entity may sell, paywall, or charge commercial fees to access Prerana Digital Magazines or e-books.</li>
                <li>Prerana Shiksha Foundation branding, creator attributions, and founder messages must remain intact on distributed copies.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">3. Intellectual Property &amp; Submissions</h2>
              <p>
                Original stories, illustrations, and characters (including <em>Chatur the Tiger</em>) are protected assets of <strong>{SITE_CONFIG.foundationName}</strong>. Student contributors retain full creative credit for their published works.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">4. Jurisdiction</h2>
              <p>
                These terms are governed by the laws of India, subject to the jurisdiction of the competent courts in <strong>Khammam, Telangana</strong>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
