"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, Sparkles, CheckCircle, ArrowRight, Filter } from "lucide-react";
import { ACTIVITIES, Activity } from "@/data";
import { useLiveActivities } from "@/lib/live-data";
import { Button } from "@/components/ui/Button";

const CATEGORIES = [
  "All",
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
    <div className="pt-28 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-saffron-100 border border-saffron-200 text-saffron-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-golden-500 fill-golden-400" />
            Field Programs & Community Learning
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-warm-900 leading-tight mb-4">
            Prerana in Action
          </h1>
          <p className="text-lg text-warm-600 leading-relaxed">
            Real impact happens on the ground. Explore our workshops, creative student competitions, eco-sustainability camps, and village reading room launches.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-6 mb-10 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-2.5 px-5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-saffron-500 text-white shadow-md scale-105"
                  : "bg-white text-warm-700 hover:bg-saffron-50 border border-warm-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Empty State */}
        {filteredActivities.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-saffron-100 max-w-md mx-auto shadow-sm">
            <Calendar className="w-12 h-12 text-saffron-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-warm-900 mb-2">No Activities Found</h3>
            <p className="text-xs text-warm-500 mb-6">
              No initiatives currently found in category &quot;{selectedCategory}&quot;. Check back soon or view all programs.
            </p>
            <button
              onClick={() => setSelectedCategory("All")}
              className="py-2.5 px-6 rounded-xl bg-saffron-500 text-white font-bold text-xs hover:bg-saffron-600 transition-colors shadow-sm cursor-pointer"
            >
              View All Activities
            </button>
          </div>
        )}

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredActivities.map((act) => (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden border border-saffron-100 hover:border-saffron-300 hover:shadow-xl transition-all flex flex-col group shadow-sm"
            >
              {/* Image banner */}
              <div className="relative aspect-video w-full bg-gradient-to-tr from-saffron-100 to-golden-100 overflow-hidden">
                <Image
                  src={act.image}
                  alt={act.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-saffron-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow">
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

              {/* Body */}
              <div className="p-6 flex flex-col flex-grow">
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
                <div className="space-y-1.5 mb-6">
                  {(act.highlights || []).slice(0, 2).map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-warm-700">
                      <span className="text-saffron-500 font-bold mt-0.5">•</span>
                      <span className="line-clamp-1">{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-4 border-t border-saffron-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-warm-700">
                    <Users className="w-4 h-4 text-saffron-500" />
                    <span>{(act.attendeesCount || 0)}+ Participants</span>
                  </div>

                  <Link
                    href={`/activities/${act.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-saffron-600 hover:text-saffron-700"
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
