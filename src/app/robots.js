export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/private/",
          "/api/",
          "/profile/",
          "/success/",
          "/assets/home-img/gdkyd_video.mp4",
        ],
      },
    ],
    sitemap: "https://gdkyd.com/sitemap.xml",
    host: "https://gdkyd.com",
  };
}
