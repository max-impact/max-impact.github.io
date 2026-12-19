"use client";

import { useMemo, useState, type ComponentPropsWithoutRef } from "react";
import type { Company } from "@/lib/companies";
import { DEFAULT_SORT, nextSort, sortCompanies, type Sort } from "@/lib/companies/sort";
import { TopCompaniesTable } from "./TopCompaniesTable";

type SortableCompaniesTableProps = Omit<
  ComponentPropsWithoutRef<typeof TopCompaniesTable>,
  "ranks" | "sort" | "onSort"
>;

/**
 * The companies table, sortable by rank and by each benefit's amount
 * (donation match's annual max, volunteer match's grant per hour, VTO's
 * days). Companies come in best first; each keeps that rank number whatever
 * the order.
 */
export function SortableCompaniesTable({ companies, ...props }: SortableCompaniesTableProps) {
  const [sort, setSort] = useState<Sort>(DEFAULT_SORT);
  const ranks = useMemo(
    () => Object.fromEntries(companies.map((company, i) => [company.slug, i + 1])),
    [companies],
  );
  const sorted = useMemo(() => sortCompanies(companies, sort), [companies, sort]);
  return (
    <TopCompaniesTable
      companies={sorted}
      ranks={ranks}
      sort={sort}
      onSort={(key) => setSort((current) => nextSort(current, key))}
      {...props}
    />
  );
}
