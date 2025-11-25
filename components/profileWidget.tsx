"use client";

import Image from "next/image";
import WidgetWrapper from "@/hoc/widgetWrapper";
import { profile } from "@/lib/constant";

type ProfileProps = {
  id?: string;
  useFixed?: boolean;
  initialX?: number;
  initialY?: number;
}

const ProfileWidget: React.FC<ProfileProps> = ({ id = 'profile-widget', useFixed = true, initialX, initialY }) => {
  const { fullName, role, summary, image, birth_place, birth_date, experienceYears, projectCount } = profile;

  return (
    <WidgetWrapper id={id} initialX={initialX ?? 24} initialY={initialY ?? 260} className="contact-widget-outer cw-handle widget-handle" aria-hidden useFixed={useFixed}>
      <div className="contact-widget-inner w-[640px] p-5 rounded-2xl">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-white/20">
              <Image src={image} alt={fullName} width={64} height={64} className="object-cover w-full h-full" />
            </div>
            <div>
              <div className="text-lg font-semibold text-white">{fullName}</div>
              <div className="text-sm text-gray-200">{role}</div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="profile-badge">{experienceYears}+ Tahun</div>
            <div className="profile-badge">{projectCount}+ Project</div>
          </div>
        </div>

        <p className="mt-3 text-sm text-gray-200 italic">{summary}</p>

        <div className="mt-4 flex items-center gap-6 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span>{birth_place}</span>
          </div>

          <div className="flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.2"/><path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span>{new Date(birth_date).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </WidgetWrapper>
  );
};

export default ProfileWidget;
