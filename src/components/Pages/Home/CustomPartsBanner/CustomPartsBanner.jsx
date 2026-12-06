import Link from "next/link";
import { MdArrowForward } from "react-icons/md";

const CustomPartsBanner = () => {
  return (
    <section
      id="custom_part"
      className="custom_part_section relative min-h-[440px] md:min-h-[540px] lg:min-h-[620px] flex items-center"
    >
      {/* Fixed viewport video clipped to this section window */}
      <div
        className="custom_part_fixed_layer fixed inset-0 w-full h-dvh pointer-events-none z-0"
        aria-hidden="true"
      >
        <video
          className="custom_part_video w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/assets/home-img/custom-part-banner.png"
        >
          <source src="/assets/home-img/gdkyd_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2854]/70 via-black/55 to-[#0F2854]/75" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full py-20 md:py-28 lg:py-36">
        <div className="main_container">
          <div className="custom_part_content flex flex-col items-center justify-center text-center gap-5 max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-bold uppercase tracking-widest">
              Automated Production Line
            </span>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-md leading-tight">
              See Our Machines in Action
            </h2>

            <p className="text-white/90 text-sm md:text-lg max-w-2xl leading-relaxed">
              Precision-engineered nonwoven, medical mask, and automated
              packaging systems built for continuous industrial output.
            </p>

            <div className="custom_part_cta pt-2">
              <Link
                href="/product"
                className="inline-flex items-center gap-2 font-bold bg-gradient-to-r from-[#4177B7] to-[#86BCFC] hover:from-[#064a9b] hover:to-[#4177B7] py-3.5 px-8 rounded-xl text-sm md:text-base uppercase tracking-wider text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>EXPLORE NOW</span>
                <MdArrowForward size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomPartsBanner;
