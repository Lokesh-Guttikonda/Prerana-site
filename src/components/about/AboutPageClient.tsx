"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Building2,
  ArrowRight,
} from "lucide-react";
import { SITE_CONFIG } from "@/constants";
import { TEAM_MEMBERS } from "@/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

const OBJECTIVES = [
  {
    title: "Advancement of Literacy & Education",
    desc: "Promote foundational literacy, knowledge, and value-based learning across rural, tribal, Government, and Private school communities.",
  },
  {
    title: "Rural Reading Rooms (RRR)",
    desc: "Establish and nurture welcoming village reading rooms and community knowledge hubs stocked with storybooks and digital tools.",
  },
  {
    title: "Prerana Handwriting & Akshara Abhyas",
    desc: "Conduct inspiring school camps helping children write neatly in English, Telugu & Hindi and fall in love with foundational learning.",
  },
  {
    title: "Publication of Prerana Digital Magazine",
    desc: "Publish and freely distribute monthly bilingual digital magazines, e-books, and daily WhatsApp drops sparking lifelong curiosity.",
  },
  {
    title: "Women Empowerment & Mother Mentors",
    desc: "Equip mothers, women teachers, and young girls with literacy mentorship circles, leadership training, and self-reliance skills.",
  },
  {
    title: "Bridging Educational Gaps & Zero Dropouts",
    desc: "Build inclusive support systems that celebrate first-generation learners and keep children engaged with joyful creative education.",
  },
];

const TIMELINE = [
  {
    year: "2024",
    title: "Pilot Reading Circles Begin",
    desc: "Educators G. Nareshkumar and Mrs. Parijatha Venkata Narendra launched grassroots reading circles in Khammam schools to bridge access to illustrated bilingual children's books.",
  },
  {
    year: "2025",
    title: "Workshops, STEM & Akshara Drives",
    desc: "Expanded into eco-friendly clay crafting, handwriting workshops, storytelling conclaves, and community reading rooms reaching over 2,000 children.",
  },
  {
    year: "2026",
    title: "Section 8 Incorporation & Digital Magazine",
    desc: "Formally incorporated as Prerana Shiksha Foundation under Section 8 of the Companies Act, registered on NITI Aayog NGO Darpan, and scaled Prerana Digital Magazine.",
  },
];

const WORKFLOW = [
  {
    step: "01",
    title: "School & Village Assessment",
    desc: "We collaborate with Government & Private school principals needing reading corners and handwriting programs.",
  },
  {
    step: "02",
    title: "Setting Up Reading Corners",
    desc: "We provide curated storybooks, bilingual posters, reading mats, and digital magazine access.",
  },
  {
    step: "03",
    title: "Weekly Mentorship & Workshops",
    desc: "Dedicated educators lead storytelling circles, Akshara Abhyas drills, and handwriting refinement.",
  },
  {
    step: "04",
    title: "Publishing Young Creators",
    desc: "Student poems, artwork, and ideas are featured in the monthly nationwide edition of Prerana Magazine.",
  },
];

export function AboutPageClient() {
  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge="Our Vision & Journey"
          title="Empowering Minds. Inspiring Futures."
          subtitle="Prerana Shiksha Foundation transforms children's education through illustrated storytelling, free digital publications, handwriting workshops, and grassroots reading rooms."
        />

        {/* Story & Visual Signboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 mt-4">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl border-2 border-white bg-sage-50">
              <Image
                src="/images/foundation-signboard.jpeg"
                alt="Prerana Registered Office Signboard"
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-5 bg-white p-4 rounded-2xl shadow-xl border border-sage-200 flex items-center gap-3 w-fit">
              <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-sage-300 bg-white p-1">
                <Image src="/images/mascot-tiger.jpeg" alt="Chatur the Tiger" fill className="object-contain" />
              </div>
              <div>
                <span className="text-xs font-bold text-forest-800 block">Official Mascot</span>
                <span className="text-xs text-warm-600 font-medium">Chatur the Wise Tiger</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 text-warm-700 text-base md:text-lg leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-forest-950">
              Why We Started Prerana
            </h2>
            <p>
              In many rural and semi-urban communities, colorful, value-based children&apos;s books remain out of reach. Standard memorization often leaves curiosity behind.
            </p>
            <p>
              <strong className="text-forest-950">Prerana Shiksha Foundation</strong> was incorporated under Section 8 of the Companies Act, 2013, so every student — in both Government and Private classrooms — receives 100% free magazines, e-books, daily vocabulary cards, and compassionate mentorship.
            </p>
            <p>
              Our flagship <strong className="text-forest-800 font-semibold">Prerana Digital Children&apos;s Magazine</strong> inspires thousands of children, educators, and families each month.
            </p>
          </div>
        </div>

        {/* Institutional Credentials */}
        <div className="mb-20 bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl border border-forest-700">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="text-diya-300 text-xs font-bold uppercase tracking-wider block mb-2">
              Institutional Transparency
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading">
              Registered Non-Profit Credentials
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 text-center">
              <ShieldCheck className="w-8 h-8 text-diya-300 mx-auto mb-2" />
              <span className="text-xs text-forest-200 uppercase font-bold block mb-1">Entity Type</span>
              <span className="text-base font-bold">Section 8 Company</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 text-center">
              <Award className="w-8 h-8 text-diya-300 mx-auto mb-2" />
              <span className="text-xs text-forest-200 uppercase font-bold block mb-1">Corporate CIN</span>
              <span className="text-sm sm:text-base font-mono font-bold">{SITE_CONFIG.legal.cin}</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 text-center">
              <Building2 className="w-8 h-8 text-diya-300 mx-auto mb-2" />
              <span className="text-xs text-forest-200 uppercase font-bold block mb-1">NITI Aayog Darpan ID</span>
              <span className="text-sm sm:text-base font-mono font-bold">{SITE_CONFIG.legal.darpanId}</span>
            </div>
          </div>
        </div>

        {/* Core Objectives */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-wider">Statutory Mission</span>
            <h3 className="text-3xl font-bold font-heading text-forest-950 mt-1">
              Key Focus Areas of the Foundation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OBJECTIVES.map((obj, i) => (
              <div key={i} className="botanical-card p-6 flex flex-col">
                <div className="w-10 h-10 rounded-xl bg-forest-700 text-white font-bold text-sm flex items-center justify-center mb-4 shadow-2xs">
                  0{i + 1}
                </div>
                <h4 className="text-lg font-bold font-heading text-forest-950 mb-2">
                  {obj.title}
                </h4>
                <p className="text-sm text-warm-600 leading-relaxed">
                  {obj.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20 bg-sage-100/80 rounded-3xl p-8 sm:p-12 border border-sage-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-wider">Our Milestones</span>
            <h3 className="text-3xl font-bold font-heading text-forest-950 mt-1">
              The Journey of Prerana
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TIMELINE.map((t) => (
              <div key={t.year} className="bg-white rounded-2xl p-6 border border-sage-200 shadow-xs flex flex-col">
                <div className="w-14 h-10 rounded-xl bg-forest-700 text-white font-bold font-mono text-sm flex items-center justify-center mb-4">
                  {t.year}
                </div>
                <h4 className="text-lg font-bold font-heading text-forest-950 mb-2">{t.title}</h4>
                <p className="text-xs sm:text-sm text-warm-600 leading-relaxed flex-grow">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-wider">Model of Engagement</span>
            <h3 className="text-3xl font-bold font-heading text-forest-950 mt-1">
              How We Partner with Schools
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW.map((w) => (
              <div key={w.step} className="botanical-card p-6 flex flex-col">
                <span className="text-3xl font-bold font-mono text-forest-600 mb-2">{w.step}</span>
                <h4 className="text-base font-bold font-heading text-forest-950 mb-2">{w.title}</h4>
                <p className="text-xs text-warm-600 leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Founders */}
        <div id="team" className="mb-18 pt-8 border-t border-sage-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-forest-700 uppercase tracking-wider">Founding Leadership</span>
            <h3 className="text-3xl font-bold font-heading text-forest-950 mt-1">
              Visionaries Behind the Mission
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="botanical-card p-6 sm:p-8 flex flex-col justify-between gap-5 h-full"
              >
                <div>
                  <div className="flex flex-col sm:flex-row items-center gap-5 pb-5 border-b border-sage-100 text-center sm:text-left">
                    <div className="relative w-28 h-32 sm:w-32 sm:h-36 rounded-tl-[2.5rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.5rem] overflow-hidden border-2 border-white ring-2 ring-sage-300/90 shadow-md shrink-0 bg-[#F8F5EF]">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="128px"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="flex flex-col items-center sm:items-start">
                      <span className="inline-block text-[11px] font-bold text-forest-800 bg-sage-100 border border-sage-200 px-3 py-0.5 rounded-full uppercase tracking-wider mb-1.5">
                        {member.role}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-bold font-heading text-forest-950 leading-snug">
                        {member.name}
                      </h4>
                      <p className="text-xs text-warm-600 font-semibold mt-1">{member.title}</p>
                    </div>
                  </div>

                  <p className="text-sm text-warm-700 leading-relaxed pt-4">
                    {member.bio}
                  </p>
                </div>

                <div className="p-4 bg-sage-50 rounded-2xl border border-sage-200 border-l-4 border-l-forest-600 text-xs italic text-forest-950 mt-auto">
                  &ldquo;{member.quote}&rdquo;
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-sage-100/80 p-8 sm:p-12 rounded-3xl border border-sage-200">
          <h3 className="text-2xl font-bold font-heading text-forest-950 mb-3">
            Want to Collaborate or Partner With Us?
          </h3>
          <p className="text-sm sm:text-base text-warm-600 max-w-xl mx-auto mb-6">
            We collaborate with schools, educators, volunteers, and CSR partners to expand free children&apos;s literacy across Telangana and India.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl btn-forest-primary px-8 py-3.5 text-sm font-bold"
          >
            <span>Get in Touch with Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
