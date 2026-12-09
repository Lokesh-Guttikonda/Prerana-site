"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, Sparkles, CheckCircle, ArrowRight } from "lucide-react";
import { ACTIVITIES } from "@/data";
import { useLiveActivities } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORIES = [
  "All",
  "Handwriting",
  "Women Empowerment",
  "Community & Culture",
  "Eco & Nature",
  "Rural Reading Rooms",
  "Competitions",
  "Workshops",
  "Creative Arts",
] as const;

export function ActivitiesListClient() {
  const activities = useLiveActivities(ACTIVITIES);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredActivities = activities.filter((act) => {
    return selectedCategory === "All" || act.category === selectedCategory;
  });

  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge="Field Programs & Community Learning"
          title="Prerana in Action"
          subtitle="Explore our hands-on school workshops, Prerana Akshara Abhyas drives, Handwriting camps, eco-craft circles, and Rural Reading Room launches."
        />

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 pb-4 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-2 px-4 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-forest-700 text-white shadow-xs"
                  : "bg-white text-forest-800 hover:bg-sage-50 border border-sage-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Empty State */}
        {filteredActivities.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-sage-200 max-w-md mx-auto shadow-xs">
            <Calendar className="w-12 h-12 text-forest-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-forest-950 mb-2">No Activities Found</h3>
            <p className="text-xs text-warm-500 mb-6">
              No initiatives currently listed under category &quot;{selectedCategory}&quot;. View all programs instead.
            </p>
            <button
              onClick={() => setSelectedCategory("All")}
              className="py-2.5 px-6 rounded-xl btn-forest-primary text-xs font-bold cursor-pointer"
            >
              View All Activities
            </button>
          </div>
        )}

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredActivities.map((act) => (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
                  <span className="bg-forest-800/95 text-white font-bold text-[11px] px-3 py-1 rounded-full shadow">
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
                <div className="flex flex-wrap items-center gap-3 text-xs text-warm-500 font-medium mb-3">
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

                <div className="space-y-1.5 mb-6">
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
                    <span>{(act.attendeesCount || 0)}+ Participants</span>
                  </div>

                  <Link
                    href={`/activities/${act.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-forest-700 hover:text-forest-900"
                  >
                    View Details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
