import TopGap from "../../../components/Shared/TopGap/TopGap";

const PortfolioDetailsLoading = () => {
  return (
    <div className="bg-white min-h-screen">
      <TopGap />

      {/* Breadcrumb Header Skeleton */}
      <div className="bg-[#F8FAFC] border-b border-slate-200/80 py-5 md:py-7 animate-pulse">
        <div className="main_container px-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-12 bg-slate-200 rounded" />
            <div className="h-3.5 w-3.5 bg-slate-200 rounded" />
            <div className="h-4 w-16 bg-slate-200 rounded" />
            <div className="h-3.5 w-3.5 bg-slate-200 rounded" />
            <div className="h-4 w-36 bg-[#0F766E]/20 rounded" />
          </div>
          <div className="h-8 w-3/4 max-w-xl bg-slate-200 rounded-lg" />
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="main_container px-4 py-8 md:py-12 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12">
          {/* Left Col */}
          <div className="lg:col-span-8">
            <div className="w-full aspect-video bg-slate-200 rounded-2xl mb-8" />

            <div className="flex items-center gap-6 border-b border-slate-200/80 pb-4 mb-6">
              <div className="h-4 w-28 bg-slate-200 rounded" />
              <div className="h-4 w-24 bg-[#0F766E]/20 rounded" />
            </div>

            <div className="space-y-3 mb-8">
              <div className="h-6 w-40 bg-slate-200 rounded mb-4" />
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-11/12 bg-slate-100 rounded" />
              <div className="h-4 w-4/5 bg-slate-100 rounded" />
            </div>

            <div className="h-4 w-36 bg-[#0F766E]/20 rounded" />
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200/80 space-y-5">
              <div className="flex items-center justify-between">
                <div className="h-5 w-36 bg-slate-200 rounded" />
                <div className="h-1 w-10 bg-[#0F766E]/30 rounded-full" />
              </div>

              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-24 h-20 shrink-0 bg-slate-200 rounded-xl" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-4 w-full bg-slate-200 rounded" />
                    <div className="h-4 w-2/3 bg-slate-200 rounded" />
                    <div className="h-3 w-20 bg-[#0F766E]/20 rounded" />
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-slate-200/80">
                <div className="h-10 w-full bg-slate-200 rounded-xl" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PortfolioDetailsLoading;
