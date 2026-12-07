import TopGap from "../../../components/Shared/TopGap/TopGap";

const ProcessDetailsLoading = () => {
  return (
    <div className="bg-white min-h-screen pb-16">
      <TopGap />

      {/* Breadcrumb Skeleton */}
      <div className="border-b border-slate-200/80 py-4 md:py-5 animate-pulse">
        <div className="main_container">
          <div className="flex items-center gap-2">
            <div className="h-4 w-12 bg-slate-200" />
            <div className="h-3.5 w-3.5 bg-slate-200" />
            <div className="h-4 w-16 bg-slate-200" />
            <div className="h-3.5 w-3.5 bg-slate-200" />
            <div className="h-4 w-40 bg-[#0F766E]/20" />
          </div>
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="main_container py-8 md:py-12 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Gallery First, Then Title/Description, Then Process Overview */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div>
              <div className="relative pl-3 sm:pl-4">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 bottom-5 w-3 sm:w-4 bg-[#0F766E]/25"
                />
                <div className="w-full aspect-[16/10] bg-slate-200" />
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2.5 mt-3 pl-3 sm:pl-4">
                {[0, 1, 2, 3].map((thumb) => (
                  <div key={thumb} className="aspect-[4/3] bg-slate-100" />
                ))}
              </div>
            </div>

            {/* Header Block After Images */}
            <div className="max-w-4xl">
              <div className="h-3.5 w-24 bg-[#0F766E]/20 mb-3" />
              <div className="h-8 md:h-10 w-3/4 bg-slate-200" />
              <div className="mt-3 space-y-2.5">
                <div className="h-4 w-full bg-slate-100" />
                <div className="h-4 w-5/6 bg-slate-100" />
              </div>
            </div>

            {/* Flat Process Overview */}
            <div className="pt-2 border-t border-slate-200/80 space-y-4">
              <div className="h-7 w-44 bg-slate-200" />
              <div className="space-y-3 pt-1">
                <div className="h-4 w-full bg-slate-100" />
                <div className="h-4 w-full bg-slate-100" />
                <div className="h-4 w-11/12 bg-slate-100" />
                <div className="h-4 w-4/5 bg-slate-100" />
              </div>
            </div>

            <div className="h-4 w-40 bg-[#0F766E]/20" />
          </div>

          {/* Right Sidebar: Flat Bordered Sections */}
          <aside className="lg:col-span-4 flex flex-col gap-8">
            <div className="bg-[#F8FAFC] border border-slate-200/80 p-6 space-y-4">
              <div className="h-3.5 w-44 bg-[#0F766E]/20" />
              <div className="h-6 w-5/6 bg-slate-200" />
              <div className="h-3.5 w-28 bg-slate-200/70" />
              <div className="h-11 w-full bg-[#0F766E]/25 mt-2" />
            </div>

            <div className="border-t border-slate-200/80 pt-6">
              <div className="h-6 w-36 bg-slate-200 mb-4" />
              <div className="divide-y divide-slate-200/80">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="h-4 w-4/5 bg-slate-100" />
                    <div className="h-4 w-4 bg-slate-200 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ProcessDetailsLoading;
