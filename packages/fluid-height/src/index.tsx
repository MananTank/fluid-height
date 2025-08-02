"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * FluidHeight is a component that smoothly transitions the height of its children when it changes its height.
 *
 * ```tsx
 * <FluidHeight>
 *   <YourContent />
 * </FluidHeight>
 * ```
 *
 *  By default the transition is "300ms ease".
 * But you can customize it by passing the `transitionDurationMs` and `transitionTimingFunction` props.
 *
 * ```tsx
 * <FluidHeight transitionDurationMs={500} transitionTimingFunction="ease-in-out">
 *   <YourContent />
 * </FluidHeight>
 * ```
 */
export function FluidHeight(props: {
  children: React.ReactNode;
  transitionDurationMs?: number;
  transitionTimingFunction?: string;
}) {
  const { height, elementRef } = useFluidHeight<HTMLDivElement>();
  const transitionDurationMs = props.transitionDurationMs || 300;
  const transitionTimingFunction = props.transitionTimingFunction || "ease";

  return (
    <div
      style={{
        boxSizing: "border-box",
        height: height ? `${height}px` : "auto",
        overflow: "hidden",
        transition: `height ${transitionDurationMs}ms ${transitionTimingFunction}`,
      }}
    >
      <div ref={elementRef}>{props.children}</div>
    </div>
  );
}

/**
 * Calculates the height of the element where the ref is attached to.
 * The returned height is updated when the element is resized.
 */
export function useFluidHeight<T extends HTMLElement>() {
  const elementRef = useRef<T>(null);
  const [height, setHeight] = useState<number | undefined>();

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element) {
      return;
    }

    const resizeObserver = new ResizeObserver(() => {
      setHeight(element.scrollHeight);
    });

    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return { elementRef, height };
}
