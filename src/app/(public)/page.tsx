import { HeroSection } from "@/components/home/HeroSection";
import { WhyPreranaSection } from "@/components/home/WhyPreranaSection";
import { FeaturedMagazines } from "@/components/home/FeaturedMagazines";
import { SegmentsShowcase } from "@/components/home/SegmentsShowcase";
import { StatsCounter } from "@/components/home/StatsCounter";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { DailyLearningSection } from "@/components/home/DailyLearningSection";
import { FeaturedActivities } from "@/components/home/FeaturedActivities";
import { YoungCreatorsSection } from "@/components/home/YoungCreatorsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — The showstopper first impression */}
      <HeroSection />

      {/* 2. Why Prerana — The 6 Core Educational Pillars */}
      <WhyPreranaSection />

      {/* 3. Featured Magazines — Monthly digital editions & Issue #9 */}
      <FeaturedMagazines />

      {/* 4. Three Dedicated Segments — Toddlers, Juniors, GenZ */}
      <SegmentsShowcase />

      {/* 5. Impact Stats — Animated counters & reach */}
      <StatsCounter />

      {/* 6. Free E-Books & Workbooks — 100% downloadable */}
      <FeaturedBooks />

      {/* 7. Day Activities — Word of the Day & Bhagavad Gita Slokhas */}
      <DailyLearningSection />

      {/* 8. Activities & Field Initiatives — Ground reality & Akshara Abhyas */}
      <FeaturedActivities />

      {/* 7. Young Creators Wall of Fame — Student poems & art */}
      <YoungCreatorsSection />

      {/* 8. Community Voices — Headmasters, teachers & parents */}
      <TestimonialsSection />

      {/* 9. About Foundation & Founders */}
      <AboutSection />

      {/* 10. Newsletter Alerts Signup */}
      <NewsletterSection />

      {/* 11. Call to Action */}
      <CTASection />
    </>
  );
}
