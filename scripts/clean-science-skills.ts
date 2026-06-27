import fs from "fs";
import path from "path";
import matter from "gray-matter";

const SKILLS_DIR = path.join(process.cwd(), "content", "skills");
const ARCHIVE_DIR = path.join(process.cwd(), "content", "archive");

if (!fs.existsSync(ARCHIVE_DIR)) {
  fs.mkdirSync(ARCHIVE_DIR, { recursive: true });
}

const scienceSkills = [
  "alphafold-database-fetch-and-analyze",
  "alphagenome-single-variant-analysis",
  "chembl-database",
  "clinical-trials-database",
  "clinvar-database",
  "dbsnp-database",
  "embl-ebi-ols",
  "encode-ccres-database",
  "ensembl-database",
  "foldseek-structural-search",
  "gnomad-database",
  "gtex-database",
  "human-protein-atlas-database",
  "interpro-database",
  "jaspar-database",
  "literature-search-biorxiv",
  "literature-search-europepmc",
  "literature-search-openalex",
  "ncbi-sequence-fetch",
  "openfda-database",
  "opentargets-database",
  "pdb-database",
  "protein-sequence-msa",
  "protein-sequence-similarity-search",
  "pubchem-database",
  "pubmed-database",
  "pymol",
  "quickgo-database",
  "reactome-database",
  "scienceskillscommon",
  "string-database",
  "ucsc-conservation-and-tfbs",
  "unibind-database",
  "uniprot-database"
];

const scienceSet = new Set(scienceSkills);

// 1. Quét và làm sạch relatedSkills ở các kỹ năng giữ lại
const files = fs.readdirSync(SKILLS_DIR).filter(file => file.endsWith(".md") && !file.endsWith(".en.md"));

for (const file of files) {
  const slug = file.replace(/\.md$/, "");
  const filePath = path.join(SKILLS_DIR, file);

  if (scienceSet.has(slug)) {
    // Sẽ di chuyển sau
    continue;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const parsed = matter(fileContent);
  const data = parsed.data;

  if (data.relatedSkills && Array.isArray(data.relatedSkills)) {
    const originalLength = data.relatedSkills.length;
    data.relatedSkills = data.relatedSkills.filter((rel: string) => !scienceSet.has(rel));
    
    if (data.relatedSkills.length !== originalLength) {
      console.log(`Cleaning relatedSkills for ${slug}: left [${data.relatedSkills.join(", ")}]`);
      const newContent = matter.stringify(parsed.content, data);
      fs.writeFileSync(filePath, newContent, "utf-8");
    }
  }
}

// 2. Di chuyển các file science sang content/archive
for (const slug of scienceSkills) {
  const srcPath = path.join(SKILLS_DIR, `${slug}.md`);
  const destPath = path.join(ARCHIVE_DIR, `${slug}.md`);
  if (fs.existsSync(srcPath)) {
    fs.renameSync(srcPath, destPath);
    console.log(`Archived: ${slug}.md`);
  }
}

console.log("Cleanup and archiving completed!");
