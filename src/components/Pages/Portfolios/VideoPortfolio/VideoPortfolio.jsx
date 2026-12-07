const VideoPortfolio = ({ videos = [] }) => {
  const list = Array.isArray(videos) ? videos : [];

  if (list.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 bg-[#F4F7FA]">
      <div className="main_container">
        {/* Section Header */}
        <div className="mb-8 md:mb-10">
          <span className="inline-block px-3.5 py-1 bg-[#0F766E]/10 text-[#0F766E] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Machinery in Motion
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0F2854]">
            Video Portfolio
          </h2>
          <div className="h-1 w-16 bg-[#0F766E] rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {list.map((video, i) => (
            <div
              key={video?._id || video?.link || i}
              className="bg-white rounded-2xl border border-slate-200/80 p-2.5 shadow-sm hover:border-[#0F766E]/40 transition-colors"
            >
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-100">
                {video?.link ? (
                  <iframe
                    className="w-full h-full"
                    src={video.link}
                    title={video?.title_en || video?.name_en || `KYD Video ${i + 1}`}
                    frameBorder="0"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-100">
                    <div className="w-10 h-10 border-4 border-[#0F766E]/20 border-t-[#0F766E] rounded-full animate-spin" />
                  </div>
                )}
              </div>
              {(video?.title_en || video?.name_en) && (
                <h3 className="text-sm font-bold text-[#0F2854] px-2 pt-3 pb-1 line-clamp-1">
                  {video.title_en || video.name_en}
                </h3>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoPortfolio;
