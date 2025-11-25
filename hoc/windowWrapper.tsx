'use client';

import gsap from "gsap";
import userWindowStore from "@/store/window";

import { ComponentType, useLayoutEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";

export const WindowWrapper = <P extends object>(
  Component: ComponentType<P>,
  windowKey: WindowKey
) => {

  const Wrapper = (props: P) => {

    const { focusWindow, windows } = userWindowStore();
    const { isOpen, zIndex } = windows[windowKey];

    const ref = useRef<HTMLElement | null>(null);

    useGSAP(() => {
        const el = ref.current

        if(!el || !isOpen) return

        el.style.display = 'block'

        gsap.fromTo(
            el, 
            {scale: 0.8, opacity: 0, y: 40},
            {scale: 1, opacity: 1, y:0, duration: 0.2, ease: 'power3.out'}
        )
    }, [isOpen])

    useGSAP(() => {
      const el = ref.current

      if(!el) return

      // Dynamically import and register the Draggable plugin at runtime
      // to avoid SSR/runtime errors (DOMMatrix) and to ensure the plugin
      // is available only in the browser.
      let instance: any = null
      let isMounted

      (async () => {
        try {
          const mod = await import('gsap/Draggable')
          const DraggablePlugin = (mod as any).Draggable || (mod as any).default
          if (DraggablePlugin) gsap.registerPlugin(DraggablePlugin)

          const arr = (DraggablePlugin as any).create(
            el,
            { onPress: () => focusWindow(windowKey) }
          )

                if (isMounted) instance = arr?.[0]
        } catch (err) {
          // If plugin fails to load, degrade gracefully (non-draggable)
          // and keep the focus behavior via onMouseDown below.
          // eslint-disable-next-line no-console
          console.warn('Failed to load Draggable plugin', err)
        }
      })()

      return () => {
            isMounted = false
        instance?.kill?.()
      }
    }, [])

    // Keep track of open state transitions so we bring newly-opened windows
    // to the front exactly once when they open.
    const prevOpenRef = useRef<boolean>(isOpen)
    useLayoutEffect(() => {
      const el = ref.current

      if(!el) return

      el.style.display = isOpen ? 'block' : 'none'

      if (isOpen && !prevOpenRef.current) {
        // Window transitioned from closed -> open, focus it to set top z-index
        focusWindow(windowKey)
      }

      prevOpenRef.current = isOpen
    }, [isOpen])

    return (
      <section
        id={String(windowKey)}
        ref={ref}
        style={{ zIndex }}
        className="absolute"
        onMouseDown={() => focusWindow(windowKey)}
      >
        <Component {...props} />
      </section>
    );
  };

  Wrapper.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;

  return Wrapper;
};
