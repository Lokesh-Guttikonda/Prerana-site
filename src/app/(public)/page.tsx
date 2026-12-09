import { HeroSection } from "@/components/home/HeroSection";
import { DailyLearningSection } from "@/components/home/DailyLearningSection";
import { HandwritingSection } from "@/components/home/HandwritingSection";
import { FeaturedMagazines } from "@/components/home/FeaturedMagazines";
import { SegmentsShowcase } from "@/components/home/SegmentsShowcase";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { WomenEmpowermentSection } from "@/components/home/WomenEmpowermentSection";
import { FeaturedActivities } from "@/components/home/FeaturedActivities";
import { YoungCreatorsSection } from "@/components/home/YoungCreatorsSection";
import { WhyPreranaSection } from "@/components/home/WhyPreranaSection";
import { StatsCounter } from "@/components/home/StatsCounter";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { SupportMissionSection } from "@/components/home/SupportMissionSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — Sunlit Botanical Hero with Glowing Clay Diya Portrait */}
      <HeroSection />

      {/* 2. Signature Soft-Sage Impact Counters Bar right below Hero */}
      <StatsCounter />

      {/* 3. Daily Drops — Word of Wisdom, Moral Picture Stories, Amazing Facts & Gita Wisdom */}
      <DailyLearningSection />

      {/* 4. Prerana Handwriting — Interactive Guided Trace Pad & School Camps */}
      <HandwritingSection />

      {/* 5. Featured Digital Magazines */}
      <FeaturedMagazines />

      {/* 6. Three Dedicated Editions — Toddlers (4-7), Juniors (8-15), GenZ (16+) */}
      <SegmentsShowcase />

      {/* 7. Free E-Books & Workbooks */}
      <FeaturedBooks />

      {/* 8. Women Empowerment Wing — Mothers, Teachers & Girl Changemakers */}
      <WomenEmpowermentSection />

      {/* 9. Community Activities & Workshops (Prerana Akshara Abhyas & Field Drives) */}
      <FeaturedActivities />

      {/* 10. Young Creators Wall of Fame */}
      <YoungCreatorsSection />

      {/* 11. Why Prerana — Six Pillars of Child Enrichment */}
      <WhyPreranaSection />

      {/* 12. Voices of Teachers & Parents + Founders Story */}
      <TestimonialsSection />
      <AboutSection />

      {/* 12. Support & Future Funding Mission */}
      <SupportMissionSection />

      {/* 13. Newsletter & Final Call to Action */}
      <NewsletterSection />
      <CTASection />
    </>
  );
}
