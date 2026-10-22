import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Sparkles, Heart } from "lucide-react";
import { SITE_CONFIG } from "@/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | Prerana Digital Children's Magazine",
  description:
    "Privacy Policy for Prerana Shiksha Foundation and Prerana Digital Magazine. Committed to 100% child-safe, non-profit educational access without intrusive data tracking.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-warm-500 mb-6">
          <Link href="/" className="hover:text-saffron-600">Home</Link>
          <span>/</span>
          <span className="text-saffron-700 font-bold">Privacy Policy</span>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-saffron-200 shadow-sm">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Child-Safe Platform</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-heading text-warm-900 mb-3">
            Privacy Policy & Child Safety Statement
          </h1>
          
          <p className="text-xs text-warm-500 font-medium mb-8">
            Last Updated: September 2026 • Published by Prerana Shiksha Foundation (CIN: {SITE_CONFIG.legal.cin})
          </p>

          <div className="space-y-6 text-warm-700 text-sm sm:text-base leading-relaxed">
            
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">1. Our Commitment to Children&apos;s Privacy</h2>
              <p>
                At <strong>{SITE_CONFIG.foundationName}</strong>, we believe every child has the fundamental right to learn, read, and explore in a safe, ad-free digital sanctuary. We design our digital magazine reader and free e-book downloads to be accessible without mandatory accounts or intrusive personal tracking.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">2. Information We Collect</h2>
              <p>
                Our public educational platform operates with minimum data principles:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-warm-700">
                <li><strong>No User Accounts Required:</strong> Children and parents can read all magazine editions and download e-books freely without registration.</li>
                <li><strong>Optional Communication:</strong> When educators, schools, or parents submit workshop requests, newsletter alerts, or children&apos;s artworks, we collect basic contact details (name, email, phone) strictly for communication.</li>
                <li><strong>Anonymous Download Counters:</strong> We maintain aggregated download statistics to report non-profit impact to our board and NITI Aayog Darpan portal.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">3. Child Safety & Submissions</h2>
              <p>
                When publishing children&apos;s artwork, poems, or stories in the <em>Young Creators Corner</em>, we only publish first names and school districts with parental or teacher consent, never disclosing personal addresses, phone numbers, or private student identifiers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">4. Third-Party Sharing & Advertisements</h2>
              <p>
                We do <strong>NOT</strong> sell, rent, or commercialize visitor data. There are zero commercial pop-ups, behavioural tracking cookies, or third-party ads on our website.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-warm-900 font-heading">5. Grievance Officer & Contact</h2>
              <p>
                For questions regarding our privacy practices or to request removal of submitted student artwork:
              </p>
              <div className="p-4 bg-cream-50 rounded-2xl border border-saffron-200 text-xs sm:text-sm space-y-1 text-warm-800">
                <p><strong>Grievance Officer:</strong> G. Nareshkumar (Director & Editor-in-Chief)</p>
                <p><strong>Foundation Address:</strong> 3-3-138, 139, Gandhi Nagar, Trunk Road, Khammam, Telangana - 507003</p>
                <p><strong>Email:</strong> hello@preranamagazine.com | preranachildren@gmail.com</p>
                <p><strong>Phone:</strong> +91 9640888258</p>
              </div>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
}
