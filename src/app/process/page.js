import ProductProcesses from "../../components/Pages/Process/ProductProcess";
import TopGap from "../../components/Shared/TopGap/TopGap";
import ShareBanner from "../../components/Shared/ShareBanner/ShareBanner";
import HowWorks from "../../components/Pages/Home/HowWorks/HowWorks";
import getProductProcesses from "../../lib/getProductProcesses";
import getBanners from "../../lib/getBanner";

export const metadata = {
  title: "Streamline Your Workflow Top Process Management Solutions KYD",
  description:
    "High-speed mask machine manufacturing process for global buyers, featuring automatic medical mask machines, non-woven production lines, disposable hygiene product machines, trusted medical equipment manufacturer, and reliable face mask machine supplier worldwide.",
};

const Page = async () => {
  const [banner, processRes] = await Promise.all([
    getBanners("process"),
    getProductProcesses(),
  ]);

  return (
    <div>
      <TopGap />
      <ShareBanner
        bannerBg={banner?.data?.banner_image}
        title={banner?.data?.title_en}
        des={banner?.data?.description_en}
        link={"process"}
      />
      <ProductProcesses processes={processRes?.data} />
      <HowWorks />
    </div>
  );
};

export default Page;
