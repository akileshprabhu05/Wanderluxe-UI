"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Check } from "lucide-react";

export interface OptionItem {
  value: string;
  label: string;
}

interface SelectDropdownProps {
  value: string;
  onChange: (val: string) => void;
  options: OptionItem[];
  icon?: React.ElementType;
  placeholder?: string;
  className?: string;
  dark?: boolean;
}

export default function SelectDropdown({
  value,
  onChange,
  options,
  icon: Icon,
  placeholder = "Select option",
  className = "",
  dark = false,
}: SelectDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((o) => o.value === value) || {
    value,
    label: value || placeholder,
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Trigger Button */}
      <div
        onClick={() => setIsOpen((v) => !v)}
        className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl border transition-all cursor-pointer select-none ${
          dark
            ? "bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15"
            : "bg-white border-black/10 text-[#0a0a0a] hover:border-[#0d3b66]"
        }`}
      >
        {Icon && (
          <Icon className={`w-4 h-4 shrink-0 ${dark ? "text-[#f4a261]" : "text-[#0d3b66]"}`} />
        )}
        <span className="text-xs font-medium flex-1 truncate">
          {selectedOption.label}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform shrink-0 ${
            isOpen ? "rotate-180" : ""
          } ${dark ? "text-white/60" : "text-[#666666]"}`}
        />
      </div>

      {/* Animated Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 bg-white rounded-2xl shadow-2xl border border-black/10 p-1.5 overflow-hidden text-[#0a0a0a]"
          >
            <div className="max-h-56 overflow-y-auto space-y-1">
              {options.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <div
                    key={opt.value}
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-[#0d3b66]/10 text-[#0d3b66] font-semibold"
                        : "hover:bg-[#f5f1ed] text-[#0a0a0a]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#0d3b66]" />}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
