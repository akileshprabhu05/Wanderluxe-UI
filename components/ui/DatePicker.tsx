"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from "lucide-react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays } from "date-fns";

interface DatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (dateStr: string) => void;
  placeholder?: string;
  className?: string;
  dark?: boolean;
}

export default function DatePicker({
  value,
  onChange,
  placeholder = "Select date",
  className = "",
  dark = false,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(
    value ? new Date(value) : new Date()
  );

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

  const selectedDate = value ? new Date(value + "T00:00:00") : null;

  // Generate calendar days
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = [];
  let day = startDate;
  while (day <= endDate) {
    days.push(day);
    day = addDays(day, 1);
  }

  const handleSelectDate = (d: Date) => {
    const formatted = format(d, "yyyy-MM-dd");
    onChange(formatted);
    setIsOpen(false);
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
        <CalendarIcon className={`w-4 h-4 shrink-0 ${dark ? "text-[#f4a261]" : "text-[#0d3b66]"}`} />
        <span className={`text-xs font-medium flex-1 truncate ${!selectedDate ? (dark ? "text-white/60" : "text-[#666666]") : ""}`}>
          {selectedDate ? format(selectedDate, "MMM dd, yyyy") : placeholder}
        </span>
        {selectedDate && (
          <X
            className="w-3.5 h-3.5 text-white/50 hover:text-white shrink-0"
            onClick={(e) => {
              e.stopPropagation();
              onChange("");
            }}
          />
        )}
      </div>

      {/* Animated Popover Calendar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 z-50 w-72 bg-white rounded-2xl shadow-2xl border border-black/10 p-4 text-[#0a0a0a]"
          >
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-[#0d3b66]">
                {format(currentMonth, "MMMM yyyy")}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                  className="p-1.5 rounded-lg hover:bg-black/5 text-[#666666]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                  className="p-1.5 rounded-lg hover:bg-black/5 text-[#666666]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekdays Header */}
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((wd) => (
                <span key={wd} className="text-[10px] font-bold text-[#666666]">
                  {wd}
                </span>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {days.map((d, i) => {
                const isSelected = selectedDate && isSameDay(d, selectedDate);
                const isCurrentMonth = isSameMonth(d, currentMonth);

                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelectDate(d)}
                    className={`h-8 w-8 rounded-lg text-xs flex items-center justify-center font-medium transition-all ${
                      isSelected
                        ? "bg-gradient-to-r from-[#0d3b66] to-[#2a9d8f] text-white shadow-md font-bold"
                        : !isCurrentMonth
                        ? "text-black/20"
                        : "text-[#0a0a0a] hover:bg-[#f5f1ed]"
                    }`}
                  >
                    {format(d, "d")}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
