import { notFound } from "next/navigation";
import TopGap from "../../../components/Shared/TopGap/TopGap";
import ProcessDetails from "../../../components/Pages/Process/ProcessDetails";
import HowWorks from "../../../components/Pages/Home/HowWorks/HowWorks";
import getSingleProductProcess from "../../../lib/getSingleProductProcess";
import getProductProcesses from "../../../lib/getProductProcesses";

export async function generateMetadata({ params }) {
  const slug = (await params).slug;
  if (!slug || slug === "undefined") {
    return { title: "Process Not Found | KYD" };
  }

  const processRes = await getSingleProductProcess(slug);
  const process = processRes?.data;

  if (!process) {
    return { title: "Process Not Found | KYD" };
  }

  return {
    title: process.metaTitle || `${process.title_en} | KYD Manufacturing Process`,
    description: process.metaDescription || process.description_en || undefined,
  };
}

export default async function Page({ params }) {
  const slug = (await params).slug;
  if (!slug || slug === "undefined") {
    notFound();
  }

  const [processRes, allProcessesRes] = await Promise.all([
    getSingleProductProcess(slug),
    getProductProcesses(),
  ]);

  if (!processRes?.data) {
    notFound();
  }

  return (
    <div>
      <TopGap />
      <ProcessDetails
        process={processRes.data}
        allProcesses={allProcessesRes?.data}
      />
      <HowWorks />
    </div>
  );
}
