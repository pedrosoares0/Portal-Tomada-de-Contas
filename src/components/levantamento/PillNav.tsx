"use client";

import React from "react";

export interface PillNavItem<T extends string = string> {
  value: T;
  label: string;
  title?: string;
}

export interface PillNavProps<T extends string = string> {
  items: PillNavItem<T>[];
  activeValue: T;
  onSelect: (value: T) => void;
  itemStyle?: "pill" | "plain";
  hoverEffect?: "fill" | "none";
  indicator?: "dot" | "none";
  ariaLabel?: string;
  className?: string;
}

/**
 * Clean Zentra Top Pill Navigation (Reference 3):
 * Active tab = crisp obsidian charcoal pill; inactive = quiet borderless pill.
 */
export function PillNav<T extends string = string>({
  items,
  activeValue,
  onSelect,
  ariaLabel = "Navegação do levantamento",
  className,
}: PillNavProps<T>) {
  return (
    <nav
      aria-label={ariaLabel}
      className={["inline-flex items-center", className].filter(Boolean).join(" ")}
    >
      <ul role="menubar" className="m-0 flex list-none items-center gap-1 p-0">
        {items.map((item) => {
          const isActive = item.value === activeValue;
          return (
            <li key={item.value} role="none">
              <button
                type="button"
                role="menuitem"
                aria-current={isActive ? "page" : undefined}
                title={item.title ?? item.label}
                onClick={() => onSelect(item.value)}
                className={`apple-press inline-flex h-[31px] cursor-pointer items-center justify-center rounded-full px-3.5 text-[12px] tracking-[-0.01em] whitespace-nowrap select-none outline-none border-0 ${
                  isActive
                    ? "bg-[#18181B] text-white font-semibold shadow-xs"
                    : "bg-transparent text-[#525866] font-medium hover:bg-[#F3F4F7] hover:text-[#111215]"
                }`}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default PillNav;
