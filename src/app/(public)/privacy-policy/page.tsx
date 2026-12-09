import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | Prerana Digital Children's Magazine",
  description:
    "Privacy Policy for Prerana Shiksha Foundation and Prerana Digital Magazine. Committed to 100% child-safe, non-profit educational access without intrusive data tracking.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-warm-500 mb-6">
          <Link href="/" className="hover:text-forest-700">Home</Link>
          <span>/</span>
          <span className="text-forest-800 font-bold">Privacy Policy</span>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-sage-200 shadow-xs">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-100 text-forest-800 text-xs font-bold mb-4 border border-sage-200">
            <ShieldCheck className="w-4 h-4 text-forest-700" />
            <span>100% Child-Safe Platform</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-heading text-forest-950 mb-3">
            Privacy Policy &amp; Child Safety Statement
          </h1>

          <p className="text-xs text-warm-500 font-medium mb-8">
            Last Updated: September 2026 • Published by Prerana Shiksha Foundation (CIN: {SITE_CONFIG.legal.cin})
          </p>

          <div className="space-y-6 text-warm-700 text-sm sm:text-base leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">1. Our Commitment to Children&apos;s Privacy</h2>
              <p>
                At <strong>{SITE_CONFIG.foundationName}</strong>, every child has the fundamental right to learn, read, and explore in a safe, ad-free digital sanctuary. Our digital magazine reader and free e-book downloads require zero mandatory accounts or intrusive personal tracking.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">2. Information We Collect</h2>
              <p>Our public educational platform operates with minimal data principles:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-warm-700">
                <li><strong>No User Accounts Required:</strong> Children and parents read magazines and download e-books freely without signing up.</li>
                <li><strong>Optional Communication:</strong> When schools, educators, or parents submit workshop requests, newsletter alerts, or student artworks, basic contact details are used strictly to follow up.</li>
                <li><strong>Aggregated Counters:</strong> We keep non-identifying read/download counters to report community impact to our board and NITI Aayog Darpan.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">3. Child Safety &amp; Submissions</h2>
              <p>
                When publishing children&apos;s artwork, poems, or stories in the <em>Young Creators Corner</em>, we only share first names, school classes, and towns with parent or teacher consent — never private home addresses or personal phone numbers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">4. Zero Commercial Tracking</h2>
              <p>
                We do <strong>NOT</strong> sell, rent, or commercialize visitor information. There are zero commercial pop-ups, behavioural ad trackers, or third-party advertisements on our platform.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-forest-950 font-heading">5. Grievance Officer &amp; Contact</h2>
              <p>For privacy inquiries or requests to update/remove submitted student artwork:</p>
              <div className="p-4 bg-sage-50 rounded-2xl border border-sage-200 text-xs sm:text-sm space-y-1 text-forest-950">
                <p><strong>Grievance Officer:</strong> G. Nareshkumar (Director &amp; Editor-in-Chief)</p>
                <p><strong>Foundation Address:</strong> 3-3-138, 139, Gandhi Nagar, Trunk Road, Khammam, Telangana – 507003</p>
                <p><strong>Email:</strong> hello@preranashikshafoundation.com | preranachildren@gmail.com</p>
                <p><strong>Phone:</strong> +91 9640888258</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
