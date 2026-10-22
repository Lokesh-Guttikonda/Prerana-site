import Link from "next/link";
import Image from "next/image";
import { BookOpen, Compass, Home, Sparkles, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cream-50 via-white to-golden-50/50 flex items-center justify-center p-6 text-center">
      <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border-2 border-saffron-200 shadow-xl relative overflow-hidden">
        
        {/* Floating Stars */}
        <div className="absolute top-6 left-6 text-saffron-400 text-2xl select-none">✦</div>
        <div className="absolute top-10 right-8 text-golden-400 text-3xl select-none">✦</div>

        {/* Mascot Avatar */}
        <div className="relative w-36 h-36 mx-auto mb-6 rounded-3xl overflow-hidden border-4 border-saffron-300 shadow-lg bg-gradient-to-tr from-saffron-200 to-golden-200 p-1">
          <Image
            src="/images/mascot-tiger.jpeg"
            alt="Chatur Tiger looking confused"
            fill
            className="object-cover"
          />
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-saffron-100 text-saffron-800 text-xs font-bold uppercase tracking-wider mb-3">
          404 Page Not Found
        </span>

        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-warm-900 mb-3">
          Oops! Chatur lost this page in the jungle!
        </h1>

        <p className="text-warm-600 text-sm sm:text-base mb-8 leading-relaxed">
          The story or page you&apos;re looking for might have been moved, renamed, or is taking a short rest. Let&apos;s get you back to the learning adventure!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto font-bold rounded-2xl shadow-warm flex items-center justify-center gap-2">
              <Home className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Button>
          </Link>

          <Link href="/magazines" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold rounded-2xl border-saffron-300 text-saffron-700 flex items-center justify-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Read Magazines</span>
            </Button>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-warm-100 text-xs text-warm-400 font-medium">
          Prerana Shiksha Foundation • Khammam, Telangana
        </div>
      </div>
    </div>
  );
}
