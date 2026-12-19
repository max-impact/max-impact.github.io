/**
 * Pulls company benefits from the Google Sheet and writes data/companies.json.
 * The site is built only from that committed file; visits never call Google.
 *
 *   npm run sync
 */
import { writeFile } from "node:fs/promises";
import { parseCsv } from "../src/lib/csv";
import { companiesFromSheet } from "../src/lib/companies/fromSheet";

const SHEET_ID = "1OrQX_MgdwzzgvohqVeJKiOF3PZql9Wmg1L7xk4gevhQ";
const SHEET_GID = "0"; // Sheet1
const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;
const OUTPUT = new URL("../data/companies.json", import.meta.url);

const response = await fetch(CSV_URL);
if (!response.ok) {
  throw new Error(`Sheet download failed: ${response.status} ${response.statusText}`);
}

const companies = companiesFromSheet(parseCsv(await response.text()));
await writeFile(OUTPUT, JSON.stringify(companies, null, 2) + "\n");
console.log(`Wrote ${companies.length} companies to data/companies.json`);
