import React from 'react';
import DaText from '@/components/ui/typography/DaText';
import { DaImage } from '@/components/ui/image/DaImage';
import DaButton from '@/components/ui/buttons/DaButton';
import { DaImageName } from '@/components/ui/image/daImage.registry';

interface WhatWeDoMobileProps {
  content: { watermark: string; description: string; imageName: DaImageName }[];
}

const WhatWeDoMobile: React.FC<WhatWeDoMobileProps> = ({ content }) => {
  return (
    <div className="md:hidden flex flex-col  py-20  max-md:!pb-5   w-full overflow-hidden">
        <div className="flex flex-col px-5">
            <DaText variant="headlineSm" className="mb-4">
                Everything your business needs to look established - and win online.
            </DaText>
             <DaText variant="bodyMd">
                From your first proper website to a full rebrand, we bring strategy, design and development together under one roof - so you don’t have to manage five different freelancers to get one result.
            </DaText>
        </div>
        
        {content.map((item, i) => (
            <div key={i} className="relative flex flex-col h-[480px] mb-20  items-center overflow-hidden">
                {/* Watermark */}
                <div className="absolute top-1/2 left-0 w-full flex justify-center -translate-y-1/2 pointer-events-none">
                    <DaText 
                        font="montserrat" 
                        align="center"
                        className="!text-[24vw] !font-bold !text-gray-100 whitespace-nowrap leading-none tracking-tighter min-w-max scale-110"
                    >
                        {item.watermark}
                    </DaText>
                </div>

                {/* Image Layer */}
                <div className="relative my-auto w-full max-w-[340px] mx-auto h-[180px] da-flex-center mx-auto z-10">
                    <div 
                        className="relative  overflow-hidden da-flex-center"
                        style={{
                            width: '100%',
                            height: '180px',
                            transform: 'rotate(120deg)', 
                        }}
                    >
                        <DaImage
                            name={item.imageName}
                            alt={item.watermark}
                            className="min-w-[340px] min-h-[180px] object-cover object-center" 
                            variant="hero"
                            style={{
                                transform: 'rotate(-120deg)', 
                            }}
                        />
                    </div>
                </div>

                {/* Description */}
                <div className="   px-5 w-full">
                    <div className="max-w-[320px]">
                        <DaText
                            variant="bodyMd" 
                            weight="thin" 
                            color="tertiary"
                        >
                            {item.description}
                        </DaText>
                    </div>
                </div>
            </div>
        ))}

        <div className="flex justify-center -translate-y-10">
          <DaButton href='/#contact' variant="circle-plus" className='w-full max-w-[227px]'>
              Talk about a project
          </DaButton>
        </div>
    </div>
  );
};

export default WhatWeDoMobile;
