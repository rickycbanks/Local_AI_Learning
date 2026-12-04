"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { glossaryTermBySlug } from "@/lib/glossary";

interface GlossaryTooltipProps {
  slug: string;
  children: ReactNode;
}

interface TooltipPosition {
  top: number;
  left: number;
  placement: "top" | "bottom";
}

const TOOLTIP_WIDTH = 320;
const VIEWPORT_PADDING = 12;
const VERTICAL_OFFSET = 10;

export default function GlossaryTooltip({
  slug,
  children,
}: GlossaryTooltipProps) {
  const entry = glossaryTermBySlug[slug];
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<TooltipPosition | null>(null);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const tooltipId = useId();

  const clearCloseTimeout = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) {
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const effectiveWidth = Math.min(
      TOOLTIP_WIDTH,
      viewportWidth - VIEWPORT_PADDING * 2,
    );

    const centeredLeft = rect.left + rect.width / 2 - effectiveWidth / 2;
    const clampedLeft = Math.max(
      VIEWPORT_PADDING,
      Math.min(centeredLeft, viewportWidth - effectiveWidth - VIEWPORT_PADDING),
    );

    const placement: "top" | "bottom" = rect.top < 220 ? "bottom" : "top";
    const top =
      placement === "top"
        ? rect.top - VERTICAL_OFFSET
        : rect.bottom + VERTICAL_OFFSET;

    setPosition({ top, left: clampedLeft, placement });
  }, []);

  const openTooltip = useCallback(() => {
    clearCloseTimeout();
    updatePosition();
    setOpen(true);
  }, [clearCloseTimeout, updatePosition]);

  const scheduleClose = useCallback(() => {
    clearCloseTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 120);
  }, [clearCloseTimeout]);

  useEffect(() => {
    return () => {
      clearCloseTimeout();
    };
  }, [clearCloseTimeout]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleReposition = () => updatePosition();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (
        target &&
        !triggerRef.current?.contains(target) &&
        !popupRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("scroll", handleReposition, true);
    window.addEventListener("resize", handleReposition);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("scroll", handleReposition, true);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, updatePosition]);

  if (!entry) {
    return <>{children}</>;
  }

  return (
    <>
      <span
        ref={triggerRef}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onMouseEnter={openTooltip}
        onMouseLeave={scheduleClose}
        onFocus={openTooltip}
        onBlur={(event) => {
          const nextTarget = event.relatedTarget as Node | null;
          if (nextTarget && popupRef.current?.contains(nextTarget)) {
            return;
          }
          scheduleClose();
        }}
        onClick={(event) => {
          event.stopPropagation();
          if (open) {
            setOpen(false);
          } else {
            openTooltip();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (open) {
              setOpen(false);
            } else {
              openTooltip();
            }
          }
        }}
        className="cursor-help underline decoration-dotted decoration-blue-500/75 underline-offset-4 transition-colors hover:text-blue-600 hover:decoration-blue-600 focus:outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:decoration-blue-400/75 dark:hover:text-blue-400 dark:hover:decoration-blue-400"
      >
        {children}
      </span>

      {open && position && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={popupRef}
              id={tooltipId}
              role="tooltip"
              onMouseEnter={clearCloseTimeout}
              onMouseLeave={scheduleClose}
              style={{
                position: "fixed",
                top: position.top,
                left: position.left,
                width: TOOLTIP_WIDTH,
                maxWidth: "calc(100vw - 24px)",
                transform:
                  position.placement === "top"
                    ? "translateY(-100%)"
                    : "translateY(0)",
              }}
              className="z-50 rounded-2xl border border-zinc-200 bg-white/95 p-4 text-left text-sm shadow-xl backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/95"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-zinc-950 dark:text-zinc-50">
                  {entry.term}
                </p>
                <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                  {entry.category}
                </span>
              </div>
              <p className="mt-2 leading-relaxed text-zinc-700 dark:text-zinc-300">
                {entry.definition}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                  Why it matters:
                </span>{" "}
                {entry.whyItMatters}
              </p>
              <div className="mt-3 border-t border-zinc-100 pt-2.5 dark:border-zinc-800">
                <Link
                  href={`/glossary#${entry.slug}`}
                  onClick={() => setOpen(false)}
                  onBlur={() => scheduleClose()}
                  className="inline-flex items-center text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  View in glossary →
                </Link>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
