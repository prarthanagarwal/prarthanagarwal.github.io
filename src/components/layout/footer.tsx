"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Footer() {
  // null until mounted: the static export is built at build time, so the clock must only render client-side
  const [now, setNow] = useState<Date | null>(null);
  const [colonVisible, setColonVisible] = useState(true);

  useEffect(() => {
    // India has no DST, so a fixed +5:30 offset read via getUTC* gives Surat time for any visitor
    const surat = () => new Date(Date.now() + 5.5 * 3600 * 1000);
    setNow(surat());

    const timeInterval = setInterval(() => setNow(surat()), 60000);
    const colonInterval = setInterval(() => {
      setColonVisible((prev) => !prev);
    }, 1000);

    return () => {
      clearInterval(timeInterval);
      clearInterval(colonInterval);
    };
  }, []);

  const hours = now?.getUTCHours() ?? 0;
  const minutes = now?.getUTCMinutes() ?? 0;
  const displayHour = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
  const separator = colonVisible ? ":" : " ";
  const period = hours >= 12 ? "PM" : "AM";
  const time = `Surat, India ${displayHour}${separator}${minutes.toString().padStart(2, "0")} ${period}`;

  function getTimeIcon() {
    if (hours >= 6 && hours < 12) {
      return "/icons_extra/morning-icon.svg";
    } else if (hours >= 12 && hours < 18) {
      return "/icons_extra/afternoon-icon.svg";
    } else {
      return "/icons_extra/night-icon.svg";
    }
  }

  const timeOfDay =
    hours >= 12 && hours < 18
      ? "Afternoon"
      : hours >= 6 && hours < 12
        ? "Morning"
        : "Night";

  return (
    <footer className="pt-4 pb-2">
      <hr className="h-px border-0 bg-title" />
      <div className="flex items-center justify-between pt-3">
        <span className="text-xs text-body">
          &copy; {new Date().getFullYear()} Prarthan Agarwal
        </span>
        <div
          className="flex items-center gap-2"
          style={{ opacity: now ? 1 : 0 }}
        >
          <div style={{ opacity: 1, transform: "none" }}>
            {now && <Image
              alt={`${timeOfDay} Icon`}
              width={12}
              height={13}
              src={getTimeIcon()}
              loading="lazy"
              decoding="async"
            />}
          </div>
          <span
            className="text-xs text-body transition duration-150"
            style={{ opacity: 1 }}
          >
            {now && time}
          </span>
        </div>
      </div>
    </footer>
  );
}
