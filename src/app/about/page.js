import Certificates from "../../components/Pages/About/Certificates/Certificates";
import Facilities from "../../components/Pages/About/Facilities/Facilities";
import OurPartner from "../../components/Pages/About/OurPartner/OurPartner";
import OurTeam from "../../components/Pages/About/OutTeam/OurTeam";
import WeDo from "../../components/Pages/About/WeDo/WeDo";
import WhoWeAre from "../../components/Pages/About/WhoWeAre/WhoWeAre";
import AboutBanner from "../../components/Pages/About/AboutBanner/AboutBanner";
import ClientTestimonial from "../../components/Pages/Home/Testimonial/Testimonial";
import FindProducts from "../../components/Shared/FindProducts/FindProducts";
import GetInTouch from "../../components/Shared/GetInTouch/GetInTouch";
import TopGap from "../../components/Shared/TopGap/TopGap";
import getAllTeamMember from "../../lib/getAllTeamMember";
import getCertificates from "../../lib/getCertificates";
import getPartners from "../../lib/getPartners";
import getBanners from "../../lib/getBanner";
import getReviews from "../../lib/getReviews";

export const metadata = {
  title: "Control Non-Woven Medical Equipment & Mask Machinery Manufacturer",
  description:
    "KYD is a leading manufacturer in automation, machinery, and innovative technology solutions. Discover our global expertise, advanced manufacturing, quality assurance, and industry leadership.",
};

export default async function Page() {
  const [banner, teamMembers, certificatesData, partnerData, reviewData] =
    await Promise.all([
      getBanners("about_us"),
      getAllTeamMember(),
      getCertificates(),
      getPartners(),
      getReviews(),
    ]);

  return (
    <div>
      <TopGap />
      <AboutBanner banner={banner?.data} />
      <WhoWeAre teamMember={teamMembers?.data?.[0]} />
      <WeDo />
      <Facilities />
      <OurPartner ourPartners={partnerData?.data} />
      <OurTeam ourTeamMembers={teamMembers?.data} />
      <Certificates certificatesData={certificatesData?.data} />
      <ClientTestimonial reviews={reviewData?.data?.data} />
      <FindProducts />
      <GetInTouch />
    </div>
  );
}
