"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { findCompanySlug } from "@/lib/companies/search";
import { Button } from "./Button";
import { SearchIcon } from "./SearchIcon";
import { TextInput } from "./TextInput";

type CompanySearchFormProps = {
  /** Slugs of the companies we have pages for. */
  companySlugs: readonly string[];
  /** Input only: hides the label and submit button (Enter still submits). */
  compact?: boolean;
  className?: string;
};

export function CompanySearchForm({
  companySlugs,
  compact = false,
  className = "",
}: CompanySearchFormProps) {
  const router = useRouter();
  const [company, setCompany] = useState("");

  return (
    <form
      className={`flex flex-col gap-4 ${className}`.trim()}
      onSubmit={(e) => {
        e.preventDefault();
        const slug = findCompanySlug(company, companySlugs);
        if (slug) router.push(`/company/${slug}/`);
      }}
    >
      <TextInput
        label="Company name"
        hideLabel={compact}
        placeholder="Search for a company"
        value={company}
        onChange={setCompany}
        icon={<SearchIcon />}
        autoComplete="off"
      />
      {!compact && (
        <Button type="submit" variant="primary">
          Check my benefits
        </Button>
      )}
    </form>
  );
}
