"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Sparkles,
  Building2,
  ArrowRight,
} from "lucide-react";
import { SITE_CONFIG } from "@/constants";
import { TEAM_MEMBERS } from "@/data";

const OBJECTIVES = [
  {
    title: "Advancement of Literacy & Education",
    desc: "Promote special and foundational education, knowledge, and learning in rural, tribal, and underprivileged communities.",
  },
  {
    title: "Rural Reading Rooms (RRR)",
    desc: "Establish, operate, and maintain child-friendly community reading rooms and knowledge centers equipped with books and digital tools.",
  },
  {
    title: "Mobile Library Services",
    desc: "Deploy mobile library vans to reach remote and underserved hamlets to cultivate lifelong reading habits among children.",
  },
  {
    title: "Publication of Prerana Digital Magazine",
    desc: "Publish and freely distribute monthly digital magazines, journals, books, and multimedia improving cognitive skills and creativity.",
  },
  {
    title: "Foundational Literacy & Numeracy (FLN)",
    desc: "Conduct structured community workshops, logic math camps, and life-skill sessions to eliminate early learning gaps.",
  },
  {
    title: "Bridging Educational Gaps & Zero Dropouts",
    desc: "Implement inclusive mentoring programs that prevent school dropouts and support first-generation school learners.",
  },
];

const TIMELINE = [
  {
    year: "2024",
    title: "The Vision Takes Root",
    desc: "Educators G. Nareshkumar and Mrs. Parijatha Venkata Narendra initiated pilot reading circles in rural Khammam schools to address the acute lack of colorful, value-based children's literature in Telugu and English.",
  },
  {
    year: "2025",
    title: "Mobile Science Labs & Workshops",
    desc: "Expanded into hands-on educational camps, including eco-friendly clay crafting, simple telescope astronomy sessions, and foundational math workshops reaching over 2,000 children.",
  },
  {
    year: "2026",
    title: "Section 8 Incorporation & Magazine Launch",
    desc: "Formally incorporated as Prerana Shiksha Foundation under Section 8 of the Companies Act, registered on NITI Aayog NGO Darpan, and launched the monthly Prerana Digital Children's Magazine.",
  },
];

const WORKFLOW = [
  {
    step: "01",
    title: "School & Village Assessment",
    desc: "We identify government and rural schools needing supplementary reading rooms and literacy reinforcement.",
  },
  {
    step: "02",
    title: "Setting Up Reading Corners",
    desc: "We donate physical storybooks, reading mats, and provide digital tablet access loaded with Prerana publications.",
  },
  {
    step: "03",
    title: "Weekly Mentorship & Art Conclaves",
    desc: "Volunteer mentors conduct interactive storytelling sessions, encouraging kids to write poems and create art.",
  },
  {
    step: "04",
    title: "Monthly Magazine Publication",
    desc: "Selected children's submissions are professionally edited and published in the nationwide monthly edition.",
  },
];

export function AboutPageClient() {
  return (
    <div className="pt-28 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-saffron-100 border border-saffron-200 text-saffron-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-golden-500 fill-golden-400" />
            Our Vision & Journey
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-warm-900 leading-tight mb-6">
            Empowering Minds. Inspiring Futures.
          </h1>
          <p className="text-lg md:text-xl text-warm-600 leading-relaxed">
            Prerana Shiksha Foundation is dedicated to transforming children&apos;s education through storytelling, digital publications, community reading rooms, and creative grassroots initiatives.
          </p>
        </div>

        {/* Foundation Story & Image Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-amber-50">
              <Image
                src="/images/foundation-signboard.jpeg"
                alt="Prerana Registered Office Signboard"
                fill
                className="object-cover"
              />
            </div>
            {/* Mascot float badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white p-4 rounded-2xl shadow-xl border border-saffron-200 flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-saffron-300">
                <Image src="/images/mascot-tiger.jpeg" alt="Chatur the Tiger" fill className="object-cover" />
              </div>
              <div>
                <span className="text-xs font-bold text-saffron-700 block">Official Mascot</span>
                <span className="text-xs text-warm-600 font-medium">Chatur the Wise Tiger</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 text-warm-700 text-base md:text-lg leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900">
              Why We Started Prerana
            </h2>
            <p>
              In many rural and semi-urban communities, access to colorful, imaginative, and value-based children&apos;s books remains a luxury. Standard curricula often fail to ignite the intrinsic joy of discovery and creative thinking.
            </p>
            <p>
              <strong className="text-warm-900">Prerana Shiksha Foundation</strong> was incorporated under Section 8 of the Companies Act, 2013, to create an ecosystem where every child — regardless of geographic or economic barriers — has free access to high-quality digital magazines, e-books, and community reading hubs.
            </p>
            <p>
              Our flagship <strong className="text-saffron-700 font-semibold">Prerana Digital Children&apos;s Magazine</strong> is read by thousands of students, teachers, and parents across schools every month.
            </p>
          </div>
        </div>

        {/* Legal & Governance Credentials Banner */}
        <div className="mb-24 bg-gradient-to-r from-saffron-600 via-saffron-500 to-golden-500 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="text-golden-200 text-xs font-bold uppercase tracking-wider block mb-2">Institutional Transparency</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading">
              Registered Non-Profit Credentials
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-center">
              <ShieldCheck className="w-8 h-8 text-golden-200 mx-auto mb-2" />
              <span className="text-xs text-white/80 uppercase font-bold block mb-1">Entity Type</span>
              <span className="text-base font-bold">Section 8 Company</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-center">
              <Award className="w-8 h-8 text-golden-200 mx-auto mb-2" />
              <span className="text-xs text-white/80 uppercase font-bold block mb-1">Corporate CIN</span>
              <span className="text-sm sm:text-base font-mono font-bold">{SITE_CONFIG.legal.cin}</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-center">
              <Building2 className="w-8 h-8 text-golden-200 mx-auto mb-2" />
              <span className="text-xs text-white/80 uppercase font-bold block mb-1">NITI Aayog Darpan ID</span>
              <span className="text-sm sm:text-base font-mono font-bold">{SITE_CONFIG.legal.darpanId}</span>
            </div>
          </div>
        </div>

        {/* Core Statutory Objectives (From MOA) */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-saffron-600 uppercase tracking-wider">Statutory Mission</span>
            <h3 className="text-3xl font-bold font-heading text-warm-900 mt-1">
              Key Focus Areas of the Foundation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OBJECTIVES.map((obj, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-3xl border border-saffron-100 hover:border-saffron-300 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="w-10 h-10 rounded-2xl bg-saffron-100 text-saffron-700 font-bold text-sm flex items-center justify-center mb-4">
                  0{i + 1}
                </div>
                <h4 className="text-lg font-bold font-heading text-warm-900 mb-2">
                  {obj.title}
                </h4>
                <p className="text-sm text-warm-600 leading-relaxed">
                  {obj.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* The Journey Timeline */}
        <div className="mb-24 bg-cream-50/80 rounded-3xl p-8 sm:p-12 border border-saffron-200/80">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-golden-600 uppercase tracking-wider">Our Milestones</span>
            <h3 className="text-3xl font-bold font-heading text-warm-900 mt-1">
              The Journey of Prerana
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TIMELINE.map((t, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-saffron-100 shadow-sm relative flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-saffron-500 text-white font-bold font-mono text-sm flex items-center justify-center mb-4 shadow">
                  {t.year}
                </div>
                <h4 className="text-lg font-bold font-heading text-warm-900 mb-2">{t.title}</h4>
                <p className="text-xs sm:text-sm text-warm-600 leading-relaxed flex-grow">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How We Partner with Schools Workflow */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-saffron-600 uppercase tracking-wider">Model of Engagement</span>
            <h3 className="text-3xl font-bold font-heading text-warm-900 mt-1">
              How We Partner with Rural Schools
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW.map((w, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-6 border border-saffron-100 shadow-sm flex flex-col">
                <span className="text-3xl font-black font-mono text-saffron-400 mb-2">{w.step}</span>
                <h4 className="text-base font-bold font-heading text-warm-900 mb-2">{w.title}</h4>
                <p className="text-xs text-warm-600 leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Meet the Founders */}
        <div id="team" className="mb-20 pt-8 border-t border-saffron-200/60">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-golden-600 uppercase tracking-wider">Founding Leadership</span>
            <h3 className="text-3xl font-bold font-heading text-warm-900 mt-1">
              Visionaries Behind the Mission
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-3xl p-8 shadow-sm border border-saffron-200 flex flex-col items-center sm:items-start text-center sm:text-left gap-6"
              >
                <div className="relative w-32 h-32 rounded-3xl overflow-hidden border-4 border-amber-100 shadow-lg shrink-0">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-bold text-saffron-600 uppercase tracking-wider">
                    {member.role}
                  </span>
                  <h4 className="text-2xl font-bold font-heading text-warm-900 mt-1">
                    {member.name}
                  </h4>
                  <p className="text-xs text-warm-500 font-medium mb-4">{member.title}</p>
                  
                  <p className="text-sm text-warm-700 leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200/70 text-xs italic text-warm-800">
                    &ldquo;{member.quote}&rdquo;
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-cream-50 p-8 sm:p-12 rounded-3xl border border-saffron-200">
          <h3 className="text-2xl font-bold font-heading text-warm-900 mb-3">
            Want to Collaborate or Partner With Us?
          </h3>
          <p className="text-sm sm:text-base text-warm-600 max-w-xl mx-auto mb-6">
            We actively collaborate with schools, educators, volunteers, and CSR partners to expand our reach across Telangana and beyond.
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center justify-center gap-1 rounded-2xl bg-warm-900 px-8 py-3 text-sm font-bold text-white shadow-warm hover:bg-warm-800 transition-colors"
          >
            Get in Touch with Our Team
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

      </div>
    </div>
  );
}
