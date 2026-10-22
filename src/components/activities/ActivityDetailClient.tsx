"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  Send,
} from "lucide-react";
import { Activity } from "@/data";
import { useLiveActivities } from "@/lib/live-data";
import { saveLead } from "@/lib/leads";

interface Props {
  activity: Activity;
  relatedActivities: Activity[];
}


export function ActivityDetailClient({ activity: initialAct, relatedActivities }: Props) {
  const liveActivities = useLiveActivities();
  const activity = liveActivities.find((a) => a.id === initialAct.id || a.slug === initialAct.slug) || initialAct;

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [volunteerName, setVolunteerName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [volunteerContact, setVolunteerContact] = useState("");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (volunteerName && volunteerContact) {
      const isEmail = volunteerContact.includes("@");
      saveLead({
        type: "workshop",
        name: volunteerName,
        email: isEmail ? volunteerContact : "",
        phone: !isEmail ? volunteerContact : "",
        schoolName: schoolName || volunteerName,
        subject: `School Workshop Request: ${activity.title}`,
        message: `Interested in hosting "${activity.title}". Institution: ${schoolName || "Not specified"}. Contact provided: ${volunteerContact}`,
        meta: {
          activityTitle: activity.title,
          city: activity.location,
        },
      });
      setFormSubmitted(true);
      setVolunteerName("");
      setSchoolName("");
      setVolunteerContact("");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setFormSubmitted(false), 6000);
    }
  };

  return (
    <div className="pt-28 md:pt-32 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-warm-500 mb-6">
          <Link href="/" className="hover:text-saffron-600">Home</Link>
          <span>/</span>
          <Link href="/activities" className="hover:text-saffron-600">Activities</Link>
          <span>/</span>
          <span className="text-saffron-700 font-bold">{activity.title}</span>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-3xl overflow-hidden border border-saffron-200 shadow-sm mb-12">
          <div className="relative aspect-[21/9] w-full bg-gradient-to-tr from-saffron-100 to-golden-100">
            <Image
              src={activity.image}
              alt={activity.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-warm-900/80 via-warm-900/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-saffron-500 text-white font-bold text-xs px-3 py-1 rounded-full">
                  {activity.category}
                </span>
                <span className="bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-medium">
                  {activity.status}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading">
                {activity.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-warm-100 text-xs sm:text-sm text-warm-600 font-medium">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-saffron-600" />
                <span>{activity.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-saffron-600" />
                <span>{activity.location}</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-saffron-700">
                <Users className="w-4 h-4 text-saffron-600" />
                <span>{activity.attendeesCount}+ Students Participated</span>
              </div>
            </div>

            {/* Description Body */}
            <div className="py-6 space-y-4 text-warm-700 text-base leading-relaxed">
              <h2 className="text-xl font-bold font-heading text-warm-900">About the Initiative</h2>
              <p>{activity.description}</p>
            </div>

            {/* Key Highlights */}
            <div className="bg-amber-50/80 rounded-2xl p-6 border border-amber-200/60 mb-8">
              <h3 className="font-bold text-base text-saffron-900 flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-golden-600" />
                Highlights & Impact Outcomes
              </h3>
              <ul className="space-y-3">
                {(activity.highlights || []).map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-warm-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Volunteer / School Partnership Form */}
            <div className="bg-gradient-to-r from-saffron-500 to-golden-500 rounded-3xl p-6 sm:p-8 text-white">
              <h3 className="text-xl font-bold font-heading mb-2">
                Want to Host a Similar Activity at Your School or Village?
              </h3>
              <p className="text-xs sm:text-sm text-white/90 mb-6">
                Prerana Shiksha Foundation conducts free reading room setups, clay crafting workshops, and STEM science camps for schools across Telangana.
              </p>

              {formSubmitted ? (
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center text-white font-bold">
                  🎉 Thank you! Our Foundation coordinator will contact you shortly.
                </div>
              ) : (
                <form onSubmit={handleVolunteerSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    aria-label="Your Name"
                    value={volunteerName}
                    onChange={(e) => setVolunteerName(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white text-warm-900 text-xs sm:text-sm focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="School / Organization"
                    aria-label="School or Organization"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white text-warm-900 text-xs sm:text-sm focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Phone or Email *"
                    aria-label="Phone or Email"
                    value={volunteerContact}
                    onChange={(e) => setVolunteerContact(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white text-warm-900 text-xs sm:text-sm focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="py-3 px-6 rounded-xl bg-warm-900 hover:bg-warm-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Request Activity
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Related Activities */}
        {relatedActivities.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold font-heading text-warm-900 mb-6">
              Other Foundation Activities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedActivities.map((ra) => (
                <Link
                  key={ra.id}
                  href={`/activities/${ra.slug}`}
                  className="bg-white rounded-2xl p-4 border border-saffron-100 hover:shadow-lg hover:border-saffron-300 transition-all flex items-center gap-4 group"
                >
                  <div className="relative w-20 aspect-video rounded-xl overflow-hidden bg-amber-50 shrink-0">
                    <Image src={ra.image} alt={ra.title} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-warm-900 group-hover:text-saffron-600 transition-colors line-clamp-1">
                      {ra.title}
                    </h4>
                    <p className="text-xs text-warm-500">
                      {ra.date} • {ra.location ? ra.location.split(",")[0] : "Telangana"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
