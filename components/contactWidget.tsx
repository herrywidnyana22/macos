"use client";

import Image from "next/image";
import Link from "next/link";
import WidgetWrapper from "@/hoc/widgetWrapper";
import { socials } from "@/lib/constant";

type ContactProps = {
  useFixed?: boolean;
  initialX?: number;
  initialY?: number;
};

const ContactWidget= ({ useFixed = true, initialX, initialY }: ContactProps) => {
  return (
    <WidgetWrapper initialX={initialX ?? 24} initialY={initialY ?? 120} className="contact-widget-outer" useFixed={useFixed}>
      <div className="contact-widget-inner">
        <div className="cw-handle widget-handle" aria-hidden>
          <div className="cw-dot" />
          <div className="cw-title">Contact</div>
        </div>

        <div className="cw-content">
          <p className="cw-cta">Let's connect</p>
          <div className="cw-list">
            {socials.map((s) => (
              <Link key={s.id} href={s.link} target="_blank" rel="noreferrer" className="cw-item">
                <div className="cw-icon" style={{ backgroundColor: s.bg }}>
                  <Image src={s.icon} alt={s.text} width={20} height={20} />
                </div>
                <span className="cw-text">{s.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </WidgetWrapper>
  );
};

export default ContactWidget;
