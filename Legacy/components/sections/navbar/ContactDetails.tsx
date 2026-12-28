"use client";

import React from "react";
import DaLink from "@/components/ui/links/DaLink";
import Socials from "@/components/composite/Socials";
import DaText from "@/components/ui/typography/DaText";
import { LINK_REGISTRY } from "@/content/registry/links";

type Props = {
  textColor?: string;
};

const ContactDetails = React.forwardRef<HTMLDivElement, Props>(function ContactDetails(
  { textColor = "text-dark" },
  ref
) {
  return (
    <div
      ref={ref}
      className="flex justify-end items-end max-md:items-start flex-col gap-4 relative z-10 pointer-events-auto mt-auto md:mt-0"
    >
      <div className="flex flex-col gap-2">
        <DaLink registryKey="emails.hello" className="transition-colors duration-500 " />
        <DaLink registryKey="phones.nigeria" className="transition-colors duration-500 " />
        <DaText
          variant="bodySm"
          className={` !text-text-muted/80 !font-normal transition-colors duration-500 max-w-[230px] py-5 max-md:hidden `}
        >
          {LINK_REGISTRY.offices.nigeria.address}
        </DaText>
        <Socials className="max-md:hidden opacity-60 " iconClassName={textColor} size="lg" />
      </div>
    </div>
  );
});

export default ContactDetails;
