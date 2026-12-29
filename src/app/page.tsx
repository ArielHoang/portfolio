import { promises as fs } from "fs";
import path from "path";
import { PortfolioApp } from "@/components/PortfolioApp";
import type { PortfolioDatabase } from "@/types/portfolio";

export const dynamic = "force-dynamic";

async function loadPortfolioData(): Promise<PortfolioDatabase> {
  const filePath = path.join(process.cwd(), "src", "data", "portfolio.json");
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw) as PortfolioDatabase;
}

export default async function HomePage() {
  const initialData = await loadPortfolioData();
  return <PortfolioApp initialData={initialData} />;
}
