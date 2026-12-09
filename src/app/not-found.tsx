import Link from "next/link";
import Image from "next/image";
import { BookOpen, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 flex items-center justify-center p-6 text-center">
      <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-sage-200 shadow-xl relative overflow-hidden">
        <div className="absolute top-6 left-6 text-diya-500 text-xl select-none" aria-hidden="true">✦</div>
        <div className="absolute top-10 right-8 text-forest-500 text-2xl select-none" aria-hidden="true">✦</div>

        <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white ring-2 ring-sage-300 shadow-lg bg-sage-50">
          <Image
            src="/images/mascot-tiger.jpeg"
            alt="Chatur Tiger"
            fill
            className="object-cover"
          />
        </div>

        <span className="inline-block px-3.5 py-1 rounded-full bg-sage-100 border border-sage-200 text-forest-800 text-xs font-bold uppercase tracking-wider mb-3">
          404 • Page Not Found
        </span>

        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-forest-950 mb-3">
          Oops! This page is resting in the library
        </h1>

        <p className="text-warm-600 text-sm sm:text-base mb-8 leading-relaxed">
          The story or page you&apos;re looking for may have moved or been updated. Let&apos;s guide you back to explore today&apos;s learning adventures!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl btn-forest-primary font-bold text-sm flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Back to Homepage</span>
          </Link>

          <Link
            href="/magazines"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl btn-forest-outline font-bold text-sm flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Free Magazines</span>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-sage-100 text-xs text-warm-500 font-medium">
          Prerana Shiksha Foundation • Khammam, Telangana
        </div>
      </div>
    </div>
  );
}
