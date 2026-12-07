import TopGap from "../../components/Shared/TopGap/TopGap";

const PortfolioLoading = () => {
  return (
    <div className="bg-white min-h-screen">
      <TopGap />

      {/* ShareBanner Skeleton */}
      <section className="animate-pulse">
        <div className="h-[20vh] md:h-[40vh] w-full bg-slate-200" />
        <div className="bg-[#064a9b1A] py-3 md:py-5">
          <div className="main_container space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-3.5 w-12 bg-slate-300/80 rounded" />
              <div className="h-3 w-3 bg-slate-300/80 rounded" />
              <div className="h-3.5 w-16 bg-slate-300/80 rounded" />
            </div>
            <div className="h-6 md:h-7 w-48 bg-[#064a9b]/20 rounded" />
          </div>
        </div>
      </section>

      {/* Project Showcase Section Skeleton */}
      <div className="main_container py-12 md:py-16 animate-pulse">
        <div className="mb-10 md:mb-12 max-w-4xl space-y-3">
          <div className="h-6 w-36 bg-[#0F766E]/15 rounded-full" />
          <div className="h-9 w-3/4 max-w-md bg-slate-200 rounded-lg" />
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full bg-slate-100 rounded" />
            <div className="h-4 w-full bg-slate-100 rounded" />
            <div className="h-4 w-3/4 bg-slate-100 rounded" />
          </div>
        </div>

        {/* 3-Column Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="flex flex-col h-full border border-slate-200/80 rounded-2xl overflow-hidden bg-white"
            >
              <div
                className={`h-1 w-full ${
                  i % 2 === 1 ? "bg-[#0F766E]/30" : "bg-[#064a9b]/30"
                }`}
              />
              <div className="relative h-[250px] sm:h-[270px] w-full bg-slate-200">
                <div className="absolute top-3.5 left-3.5 h-6 w-24 bg-white/80 rounded-full" />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-4 w-4 bg-[#0F766E]/20 rounded" />
                  <div className="h-3 w-20 bg-[#0F766E]/15 rounded" />
                </div>

                <div className="space-y-2 mb-4">
                  <div className="h-5 w-full bg-slate-200 rounded" />
                  <div className="h-5 w-2/3 bg-slate-200 rounded" />
                </div>

                <div className="space-y-2 mb-6">
                  <div className="h-3.5 w-full bg-slate-100 rounded" />
                  <div className="h-3.5 w-4/5 bg-slate-100 rounded" />
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="h-3.5 w-28 bg-[#0F766E]/20 rounded" />
                  <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Portfolio Band Skeleton */}
      <div className="bg-[#F4F7FA] py-12 md:py-16 animate-pulse">
        <div className="main_container">
          <div className="mb-8 space-y-3">
            <div className="h-6 w-40 bg-[#0F766E]/15 rounded-full" />
            <div className="h-8 w-52 bg-slate-200 rounded-lg" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((v) => (
              <div
                key={v}
                className="bg-white rounded-2xl border border-slate-200/80 p-2.5"
              >
                <div className="aspect-video w-full bg-slate-200 rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioLoading;
