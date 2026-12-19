"use client";

import { useId, useRef } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type TextInputProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "value" | "onChange" | "type"
> & {
  /** Label text. */
  label: string;
  /** Keeps the label for screen readers but hides it visually. */
  hideLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  /** Optional trailing icon, e.g. a magnifying glass. Decorative; swapped for the clear button once there is text. */
  icon?: ReactNode;
};

export function TextInput({
  label,
  hideLabel = false,
  value,
  onChange,
  icon,
  id,
  className = "",
  ...props
}: TextInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);

  function clear() {
    onChange("");
    inputRef.current?.focus();
  }

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className={
          hideLabel ? "sr-only" : "mb-2 block text-sm font-bold text-ink-secondary"
        }
      >
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-lg border-2 border-ink-secondary bg-transparent px-3 focus-within:border-accent">
        <input
          {...props}
          ref={inputRef}
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-0 flex-1 bg-transparent py-3 [text-transform:inherit] text-ink placeholder:text-ink/50 focus:outline-none"
        />
        {value ? (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear"
            className="cursor-pointer rounded p-1 text-ink/70 hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        ) : (
          icon && (
            <span aria-hidden className="p-1 text-ink/70">
              {icon}
            </span>
          )
        )}
      </div>
    </div>
  );
}
