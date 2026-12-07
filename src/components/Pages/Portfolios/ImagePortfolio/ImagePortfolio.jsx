import getPortfolioImage from "../../../../lib/getPortfolioImage";
import DescriptionText from "./DescriptionText";
import PortfolioGrid from "./PortfolioCard";

const ImagePortfolio = async () => {
  const portfolioImages = await getPortfolioImage();

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="main_container">
        <DescriptionText />
        <PortfolioGrid items={portfolioImages?.data} />
      </div>
    </section>
  );
};

export default ImagePortfolio;
