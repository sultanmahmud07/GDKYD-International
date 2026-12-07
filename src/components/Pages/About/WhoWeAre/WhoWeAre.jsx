import Image from "next/image";
import { MdCheck, MdPhoneInTalk, MdVerifiedUser } from "react-icons/md";
import img from "../../../../../public/assets/about-img/who-we-are.jpg";
import mainLogo from "../../../../../public/assets/logo/main-logo.webp";

const HIGHLIGHTS = [
  "150+ dedicated employees including 40+ R&D engineers and 20+ after-sales specialists.",
  "Trusted by 800+ companies across 30+ countries, including Honeywell, WEGO, DJI, and Winner Medical.",
  "Integrated ultrasonic & mechanical automation tailored from design to on-site installation.",
];

const WhoWeAre = ({ teamMember }) => {
  const specialistName = teamMember?.name_en || "KYD Engineering Team";
  const specialistRole = teamMember?.role || "Precision Machinery Specialists";
  const specialistImg = teamMember?.image || mainLogo;

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="main_container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-4 bg-[#F4F6F9] rounded-full blur-2xl opacity-80"
            />
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-100 shadow-[0_16px_45px_rgba(15,23,42,0.08)] bg-white p-2">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden">
                <Image
                  src={img}
                  alt="Guangdong KYD Precision Machinery manufacturing facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm border border-slate-100 rounded-xl px-4 py-2.5 shadow-md flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                  <MdVerifiedUser size={20} />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#0F2854] leading-tight">
                    Since 1999
                  </p>
                  <p className="text-[11px] text-slate-500">
                    ISO 9001 &amp; CE Certified
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7">
            <span className="inline-block px-3.5 py-1 bg-[#0F766E]/10 text-[#0F766E] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
              Company Overview
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#0F2854] leading-tight mb-4">
              Your Faithful Partner in Precision Machinery
            </h2>

            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
              Since our establishment in 1999, Guangdong KYD Precision Machinery
              Co., Ltd. has been a leading manufacturer of nonwoven fabric
              product-making machines, uniting mechanical and ultrasonic
              technology with a customer-first approach.
            </p>

            {/* Checkmark List */}
            <ul className="space-y-3.5 mb-8">
              {HIGHLIGHTS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0 mt-0.5">
                    <MdCheck size={16} />
                  </span>
                  <span className="text-slate-700 text-sm md:text-[15px] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Bottom Specialist + Support Bar */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[#F4F6F9] border border-slate-200 shrink-0">
                  <Image
                    src={specialistImg}
                    alt={specialistName}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-[#0F2854] text-sm md:text-base leading-tight">
                    {specialistName}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {specialistRole}
                  </p>
                </div>
              </div>

              <a
                href="tel:+8613902617335"
                className="group flex items-center gap-3 bg-[#F4F6F9] hover:bg-[#064a9b] px-5 py-3 rounded-lg transition-colors"
              >
                <span className="text-[#0F766E] group-hover:text-white transition-colors">
                  <MdPhoneInTalk size={22} />
                </span>
                <div>
                  <span className="block text-[11px] font-medium text-slate-500 group-hover:text-blue-100 transition-colors">
                    Get Support
                  </span>
                  <span className="block text-sm md:text-base font-bold text-[#0F2854] group-hover:text-white transition-colors">
                    +86-13902617335
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
