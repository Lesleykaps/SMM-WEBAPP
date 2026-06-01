"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-outline-variant">
      <button
        className="w-full flex justify-between items-center py-stack-md text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="text-headline-md group-hover:text-primary transition-colors">
          {title}
        </span>
        {isOpen ? (
          <Minus className="w-6 h-6 text-primary transition-transform" />
        ) : (
          <Plus className="w-6 h-6 text-on-surface-variant transition-transform" />
        )}
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-stack-md text-body-md text-on-surface-variant">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
