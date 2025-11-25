"use client";

import { INITIAL_Z_INDEX } from "@/lib/constant";
import React, { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  initialX?: number;
  initialY?: number;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  useFixed?: boolean;
};

let globalTopZ = INITIAL_Z_INDEX

const WidgetWrapper: React.FC<Props> = ({ children, initialX = 24, initialY = 120, className = "", style, id, useFixed = true }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });
  const [pos, setPos] = useState({ x: initialX, y: initialY });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      setPos({ x: e.clientX - offset.current.x, y: e.clientY - offset.current.y });
    };

    const onPointerUp = () => {
      dragging.current = false;
      document.body.style.userSelect = "auto";
      // keep the widget z-index as last-top so it stays on top
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const startDrag = (e: React.PointerEvent) => {
    // Only start if the event originated from a handle
    const target = e.target as Element | null;
    if (!target) return;
    if (!target.closest(".widget-handle")) return;

    dragging.current = true;
    document.body.style.userSelect = "none";

    // If widget currently participates in document flow (not fixed),
    // switch it to fixed so it can be dragged freely. Compute its
    // bounding rect so the visual position doesn't jump.
    if (ref.current && !useFixed) {
      const rect = ref.current.getBoundingClientRect();
      ref.current.style.position = 'fixed';
      // preserve current screen position
      ref.current.style.left = `${rect.left}px`;
      ref.current.style.top = `${rect.top}px`;
      setPos({ x: rect.left, y: rect.top });
    }

    // bring this widget to the top-most layer and keep it there
    if (ref.current) {
      const newZ = ++globalTopZ;
      ref.current.style.zIndex = String(newZ);
    }

    offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };

  return (
    <div
      id={id}
      ref={ref}
      onPointerDown={startDrag}
      style={useFixed ? { position: "fixed", left: pos.x, top: pos.y, zIndex: globalTopZ, ...style } : { zIndex: globalTopZ, ...style }}
      className={className}
    >
      {children}
    </div>
  );
};

export default WidgetWrapper;
