"use client";

import { useState } from "react";
import { Button } from "./Button";
import { SearchIcon } from "./SearchIcon";
import { TextInput } from "./TextInput";

export function CompanySearchForm() {
  const [company, setCompany] = useState("");

  return (
    <form
      className="mt-6 flex flex-col gap-4"
      onSubmit={(e) => {
        // Dummy for now: lookup (and typeahead) arrive with the data source.
        e.preventDefault();
      }}
    >
      <TextInput
        label="Company name"
        placeholder="Search for a company"
        value={company}
        onChange={setCompany}
        icon={<SearchIcon />}
        autoComplete="off"
      />
      <Button type="submit" variant="primary">
        Check my benefits
      </Button>
    </form>
  );
}
