'use client'

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState } from "react";
import ContactWidget from "@/components/contactWidget";
import ProfileWidget from "@/components/profileWidget";
import EducationWidget from "@/components/educationWidget";


export const Home = () => {
  const [contactX, setContactX] = useState<number>(0)
  const [profileY, setProfileY] = useState<number>(24)
  const [educationY, setEducationY] = useState<number>(24 + 240)

   useEffect(() => {
     const compute = () => {
       const w = typeof window !== 'undefined' ? window.innerWidth : 1200
       // reserve ~300px for widget width, place 24px from right
       setContactX(Math.max(24, w - 320 - 24))

       // measure navbar height and profile height to compute Y positions
       const nav = typeof window !== 'undefined' ? document.querySelector('nav') as HTMLElement : null
       const navHeight = nav?.getBoundingClientRect().height ?? 0
       const marginTop = 16

       const profileEl = typeof window !== 'undefined' ? document.getElementById('profile-widget') as HTMLElement : null
       const profileHeight = profileEl?.getBoundingClientRect().height ?? 240

       // profile starts right below nav
       setProfileY(Math.max(24, navHeight + marginTop))
       // education starts below profile (profileHeight + gap)
       setEducationY(Math.max(24, navHeight + marginTop + profileHeight + 24))
     }

     compute()
     window.addEventListener('resize', compute)
     return () => window.removeEventListener('resize', compute)
   }, [])

    // Profile top-left + Education directly below it. Contact on top-right.
    const profileX = 24
    const educationX = 24

    return (
      <section className="relative w-full">
        {/* Fixed positioned widgets */}
        <ProfileWidget useFixed={true} initialX={profileX} initialY={profileY} />
        <EducationWidget useFixed={true} initialX={educationX} initialY={educationY} />
        <ContactWidget useFixed={true} initialX={contactX} initialY={profileY} />
      </section>
    );
}