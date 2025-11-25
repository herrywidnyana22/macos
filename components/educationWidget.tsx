"use client";

import React from "react";
import { educations } from "@/lib/constant";
import WidgetWrapper from "@/hoc/widgetWrapper";
import Image from "next/image";

type EducationProps = {
  id?: string;
  useFixed?: boolean;
  initialX?: number;
  initialY?: number;
}

const EducationWidget = ({ id='education-widget', useFixed = true, initialX, initialY }: EducationProps) => {
  return (
    <WidgetWrapper id={id} initialX={initialX ?? 24} initialY={initialY ?? 420} className="contact-widget-outer" useFixed={useFixed}>
      <div className="edu-widget-inner">
        <div className="cw-handle widget-handle flex items-center gap-2" aria-hidden>
            <span className="cw-dot" />
            <div className="cw-title">Education</div>
        </div>

        <div className="relative mt-4">

          <div className="edu-horizontal-list flex items-start justify-between gap-4 mt-6">
            {educations.map((edu, idx) => (
              <div
                key={idx}
                className="
                    relative flex flex-col items-center text-center 
                    w-full sm:w-auto
                "
            >
              {/* Icon utama */}
              <div
                className="
                  relative flex items-center justify-center 
                  size-14
                  bg-white rounded-full border-2 border-orange-400 
                  shadow-md
                "
              >
                {typeof edu.icon === 'string' && (
                  <Image
                    src={edu.icon}
                    alt={edu.school}
                    width={36}
                    height={36}
                    className="object-contain size-8"
                  />
                )}
                {typeof edu.subIcon === 'string' && (
                  <Image
                    src={edu.subIcon}
                    alt="graduation"
                    width={16}
                    height={16}
                    className="absolute bottom-0 right-0 size-4 object-contain"
                  />
                )}
              </div>

              {/* Garis penghubung (Desktop only) */}
              {idx < educations.length - 1 && (
                <div className="absolute top-8 left-[calc(100%-2rem)] h-0.5 w-20 bg-linear-to-r from-white to-yellow-400" />
              )}

              {/* Info pendidikan */}
              <div className="w-44 my-2">
                <h3 className="font-bold text-sm text-primary uppercase leading-tight">
                  {edu.school}
                </h3>
                <p className="text-neutral-300 text-sm mt-1 leading-snug">
                  {edu.major}
                </p>
                <p className="text-neutral-400 text-xs smt-0.5">
                  {edu.year}
                </p>
              </div>
            </div>
            ))}
          </div>
        </div>
      </div>
    </WidgetWrapper>
  );
};

export default EducationWidget;
