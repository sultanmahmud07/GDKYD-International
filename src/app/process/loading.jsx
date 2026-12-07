import TopGap from "../../components/Shared/TopGap/TopGap";

const ProcessLoading = () => {
  return (
    <div className="bg-white min-h-screen">
      <TopGap />

      {/* ShareBanner Skeleton matching process page banner + breadcrumb bar */}
      <section className="animate-pulse">
        <div className="h-[20vh] md:h-[40vh] w-full bg-slate-200" />
        <div className="bg-[#064a9b1A] py-3 md:py-5">
          <div className="main_container space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-3.5 w-12 bg-slate-300/80" />
              <div className="h-3 w-3 bg-slate-300/80" />
              <div className="h-3.5 w-16 bg-slate-300/80" />
            </div>
            <div className="h-6 md:h-7 w-56 bg-[#064a9b]/20" />
          </div>
        </div>
      </section>

      {/* Alternating Process Showcase Skeleton (Flat, No Shadows, Offset Accent Bars + Multi-Image Thumbs) */}
      <section className="py-12 md:py-20 bg-white animate-pulse">
        <div className="main_container">
          <div className="flex flex-col gap-16 md:gap-24">
            {[0, 1, 2].map((index) => {
              const isReversed = index % 2 === 1;
              const isTeal = index % 2 === 0;
              const accentBarBg = isTeal
                ? "bg-[#0F766E]/25"
                : "bg-[#064a9b]/25";
              const accentSoftBg = isTeal
                ? "bg-[#0F766E]/20"
                : "bg-[#064a9b]/20";

              return (
                <div
                  key={index}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  {/* Image Column Skeleton */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div
                      className={`relative ${
                        isReversed ? "pr-3 sm:pr-4" : "pl-3 sm:pl-4"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-5 bottom-5 w-3 sm:w-4 ${accentBarBg} ${
                          isReversed ? "right-0" : "left-0"
                        }`}
                      />
                      <div className="w-full aspect-[4/3] bg-slate-200" />
                    </div>

                    {/* Multi-Image Thumbnails Row */}
                    <div
                      className={`grid grid-cols-3 gap-2.5 mt-3 ${
                        isReversed ? "pr-3 sm:pr-4" : "pl-3 sm:pl-4"
                      }`}
                    >
                      {[0, 1, 2].map((thumb) => (
                        <div
                          key={thumb}
                          className="aspect-[16/10] bg-slate-100"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Text Column Skeleton */}
                  <div
                    className={`lg:col-span-7 flex flex-col items-start ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className={`h-3.5 w-36 ${accentSoftBg} mb-3`} />
                    <div className="h-8 md:h-10 w-3/4 bg-slate-200 mb-4" />

                    <div className="w-full space-y-2.5 mb-5">
                      <div className="h-4 w-full bg-slate-100" />
                      <div className="h-4 w-full bg-slate-100" />
                      <div className="h-4 w-4/5 bg-slate-100" />
                    </div>

                    <div className="h-4 w-64 bg-slate-200/80 mb-6" />

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <div className={`h-11 w-40 ${accentBarBg}`} />
                      <div className={`h-4 w-32 ${accentSoftBg}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProcessLoading;
