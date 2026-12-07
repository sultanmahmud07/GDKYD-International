"use client";

import {
  MdAutoAwesome,
  MdBusiness,
  MdDiamond,
  MdEco,
  MdEngineering,
  MdGavel,
  MdGroups,
  MdOutlineKeyboardDoubleArrowRight,
  MdPublic,
  MdSupportAgent,
  MdTrendingUp,
  MdVerified,
} from "react-icons/md";

const STATS = [
  {
    icon: <MdTrendingUp size={32} />,
    value: "25+",
    label: "Years Since 1999",
    color: "text-[#064a9b]",
  },
  {
    icon: <MdGroups size={32} />,
    value: "800+",
    label: "Global Companies",
    color: "text-[#0F766E]",
  },
  {
    icon: <MdEngineering size={32} />,
    value: "150+",
    label: "Team & R&D Staff",
    color: "text-[#064a9b]",
  },
  {
    icon: <MdPublic size={32} />,
    value: "30+",
    label: "Countries Served",
    color: "text-[#0F766E]",
  },
];

const CORE_FEATURES = [
  {
    icon: <MdAutoAwesome size={24} />,
    iconBg: "bg-[#064a9b]/10 text-[#064a9b]",
    title: "Innovation",
    desc: "40+ R&D specialists continuously advancing ultrasonic and mechanical automation.",
  },
  {
    icon: <MdVerified size={24} />,
    iconBg: "bg-[#0F766E]/10 text-[#0F766E]",
    title: "Quality Product",
    desc: "ISO 9001 & CE certified machinery built for continuous factory-scale durability.",
  },
  {
    icon: <MdEco size={24} />,
    iconBg: "bg-emerald-50 text-emerald-700",
    title: "Sustainability",
    desc: "Energy-efficient engineering designed to reduce fabric waste and power draw.",
  },
  {
    icon: <MdSupportAgent size={24} />,
    iconBg: "bg-sky-50 text-[#064a9b]",
    title: "24/7 Support",
    desc: "1-year warranty, free training, remote assistance, and on-site installation.",
  },
];

const WeDo = () => {
  return (
    <div>
      {/* Light Stats Band */}
      <section className="py-12 md:py-16 bg-[#F4F6F9]">
        <div className="main_container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className={`mb-3 ${stat.color}`}>{stat.icon}</div>
                <p className="text-3xl md:text-4xl font-extrabold text-[#0F2854] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm font-medium text-slate-600 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-12 md:py-20 bg-white">
        <div className="main_container">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <span className="inline-block px-3.5 py-1 bg-[#064a9b]/10 text-[#064a9b] text-xs font-bold uppercase tracking-wider rounded-full mb-2.5">
              Why KYD
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F2854]">
              Core Features
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-100 rounded-xl bg-white overflow-hidden shadow-2xs mb-12 md:mb-16">
            {CORE_FEATURES.map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-white p-7 md:p-8 border-b sm:border-r border-slate-100 last:border-r-0 hover:shadow-[0_14px_35px_rgba(15,23,42,0.08)] hover:z-10 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-full ${item.iconBg} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0F2854] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#0F766E] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          {/* Culture, Vision & Services Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <InfoCard
              icon={<MdBusiness />}
              title="Company Culture"
              desc="Creativity, collaboration, and continuous learning form the foundation of KYD. We invest in our team's growth to foster engineering excellence and fresh solutions."
              iconStyle="bg-[#064a9b]/10 text-[#064a9b]"
            />
            <InfoCard
              icon={<MdEngineering />}
              title="What We Do"
              desc="Since 1999, KYD has engineered customizable nonwoven fabric machinery integrating ultrasonic and mechanical technology for global medical, cosmetic, and PPE producers."
              iconStyle="bg-[#0F766E]/10 text-[#0F766E]"
            />
            <InfoCard
              icon={<MdDiamond />}
              title="Future Vision"
              desc="Looking ahead, KYD aims to expand our global reach and introduce next-generation automation that keeps our clients competitive worldwide."
              iconStyle="bg-[#064a9b]/10 text-[#064a9b]"
            />
            <InfoCard
              icon={<MdGavel />}
              title="Certifications & Accreditations"
              desc="Our quality commitment is recognized internationally with ISO 9001 and CE Marking alongside industry awards for engineering performance."
              iconStyle="bg-[#0F766E]/10 text-[#0F766E]"
            />
          </div>

          {/* Key Services Summary */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6 md:p-10 border border-slate-200/80">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <h3 className="text-2xl font-bold text-[#0F2854] mb-3">
                  Our Services
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  At KYD, we build lasting partnerships through end-to-end
                  consultation, precision manufacturing, and responsive global
                  technical service.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2 text-[#064a9b] font-bold text-sm mb-2">
                    <MdOutlineKeyboardDoubleArrowRight />
                    <span>Pre-Sales Support</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Expert consultations, custom design drawings, and tailored
                    production line configuration.
                  </p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2 text-[#0F766E] font-bold text-sm mb-2">
                    <MdOutlineKeyboardDoubleArrowRight />
                    <span>After-Sales Support</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    One-year warranty, free operator training, manuals, remote
                    troubleshooting, and on-site service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const InfoCard = ({ icon, title, desc, iconStyle }) => (
  <div className="bg-[#F8FAFC] p-6 md:p-7 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all duration-300">
    <div className="flex items-center gap-3 mb-3">
      <div className={`p-2.5 rounded-lg text-xl ${iconStyle}`}>{icon}</div>
      <h3 className="text-lg font-bold text-[#0F2854]">{title}</h3>
    </div>
    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
      {desc}
    </p>
  </div>
);

export default WeDo;
