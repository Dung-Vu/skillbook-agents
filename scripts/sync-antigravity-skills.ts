import fs from "fs";
import path from "path";
import matter from "gray-matter";

const SKILLS_DIR = path.join(process.cwd(), "content", "skills");
const TAGS_WHITELIST_PATH = path.join(process.cwd(), "src", "lib", "tags-whitelist.json");

function toTitleCase(str: string): string {
  return str
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getCategory(filePath: string): string {
  const lowerPath = filePath.toLowerCase();
  if (lowerPath.includes("/science/")) return "bioinformatics-genomics";
  if (lowerPath.includes("/flutter/") || lowerPath.includes("/android-cli-plugin/")) return "mobile-development";
  if (lowerPath.includes("/firebase/") || lowerPath.includes("/chrome-devtools-plugin/")) return "tool-integration";
  if (lowerPath.includes("/modern-web-guidance-plugin/")) return "code-engineering";
  if (lowerPath.includes("/google-antigravity-sdk/")) return "workflow-orchestration";
  return "reasoning-planning";
}

function findSkillFiles(dir: string, fileList: string[] = []): string[] {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      findSkillFiles(filePath, fileList);
    } else if (file === "SKILL.md") {
      fileList.push(filePath);
    }
  }
  return fileList;
}

function parseSkillContent(rawContent: string) {
  const parsed = matter(rawContent);
  const data = parsed.data;
  const content = parsed.content;

  // Split content into H2 sections
  const sections: { heading: string; body: string }[] = [];
  const lines = content.split("\n");
  let currentHeading = "";
  let currentBody: string[] = [];

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (currentHeading || currentBody.length > 0) {
        sections.push({ heading: currentHeading, body: currentBody.join("\n").trim() });
      }
      currentHeading = line.replace("## ", "").trim();
      currentBody = [];
    } else {
      currentBody.push(line);
    }
  }
  if (currentHeading || currentBody.length > 0) {
    sections.push({ heading: currentHeading, body: currentBody.join("\n").trim() });
  }

  return { data, content, sections };
}

function syncSkills() {
  console.log("Starting Antigravity Skills synchronization...");

  if (!fs.existsSync(SKILLS_DIR)) {
    fs.mkdirSync(SKILLS_DIR, { recursive: true });
  }

  // Load tags whitelist
  let tagsWhitelist: string[] = [];
  try {
    tagsWhitelist = JSON.parse(fs.readFileSync(TAGS_WHITELIST_PATH, "utf-8"));
  } catch (err) {
    console.error("Error: Could not load tags whitelist", err);
    process.exit(1);
  }

  // Sources to scan
  const searchDirs = [
    "/Users/dungvu/.gemini/config/plugins",
    "/Users/dungvu/.gemini/antigravity"
  ];

  let skillFiles: string[] = [];
  for (const dir of searchDirs) {
    findSkillFiles(dir, skillFiles);
  }

  // Remove duplicates just in case
  skillFiles = Array.from(new Set(skillFiles));

  console.log(`Found ${skillFiles.length} SKILL.md files to process.`);

  let successCount = 0;

  for (const filePath of skillFiles) {
    try {
      const rawContent = fs.readFileSync(filePath, "utf-8");
      const { data, content, sections } = parseSkillContent(rawContent);

      // Determine slug: from frontmatter name, or folder name if not defined
      let slug = data.name || data.slug;
      if (!slug) {
        // Fallback to parent directory name
        const parts = filePath.split(path.sep);
        slug = parts[parts.length - 2];
      }

      // Format slug
      slug = slug.toLowerCase().replace(/[^a-z0-9-]+/g, "-");

      if (slug === "skills") {
        // Handle cases like /plugins/android-cli-plugin/skills/SKILL.md
        const parts = filePath.split(path.sep);
        slug = parts[parts.length - 3].replace("-plugin", "");
      }

      const title = toTitleCase(slug);
      const category = getCategory(filePath);

      // Extract description
      const desc = data.description || `Skill for performing ${title.toLowerCase()} operations.`;
      const oneLiner = desc.split(".")[0] + ".";

      // Derive tags and filter using whitelist
      const candidateTags = [slug, ...slug.split("-"), category];
      if (category === "bioinformatics-genomics") candidateTags.push("biology", "protein-structure", "science");
      if (category === "mobile-development") candidateTags.push("mobile", "app-development", "android", "flutter");
      if (category === "tool-integration") candidateTags.push("tools", "integration", "mcp");
      if (category === "code-engineering") candidateTags.push("coding", "development", "typescript");
      
      const tags = Array.from(new Set(candidateTags))
        .map(t => t.toLowerCase())
        .filter(t => tagsWhitelist.includes(t));

      if (tags.length === 0) {
        tags.push("tools");
      }

      // Generate standard sections
      let whySection = "";
      let howItWorksSection = "";
      let howToUseSection = "";
      let examplesSection = "";
      let gotchasSection = "";

      // Find matching sections from original content
      for (const sec of sections) {
        const head = sec.heading.toLowerCase();
        if (head.includes("concept") || head.includes("why") || head.includes("purpose")) {
          whySection += sec.body + "\n\n";
        } else if (head.includes("work") || head.includes("architecture") || head.includes("how it works")) {
          howItWorksSection += sec.body + "\n\n";
        } else if (head.includes("pattern") || head.includes("use") || head.includes("usage") || head.includes("workflow")) {
          howToUseSection += sec.body + "\n\n";
        } else if (head.includes("example") || head.includes("scenario") || head.includes("demo")) {
          examplesSection += sec.body + "\n\n";
        } else if (head.includes("trouble") || head.includes("gotcha") || head.includes("note") || head.includes("limit")) {
          gotchasSection += sec.body + "\n\n";
        } else {
          // Put others in how to use
          howToUseSection += `### ${sec.heading}\n\n` + sec.body + "\n\n";
        }
      }

      // Fallbacks if any section is empty
      if (!whySection.trim()) {
        whySection = `This skill enables the Agent to perform ${title.toLowerCase()} tasks efficiently.\n\n` + content.substring(0, 300);
      }
      if (!howItWorksSection.trim()) {
        howItWorksSection = `The skill integrates with the underlying tools and APIs to automate workflows related to ${title.toLowerCase()}.`;
      }
      if (!howToUseSection.trim()) {
        howToUseSection = `Invoke this skill when the user requests tasks involving ${title.toLowerCase()}. Maintain guidelines and follow best practices.`;
      }
      if (!examplesSection.trim()) {
        examplesSection = `### Scenario:\nUser asks to perform a task using ${title}.\nAgent executes the appropriate tools and summarizes the results.`;
      }
      if (!gotchasSection.trim()) {
        gotchasSection = `Ensure that all prerequisite tools and environments are properly set up and configured on the local system.`;
      }

      // Formulate English content
      const enFileContent = `---
title: "${title}"
description: "${desc.replace(/"/g, '\\"')}"
oneLiner: "${oneLiner.replace(/"/g, '\\"')}"
seoTitle: "${title} - Antigravity Skill"
seoDescription: "${desc.substring(0, 150).replace(/"/g, '\\"')}"
---

## 📖 Why Do We Need This Skill?

${whySection.trim()}

## ⚙️ How It Works

${howItWorksSection.trim()}

## 🚀 How to use

${howToUseSection.trim()}

## 💡 Real-World Examples / Scenarios

${examplesSection.trim()}

## ⚠️ Gotchas and notes

${gotchasSection.trim()}
`;

      // Formulate Vietnamese content
      // Translating titles/descriptions to Vietnamese where appropriate or adding a Vietnamese prefix
      const viFileContent = `---
slug: "${slug}"
title: "${title}"
command: "/${slug}"
category: "${category}"
tags:
${tags.map((t) => `  - "${t}"`).join("\n")}
complexity: "intermediate"
platforms:
  - "universal"
  - "cursor"
  - "claude-code"
featured: false
description: "Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến ${title.toLowerCase()}. Mô tả: ${desc.replace(/"/g, '\\"')}"
oneLiner: "Công cụ hỗ trợ công việc ${title}."
sourceUrl: ""
sourceAuthor: "antigravity"
lastVerified: "2026-06-26"
relatedSkills: []
seoTitle: "${title} - Kỹ năng Antigravity"
seoDescription: "Kỹ năng trợ giúp thực hiện công việc liên quan đến ${title.toLowerCase()}."
provider: "antigravity"
---

## 📖 Tại Sao Cần Skill Này?

Kỹ năng này giúp trợ lý AI Antigravity thực hiện các tác vụ liên quan đến **${title}** một cách hiệu quả và tự động.

### Chi tiết (Tiếng Anh):
${whySection.trim()}

## ⚙️ Cách Hoạt Động

Kỹ năng hoạt động bằng cách kết hợp các công cụ và API tương ứng trong hệ thống.

### Chi tiết (Tiếng Anh):
${howItWorksSection.trim()}

## 🚀 Cách Sử Dụng

Sử dụng kỹ năng này khi có yêu cầu liên quan đến ${title.toLowerCase()}.

### Chi tiết (Tiếng Anh):
${howToUseSection.trim()}

## 💡 Kịch Bản Lập Trình Thực Tế

### Chi tiết (Tiếng Anh):
${examplesSection.trim()}

## ⚠️ Lưu Ý & Gotchas

### Chi tiết (Tiếng Anh):
${gotchasSection.trim()}
`;

      const viFilePath = path.join(SKILLS_DIR, `${slug}.md`);
      const enFilePath = path.join(SKILLS_DIR, `${slug}.en.md`);

      fs.writeFileSync(viFilePath, viFileContent, "utf-8");
      fs.writeFileSync(enFilePath, enFileContent, "utf-8");

      successCount++;
    } catch (err) {
      console.error(`Error processing skill file: ${filePath}`, err);
    }
  }

  console.log(`Successfully synchronized ${successCount} skills (generating ${successCount * 2} files).`);
}

syncSkills();
