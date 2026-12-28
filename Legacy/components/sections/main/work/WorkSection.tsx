import DaText from "@/components/ui/typography/DaText";
import DaSectionContainer from "../../../layout/DaSectionContainer";
import { Stack } from "@/components/layout";
import WorkGrid, { WORK_PROJECTS } from "@/components/sections/main/work/WorkGrid";

export default function WorkSection() {
  return (
    <DaSectionContainer
      dataTheme="light"
      className="w-full flex-col items-center bg-white"
    >
      <div className="da-container w-full">
        <Stack gap="sm" className="mb-space-6">
          <DaText variant="overline">Selected work</DaText>
          <DaText variant="headlineSm" tag="h2">
            Featured Work
          </DaText>
        </Stack>
        <WorkGrid projects={WORK_PROJECTS} />
      </div>
    </DaSectionContainer>
  );
}
