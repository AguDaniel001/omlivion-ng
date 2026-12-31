import type { DaImageName } from "@/components/ui/image/daImage.registry";
import PortfolioWorkCard from "@/components/composite/PortfolioWorkCard";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  imageName: DaImageName;
  imageAlt: string;
  liveUrl: string;
}


export const WORK_PROJECTS: ProjectItem[] = [
  {
    id: "aivc-global",
    title: "AIVC Global",
    subtitle: "Agro-food & Export Website",
    imageName: "portfolio-aivc-global-desktop",
    imageAlt: "AIVC Global website displayed on desktop",
    liveUrl: "https://aivc-global.vercel.app/",
  },
  {
    id: "plot-pilot",
    title: "Plot Pilot Properties",
    subtitle: "Real Estate Website",
    imageName: "portfolio-plot-pilot-desktop",
    imageAlt: "Plot Pilot Properties website displayed on desktop",
    liveUrl: "https://enuguplotpilot.vercel.app/",
  },
  {
    id: "richsmile-surprises",
    title: "Rich-Smile Surprises",
    subtitle: "Gift Shop Website",
    imageName: "portfolio-richsmile-surprises-desktop",
    imageAlt: "Rich-Smile Surprises website displayed on desktop",
    liveUrl: "https://www.richsmilesurprises.com.ng/",
  },
  {
    id: "wavetradeacademy",
    title: "Wave Trade Academy",
    subtitle: "Corporate Website",
    imageName: "portfolio-wavetradeacademy-desktop",
    imageAlt: "Wave Trade Academy website displayed on desktop",
    liveUrl: "https://wavetradeacademy.com",
  },
  {
    id: "bitana",
    title: "Bitana",
    subtitle: "Corporate Website",
    imageName: "portfolio-bitana-desktop",
    imageAlt: "Bitana website displayed on desktop",
    liveUrl: "https://bitana.app",
  },
  {
    id: "vorelpay",
    title: "VorelPay",
    subtitle: "Corporate Website",
    imageName: "portfolio-vorelpay-desktop",
    imageAlt: "VorelPay website displayed on desktop",
    liveUrl: "https://vorelpay.com",
  },
  {
    id: "luminess",
    title: "Luminess",
    subtitle: "Corporate Website",
    imageName: "portfolio-luminess-desktop",
    imageAlt: "Luminess website displayed on desktop",
    // Live URL to be added
    liveUrl: "",
  },
];

interface WorkGridProps {
  projects?: ProjectItem[];
  className?: string;
}

export default function WorkGrid({
  projects = WORK_PROJECTS,
  className = "",
}: WorkGridProps) {
  return (
    <div
      data-theme="light"
      className={`da-container grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-10 ${className}`}
    >
      {projects.map((project, index) => (
        <PortfolioWorkCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}
