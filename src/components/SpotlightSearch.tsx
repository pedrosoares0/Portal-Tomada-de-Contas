"use client";

import React, { useEffect, useRef, useState } from "react";
import { useApp } from "@/context/AppContext";
import { Search, X } from "lucide-react";

export default function SpotlightSearch() {
  const { searchQuery, setSearchQuery } = useApp();
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!inputRef.current || inputRef.current.offsetParent === null) return;
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        document.activeElement?.getAttribute("contenteditable") !== "true"
      ) {
        e.preventDefault();
        inputRef.current.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative flex-1 w-full max-w-[360px] min-w-[160px]">
      <input
        ref={inputRef}
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Filtrar convênio, entidade, município..."
        className={`w-full h-[32px] pl-8 pr-8 rounded-[9px] text-[12px] font-medium text-[#111215] outline-none transition-all duration-150 placeholder-[#8E95A3] ${
          isFocused
            ? "bg-white border border-[#18181B]/35 ring-2 ring-[#18181B]/8"
            : "bg-[#F6F7F9] border border-[#E4E6EC] hover:bg-white hover:border-[#D1D5DE]"
        }`}
      />
      <Search
        className={`pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 transition-colors ${
          isFocused ? "text-[#111215]" : "text-[#8E95A3]"
        }`}
      />

      {searchQuery ? (
        <button
          type="button"
          onClick={() => setSearchQuery("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#7C828F] hover:bg-black/10 hover:text-[#111215] cursor-pointer border-0 bg-transparent"
          aria-label="Limpar busca"
        >
          <X className="w-3 h-3" />
        </button>
      ) : (
        <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center justify-center rounded-[5px] border border-[#E4E6EC] bg-white px-1.5 py-0.2 font-geist-mono text-[9.5px] font-medium text-[#8E95A3]">
          /
        </kbd>
      )}
    </div>
  );
}
