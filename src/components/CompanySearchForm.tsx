"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  findCompanySlug,
  suggestCompanies,
  type CompanyOption,
} from "@/lib/companies/search";
import { Button } from "./Button";
import { Card } from "./Card";
import { SearchIcon } from "./SearchIcon";
import { TextInput } from "./TextInput";

type CompanySearchFormProps = {
  /** The companies we have pages for, in display order. */
  companies: readonly CompanyOption[];
  /** Input only: hides the label and submit button (Enter still submits). */
  compact?: boolean;
  /** Called with the company picked, in place of going to its page. */
  onSelect?: (company: CompanyOption) => void;
  /** Text the input starts with, e.g. a company picked elsewhere. */
  defaultQuery?: string;
  /** Called when the input is emptied, by the clear button or by deleting. */
  onClear?: () => void;
  className?: string;
};

/**
 * Company search with typeahead suggestions (the ARIA combobox pattern: the
 * input keeps focus and arrow keys move through the list). Submitting a name
 * we don't have shows a not-found message instead of going anywhere.
 */
export function CompanySearchForm({
  companies,
  compact = false,
  onSelect,
  defaultQuery = "",
  onClear,
  className = "",
}: CompanySearchFormProps) {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState(defaultQuery);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  /** The name the visitor searched for, when we don't have it. */
  const [notFound, setNotFound] = useState<string | null>(null);

  const suggestions = useMemo(
    () => suggestCompanies(query, companies),
    [query, companies],
  );
  const slugs = useMemo(() => companies.map((c) => c.slug), [companies]);
  const listOpen = open && suggestions.length > 0;
  const optionId = (index: number) => `${listId}-option-${index}`;

  function go(company: CompanyOption) {
    setQuery(company.name);
    setOpen(false);
    setNotFound(null);
    if (onSelect) onSelect(company);
    else router.push(`/company/${company.slug}/`);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    const count = suggestions.length;
    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp": {
        if (!count) return;
        e.preventDefault();
        const step = e.key === "ArrowDown" ? 1 : -1;
        setOpen(true);
        setActiveIndex((i) =>
          !listOpen ? (step > 0 ? 0 : count - 1) : (i + step + count) % count,
        );
        break;
      }
      case "Escape":
        if (listOpen) {
          e.preventDefault();
          setOpen(false);
          setActiveIndex(-1);
        }
        break;
      case "Enter":
        // Picking a highlighted suggestion; otherwise the form submits.
        if (listOpen && activeIndex >= 0) {
          e.preventDefault();
          go(suggestions[activeIndex]);
        }
        break;
    }
  }

  return (
    <form
      role="search"
      className={`flex flex-col ${className}`.trim()}
      onSubmit={(e) => {
        e.preventDefault();
        const name = query.trim();
        if (!name) return;
        const slug = findCompanySlug(name, slugs);
        const company = slug && companies.find((c) => c.slug === slug);
        if (company) {
          go(company);
        } else {
          setOpen(false);
          setNotFound(name);
        }
      }}
    >
      <div className="relative">
        <TextInput
          label="Company name"
          hideLabel={compact}
          placeholder="Search for a company"
          value={query}
          onChange={(value) => {
            setQuery(value);
            setOpen(true);
            setActiveIndex(-1);
            setNotFound(null);
            if (!value.trim()) onClear?.();
          }}
          onKeyDown={onKeyDown}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          icon={<SearchIcon />}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={listOpen}
          aria-controls={listId}
          aria-activedescendant={
            listOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined
          }
        />
        <ul
          id={listId}
          role="listbox"
          aria-label="Suggested companies"
          hidden={!listOpen}
          className="absolute inset-x-0 top-full z-10 mt-1 overflow-hidden rounded-lg border-2 border-accent bg-canvas py-1"
        >
          {suggestions.map((company, index) => (
            <li
              key={company.slug}
              id={optionId(index)}
              role="option"
              aria-selected={index === activeIndex}
              // Keep focus in the input so blur doesn't close the list first.
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => go(company)}
              className={`cursor-pointer px-3 py-2 text-ink ${
                index === activeIndex ? "bg-accent-tint" : ""
              }`.trim()}
            >
              {company.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Always rendered so screen readers announce the message when it appears. */}
      <div aria-live="polite">
        {notFound && (
          <Card size="md" tone="subtle" className="mt-4">
            <p className="font-bold">
              We don’t have {notFound} on our list yet
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              We’re still adding companies. Check with your HR team or benefits
              portal in the meantime.
            </p>
          </Card>
        )}
      </div>

      {!compact && (
        <Button type="submit" variant="primary" className="mt-4">
          Check my benefits
        </Button>
      )}
    </form>
  );
}
