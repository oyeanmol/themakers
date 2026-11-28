"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FolderGit2, LayoutGrid, ArrowRight } from "lucide-react";

interface WorkDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const WorkDropdown: React.FC<WorkDropdownProps> = ({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const menuItems = [
    {
      title: "Case Studies",
      href: "/works",
      description: "Deep-dives into architecture & design results",
      icon: FolderGit2,
    },
    {
      title: "Showcase",
      href: "/showcase",
      description: "Visual gallery of websites, UI & apps",
      icon: LayoutGrid,
    },
  ];

  // Close on Escape key and handle Arrow key navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const activeIdx = itemRefs.current.findIndex(
          (el) => el === document.activeElement
        );
        const nextIdx =
          activeIdx < itemRefs.current.length - 1 ? activeIdx + 1 : 0;
        itemRefs.current[nextIdx]?.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const activeIdx = itemRefs.current.findIndex(
          (el) => el === document.activeElement
        );
        const prevIdx =
          activeIdx > 0 ? activeIdx - 1 : itemRefs.current.length - 1;
        itemRefs.current[prevIdx]?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <motion.div
      ref={menuRef}
      id="work-navbar-dropdown"
      role="menu"
      aria-label="Work Navigation Menu"
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute top-full left-0 mt-2.5 w-64 bg-[#0B0B0E]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-2 shadow-2xl shadow-black/80 z-50 overflow-hidden"
    >
      <div className="flex flex-col gap-1.5" role="none">
        {menuItems.map((item, index) => {
          const ItemIcon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              role="menuitem"
              tabIndex={0}
              onClick={onClose}
              className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-[#16161A] hover:bg-[#202026] active:bg-[#26262E] border border-white/5 hover:border-white/15 transition-all duration-150 group outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 group-hover:border-[#38BDF8]/40 group-hover:text-[#38BDF8] transition-colors">
                  <ItemIcon className="w-4 h-4 stroke-[1.8]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white group-hover:text-white tracking-tight">
                    {item.title}
                  </span>
                  <span className="text-[10px] text-white/50 group-hover:text-white/70 transition-colors line-clamp-1">
                    {item.description}
                  </span>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-white/30 group-hover:text-white/80 group-hover:translate-x-0.5 transition-all" />
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
};
