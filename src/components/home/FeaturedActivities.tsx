"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import { ACTIVITIES } from "@/data";
import { useLiveActivities } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 105, damping: 16 },
  },
};

export function FeaturedActivities() {
  const liveActivities = useLiveActivities(ACTIVITIES);
  // Highlight field activities including Akshara Abhyas, Clay Workshop & Rural Reading Rooms
  const priorityIds = ["act-akshara-abhyas", "act-1", "act-2"];
  const prioritized = priorityIds
    .map((id) => liveActivities.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const fallback = liveActivities.filter(
    (a) => a.id !== "act-handwriting" && a.id !== "act-women-empowerment"
  );
  const displayList = prioritized.length >= 3 ? prioritized : fallback.slice(0, 3);

  return (
    <section className="py-18 md:py-24 bg-ivory-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Community & Field Programs"
          title="Activities & Field Initiatives"
          subtitle="Hands-on grassroots literacy drives like Prerana Akshara Abhyas, Rural Reading Rooms, STEM conclaves, and eco-friendly workshops."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {displayList.map((act) => (
            <motion.div
              key={act.id}
              variants={itemVariants}
              className="botanical-card overflow-hidden flex flex-col group"
            >
              <div className="relative aspect-video w-full bg-sage-100 overflow-hidden">
                <Image
                  src={act.image}
                  alt={act.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 380px"
                  className="object-cover object-[50%_28%] group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-forest-800/95 text-white font-bold text-[11px] px-3 py-1 rounded-full shadow-xs">
                    {act.category}
                  </span>
                  <span className="bg-white/95 backdrop-blur-md text-forest-900 font-semibold text-[11px] px-2.5 py-1 rounded-full border border-sage-200 flex items-center gap-1 shadow-xs">
                    {act.status === "Completed" ? (
                      <CheckCircle className="w-3 h-3 text-forest-600" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-diya-500" />
                    )}
                    {act.status}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center gap-3 text-xs text-warm-500 font-medium mb-2.5">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-forest-700" />
                    {act.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-forest-700" />
                    {(act.location || "").split(",")[0]}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-forest-950 mb-2 group-hover:text-forest-700 transition-colors line-clamp-1">
                  {act.title}
                </h3>

                <p className="text-sm text-warm-600 leading-relaxed mb-4 line-clamp-2 flex-grow">
                  {act.description}
                </p>

                <div className="space-y-1.5 mb-5">
                  {(act.highlights || []).slice(0, 2).map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-warm-700">
                      <span className="text-forest-600 font-bold mt-0.5">•</span>
                      <span className="line-clamp-1">{hl}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-sage-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-forest-800">
                    <Users className="w-4 h-4 text-forest-600" />
                    <span>{act.attendeesCount}+ Impacted</span>
                  </div>

                  <Link
                    href={`/activities/${act.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-forest-700 hover:text-forest-900"
                  >
                    Details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/activities"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-forest-outline font-bold text-sm sm:text-base"
          >
            <span>Explore All Foundation Activities &amp; Events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
