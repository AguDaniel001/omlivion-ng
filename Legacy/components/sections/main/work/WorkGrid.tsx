import { DaImage } from "@/components/ui/image/DaImage";
import type { DaImageName } from "@/components/ui/image/daImage.registry";
import DaButton from "@/components/ui/buttons/DaButton";
import DaText from "@/components/ui/typography/DaText";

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
        <article key={project.id} className="w-full min-w-0">
          <div className="group relative aspect-video overflow-hidden bg-bg-grey">
            <DaImage
              name={project.imageName}
              alt={project.imageAlt}
              fill
              priority={index === 0}
              variant="card"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <DaText
            variant="subTitle"
            tag="h3"
            className="mt-4 md:mt-5"
          >
            {project.title}
          </DaText>
          <div className="mt-2 flex flex-row flex-nowrap items-center gap-3 md:mt-3 md:gap-5">
            {project.liveUrl ? (
              <DaButton
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="underline"
                className="shrink-0 text-sm md:text-base"
              >
                Visit site
              </DaButton>
            ) : null}
            <DaButton
              href={`/work/${project.id}`}
              variant="underline"
              className="shrink-0 text-sm md:text-base"
            >
              Case study
            </DaButton>
          </div>
        </article>
      ))}
    </div>
  );
}
