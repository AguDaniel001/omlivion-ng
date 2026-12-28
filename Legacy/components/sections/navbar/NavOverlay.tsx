"use client";

import { useRef, useState, useMemo, useLayoutEffect } from "react";
import NavLogo from "./NavLogo";
import gsap from "gsap";
import DaText from "@/components/ui/typography/DaText";
import { useNavOverlayAnimation } from "@/hooks/useNavOverlayAnimation";
import NavLink from "./NavLink";
import ContactDetails from "./ContactDetails";

import DaButton from "@/components/ui/buttons/DaButton";

import { useAnimationSettings } from "@/hooks/useAnimationSettings";
import { AnimationCategory } from "@/lib/gsap/config";

const navItems = [
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

interface NavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  isLightSection?: boolean;
}



export default function NavOverlay({ isOpen, onClose, isLightSection }: NavOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMenuHovered, setIsMenuHovered] = useState(false);
  const { isEnabled } = useAnimationSettings();

  // Overlay turns white on a dark section (isLightSection = false)
  const isWhiteOverlay = !isLightSection;
  const textColor = isWhiteOverlay ? "text-dark" : "text-white";
  const circleBg = isWhiteOverlay ? "bg-white" : "bg-dark";

  const animationRefs = useMemo(() => ({
    overlay: overlayRef,
    circle: circleRef,
    links: linksRef,
    contact: contactRef,
    menu: menuRef,
  }), []);

  useNavOverlayAnimation(animationRefs, isOpen);

  // Animate theme changes with GSAP
  useLayoutEffect(() => {
    if (!isOpen) return;

    const isNavEnabled = isEnabled(AnimationCategory.NAV_OVERLAY);
    const duration = isNavEnabled ? 0.5 : 0;

    const ctx = gsap.context(() => {
      gsap.to(overlayRef.current, {
        color: isWhiteOverlay ? "var(--color-dark)" : "var(--color-white)",
        duration: duration,
        ease: "power2.inOut"
      });
      gsap.to(circleRef.current, {
        backgroundColor: isWhiteOverlay ? "#ffffff" : "#1f1e1d",
        duration: duration,
        ease: "power2.inOut"
      });
    }, overlayRef);

    return () => ctx.revert();
  }, [isWhiteOverlay, isOpen, isEnabled]);

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 z-[100] invisible da-flex-center pointer-events-none"
    >
      {/* Standalone NavLogo inside Overlay */}
      <div className="fixed top-0 left-0 w-full z-[120] bg-transparent pointer-events-none">
        <div className=" flex items-center justify-start 
        px-5 pt-5 xl:px-8 2xl:px-16 2xl:pt-12
        max-lg:max-w-[1200px] mx-auto pointer-events-auto  ">
          <NavLogo onClick={onClose} isDarkElements={isWhiteOverlay} forceIcon={true} />
        </div>
      </div>

      {/* Background Circle */}
      <div
        ref={circleRef}
        className={`fixed top-10 right-12 w-4 h-4 rounded-full origin-center pointer-events-none scale-0 ${circleBg}`}
      />


      <div className="flex w-full max-w-[1450px] px-12 md:px-24 justify-between max-md:flex-col max-h-screen overflow-y-auto py-20 gap-20 md:mt-20 2xl:mt-0 pointer-events-none  ">

        <div className="flex gap-10 max-md:gap-0 pointer-events-none" >
          <div ref={menuRef} className="relative z-10 hidden md:block pt-11 ">
            <div className=" -rotate-90 origin-center whitespace-nowrap">
              <DaText 
                variant="overline"
                size="base"
                color="inherit"
                tracking="widest"
                weight="extrabold"
                className={`transition-colors duration-500 ${textColor}`}
              >
                  Menu
              </DaText>
            </div>
          </div>
          {/* Nav Links Container */}
          <div
            ref={linksRef}
            onMouseEnter={() => setIsMenuHovered(true)}
            onMouseLeave={() => {
              setIsMenuHovered(false);
              setHoveredIndex(null);
            }}
            className="relative z-10 flex flex-col pointer-events-auto"
          >
            {navItems.map((item, index) => {
              const isContact = item.name === "Contact";
              if (isContact) {
                return (
                  <div key={item.name} className="relative">
                    <div className="hidden md:block">
                      <NavLink
                        name={item.name}
                        href={item.href}
                        onClick={onClose}
                        isHovered={hoveredIndex === index}
                        isDimmed={isMenuHovered && hoveredIndex !== index}
                        onMouseEnter={() => setHoveredIndex(index)}
                        isDark={isWhiteOverlay}
                      />
                    </div>

                    <div className="md:hidden mt-7">
                      <DaButton
                        href="/contact"
                        variant="underline"
                        onClick={onClose}
                        className={`my-auto z-[110] transition-all duration-100 ease-in-out ${textColor}`}
                      >
                        let&apos;s talk
                      </DaButton>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.name}
                  name={item.name}
                  href={item.href}
                  onClick={onClose}
                  isHovered={hoveredIndex === index}
                  isDimmed={isMenuHovered && hoveredIndex !== index}
                  onMouseEnter={() => setHoveredIndex(index)}
                  isDark={isWhiteOverlay}
                />
              );
            })}
          </div>
         </div>
        
        {/* Contact Details Container */}
        <ContactDetails ref={contactRef} textColor={textColor} />
      </div>


    </div>
  );
}
