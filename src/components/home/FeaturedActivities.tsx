"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import { ACTIVITIES } from "@/data";
import { useLiveActivities } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

export function FeaturedActivities() {
  const liveActivities = useLiveActivities(ACTIVITIES);

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Community & Learning"
          title="Activities & Field Initiatives"
          subtitle="Beyond digital pages, we conduct hands-on rural literacy drives, STEM science conclaves, and eco-friendly workshops."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {liveActivities.slice(0, 3).map((act) => (
            <motion.div
              key={act.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="bg-cream-50/60 rounded-3xl overflow-hidden border border-saffron-200/60 hover:border-saffron-300 hover:shadow-xl transition-all flex flex-col group"
            >
              {/* Activity Image Banner */}
              <div className="relative aspect-video w-full bg-gradient-to-tr from-saffron-100 to-golden-100 overflow-hidden">
                <Image
                  src={act.image}
                  alt={act.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category & Status Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-saffron-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-sm">
                    {act.category}
                  </span>
                  <span className="bg-white/95 backdrop-blur-md text-warm-800 font-semibold text-xs px-2.5 py-1 rounded-full border border-warm-200 flex items-center gap-1 shadow-sm">
                    {act.status === "Completed" ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-golden-500" />
                    )}
                    {act.status}
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Meta details (Date & Location) */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-warm-500 font-medium mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-saffron-500" />
                    {act.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-saffron-500" />
                    {(act.location || "").split(",")[0]}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-warm-900 mb-2 group-hover:text-saffron-600 transition-colors line-clamp-1">
                  {act.title}
                </h3>

                <p className="text-sm text-warm-600 leading-relaxed mb-4 line-clamp-2 flex-grow">
                  {act.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-1.5 mb-5">
                  {(act.highlights || []).slice(0, 2).map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-warm-700">
                      <span className="text-saffron-500 font-bold mt-0.5">•</span>
                      <span className="line-clamp-1">{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-saffron-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-warm-700">
                    <Users className="w-4 h-4 text-saffron-500" />
                    <span>{act.attendeesCount}+ Children Impacted</span>
                  </div>

                  <Link
                    href={`/activities/${act.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-saffron-600 hover:text-saffron-700"
                  >
                    Details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Activities Button */}
        <div className="mt-14 text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="font-bold text-base border-2 border-saffron-400 text-saffron-700 hover:bg-saffron-50 px-8 rounded-2xl"
          >
            <Link href="/activities">
              Explore All Foundation Activities & Events
              <ArrowRight className="w-5 h-5 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
