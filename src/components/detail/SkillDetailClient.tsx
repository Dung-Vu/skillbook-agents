"use client";

import { useMemo, useState, useEffect, useRef, memo, forwardRef, useCallback } from "react";
import {
  Skill,
  CategoryConfig,
} from "@/types/skill";
import {
  motion,
  useScroll,
  useSpring,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  Variants,
  MotionStyle,
} from "framer-motion";
import { cn, formatDate, formatCommand, copyToClipboard } from "@/lib/utils";
import { parseMarkdownToHtml } from "@/lib/markdown";
import {
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Calendar,
  HelpCircle,
  Cpu,
  Terminal,
  Lightbulb,
  AlertCircle,
  ChevronRight,
  BookOpen,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Fuse from "fuse.js";
import { useTransitionNavigator } from "@/hooks/useTransitionNavigator";
import { useLanguage } from "@/context/LanguageContext";
import { MeshGridBackground } from "@/components/ui/MeshGridBackground";

const getHeadingIcon = (text: string) => {
  const lower = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (lower.includes("tai sao") || lower.includes("why")) return <HelpCircle size={13} className="shrink-0 text-indigo-400" />;
  if (lower.includes("cach hoat dong") || lower.includes("how it works")) return <Cpu size={13} className="shrink-0 text-blue-400" />;
  if (lower.includes("cach su dung") || lower.includes("how to use") || lower.includes("usage")) return <Terminal size={13} className="shrink-0 text-emerald-400" />;
  if (lower.includes("vi du") || lower.includes("example")) return <Lightbulb size={13} className="shrink-0 text-amber-400" />;
  if (lower.includes("luu y") || lower.includes("gotchas") || lower.includes("note")) return <AlertCircle size={13} className="shrink-0 text-rose-400" />;
  if (lower.includes("khong co skill")) return <XCircle size={12} className="shrink-0 text-red-500/80" />;
  if (lower.includes("co skill")) return <CheckCircle2 size={12} className="shrink-0 text-emerald-500/80" />;
  return <BookOpen size={13} className="shrink-0 text-zinc-400" />;
};

interface SkillDetailClientProps {
  slug: string;
  skill: Skill;
  category: CategoryConfig | undefined;
  relatedSkills: Skill[];
  prevSkill: Skill | null;
  nextSkill: Skill | null;
  allSkills?: Skill[];
}




const pageVariants: Variants = {
  initial: { opacity: 0, scale: 1, filter: "blur(0px)" },
  animate: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    filter: "blur(4px)",
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

const heroVariants: Variants = {
  initial: { opacity: 0, y: -20, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 18,
      mass: 0.8,
      delay: 0.0,
    },
  },
};

const tocVariants: Variants = {
  initial: { opacity: 0, x: -15 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 220,
      damping: 24,
      mass: 0.6,
      delay: 0.12,
    },
  },
};

const contentVariants: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 130,
      damping: 20,
      mass: 0.7,
      delay: 0.20,
    },
  },
};

const scrolledFadeInVariants: Variants = {
  initial: { opacity: 0, y: 40 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18,
      mass: 0.8,
      delay: 0.10,
    },
  },
};

const scrolledViewport = { once: true, margin: "-100px" };

export function SkillDetailClient({
  slug,
  skill: rawSkill,
  category,
  relatedSkills: rawRelatedSkills,
  prevSkill: rawPrevSkill,
  nextSkill: rawNextSkill,
  allSkills = [],
}: SkillDetailClientProps): React.ReactElement {
  const { language, t } = useLanguage();

  const skill = useMemo(() => {
    if (language === "en" && rawSkill.en) {
      return {
        ...rawSkill,
        title: rawSkill.en.title || rawSkill.title,
        description: rawSkill.en.description || rawSkill.description,
        oneLiner: rawSkill.en.oneLiner || rawSkill.oneLiner,
        content: rawSkill.en.content || rawSkill.content,
      };
    }
    return rawSkill;
  }, [rawSkill, language]);

  const relatedSkills = useMemo(() => {
    return rawRelatedSkills.map((s) => {
      if (language === "en" && s.en) {
        return {
          ...s,
          title: s.en.title || s.title,
          description: s.en.description || s.description,
          oneLiner: s.en.oneLiner || s.oneLiner,
          content: s.en.content || s.content,
        };
      }
      return s;
    });
  }, [rawRelatedSkills, language]);

  const prevSkill = useMemo(() => {
    if (!rawPrevSkill) return null;
    if (language === "en" && rawPrevSkill.en) {
      return {
        ...rawPrevSkill,
        title: rawPrevSkill.en.title || rawPrevSkill.title,
        description: rawPrevSkill.en.description || rawPrevSkill.description,
        oneLiner: rawPrevSkill.en.oneLiner || rawPrevSkill.oneLiner,
        content: rawPrevSkill.en.content || rawPrevSkill.content,
      };
    }
    return rawPrevSkill;
  }, [rawPrevSkill, language]);

  const nextSkill = useMemo(() => {
    if (!rawNextSkill) return null;
    if (language === "en" && rawNextSkill.en) {
      return {
        ...rawNextSkill,
        title: rawNextSkill.en.title || rawNextSkill.title,
        description: rawNextSkill.en.description || rawNextSkill.description,
        oneLiner: rawNextSkill.en.oneLiner || rawNextSkill.oneLiner,
        content: rawNextSkill.en.content || rawNextSkill.content,
      };
    }
    return rawNextSkill;
  }, [rawNextSkill, language]);
  const platforms = useMemo(() => skill.platforms || ["universal"], [skill.platforms]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerMounted, setContainerMounted] = useState(false);
  const setContainerRef = useCallback((node: HTMLDivElement | null) => {
    containerRef.current = node;
    setContainerMounted(node !== null);
  }, []);
  const [headings, setHeadings] = useState<{ id: string; text: string; level: number }[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  const { isExiting, navigateTo } = useTransitionNavigator();

  // Resume canvas on mount if transition overlay is not registered
  useEffect(() => {
    if (typeof window !== "undefined") {
      const transition = window.__transition;
      if (!transition || !transition.paperCrumpleOverlayRegistered) {
        window.__transition = window.__transition || {};
        window.__transition.canvasPaused = false;
        window.dispatchEvent(new CustomEvent("canvas-resume"));
      }
    }
  }, []);

  // Keyboard navigation is handled below in ClientNavigationController

  const htmlContent = useMemo(() => parseMarkdownToHtml(skill.content), [skill.content]);



  // 1. Định hình cấu trúc DOM và trích xuất headings bằng MutationObserver để tránh race condition
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let observer: MutationObserver | null = null;

    const extractAndDecorate = () => {
      // Tạm thời dừng observer để tránh vòng lặp vô hạn khi cập nhật DOM
      if (observer) {
        observer.disconnect();
      }

      // --- 1.1. EXTRACT HEADINGS & SET IDs ---
      const headingElements = container.querySelectorAll("h2, h3");
      const items: { id: string; text: string; level: number }[] = [];

      headingElements.forEach((el, index) => {
        const rawText = el.textContent || "";
        const cleanedText = rawText
          .replace(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F1E0}-\u{1F1FF}]/gu, "")
          .trim();
        
        const removeEmojis = (node: ChildNode) => {
          if (node.nodeType === 3) { // TEXT_NODE
            const currentVal = node.textContent || "";
            const newVal = currentVal.replace(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F1E0}-\u{1F1FF}]/gu, "");
            if (currentVal !== newVal) {
              node.textContent = newVal;
            }
          } else {
            node.childNodes.forEach(removeEmojis);
          }
        };
        removeEmojis(el);

        let id = el.id;
        if (!id) {
          id = cleanedText
            ? cleanedText
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, "")
            : `heading-${index}`;
          if (!id) id = `heading-${index}`;
          el.id = id;
        }

        items.push({
          id,
          text: cleanedText,
          level: el.tagName === "H2" ? 2 : 3,
        });
      });

      // Chỉ cập nhật state headings khi thực sự thay đổi
      setHeadings((prev) => {
        if (JSON.stringify(prev) === JSON.stringify(items)) return prev;
        return items;
      });

      // --- 1.2. INJECT COPY BUTTONS ON PRE ELEMENTS WITH PREMIUM MICRO-UX ---
      const preBlocks = container.querySelectorAll("pre");
      preBlocks.forEach((pre) => {
        if (pre.parentElement?.classList.contains("code-block-wrapper")) {
          const buttonEl = pre.parentElement.querySelector(".copy-button") as HTMLElement | null;
          if (buttonEl) {
            buttonEl.setAttribute("data-lang", language);
          }
          const copyTextSpan = pre.parentElement.querySelector(".copy-text") as HTMLElement | null;
          if (copyTextSpan && copyTextSpan.innerText !== "Copied!" && copyTextSpan.innerText !== "Đã chép!") {
            copyTextSpan.innerText = language === "vi" ? "Sao chép" : "Copy";
          }
          return;
        }

        const wrapper = document.createElement("div");
        wrapper.className = "code-block-wrapper relative group/wrapper my-4 w-full";

        pre.parentNode?.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);

        const codeEl = pre.querySelector("code");
        let lang = "";
        if (codeEl) {
          const classList = Array.from(codeEl.classList);
          const langClass = classList.find((c) => c.startsWith("language-"));
          if (langClass) {
            lang = langClass.replace("language-", "").toUpperCase();
          }
        }

        if (lang) {
          const langLabel = document.createElement("div");
          langLabel.className = "absolute top-3.5 left-4 px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider text-zinc-500 uppercase select-none pointer-events-none border border-white/5 bg-white/2";
          langLabel.innerText = lang;
          wrapper.appendChild(langLabel);
          pre.classList.add("pt-12");
        } else {
          pre.classList.add("pt-10");
        }

        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-label", t("detail.copyCommand"));
        button.setAttribute("data-lang", language);
        button.className =
          "copy-button absolute top-3 right-3 px-3 py-1.5 rounded-lg border border-white/10 " +
          "bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white opacity-100 transition-all duration-300 " +
          "flex items-center gap-1.5 shadow-sm cursor-pointer z-10 hover:border-emerald-500/50 hover:shadow-[0_0_12px_rgba(16,185,129,0.15)] " +
          "active:scale-95 text-xs font-mono font-medium";

        const btnText = document.createElement("span");
        btnText.className = "copy-text select-none";
        btnText.innerText = language === "vi" ? "Sao chép" : "Copy";
        button.appendChild(btnText);

        const iconContainer = document.createElement("div");
        iconContainer.className = "relative w-3 h-3 flex items-center justify-center shrink-0";
        iconContainer.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="copy-svg transition-all duration-300 transform scale-100 opacity-100" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="check-svg absolute transition-all duration-300 transform scale-0 opacity-0 text-emerald-400" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
        `;
        button.appendChild(iconContainer);

        button.addEventListener("click", async () => {
          const codeText = pre.querySelector("code")?.textContent || pre.innerText || "";
          const copied = await copyToClipboard(codeText);
          
          if (copied) {
            const copySvg = button.querySelector(".copy-svg");
            const checkSvg = button.querySelector(".check-svg");

            const currentLang = button.getAttribute("data-lang") || "vi";
            btnText.innerText = currentLang === "vi" ? "Đã chép!" : "Copied!";
            button.classList.add("border-emerald-500/50", "bg-emerald-950/20", "text-emerald-400");
            button.classList.remove("border-white/10", "bg-zinc-900/90", "text-zinc-300", "hover:text-white");

            copySvg?.classList.add("scale-0", "opacity-0");
            copySvg?.classList.remove("scale-100", "opacity-100");

            checkSvg?.classList.add("scale-100", "opacity-100");
            checkSvg?.classList.remove("scale-0", "opacity-0");

            setTimeout(() => {
              const latestLang = button.getAttribute("data-lang") || "vi";
              btnText.innerText = latestLang === "vi" ? "Sao chép" : "Copy";
              button.classList.remove("border-emerald-500/50", "bg-emerald-950/20", "text-emerald-400");
              button.classList.add("border-white/10", "bg-zinc-900/90", "text-zinc-300", "hover:text-white");

              copySvg?.classList.remove("scale-0", "opacity-0");
              copySvg?.classList.add("scale-100", "opacity-100");

              checkSvg?.classList.remove("scale-100", "opacity-100");
              checkSvg?.classList.add("scale-0", "opacity-0");
            }, 2000);
          }
        });

        wrapper.appendChild(button);
      });

      // --- 1.3. PLATFORM GROUPING BAN ĐẦU ---
      const children = Array.from(container.children);

      const usageHeaderIndex = children.findIndex(
        (el) =>
          el.tagName === "H2" &&
          (el.textContent?.includes("Cách Sử Dụng") ||
            el.textContent?.includes("Cách sử dụng") ||
            el.textContent?.toLowerCase().includes("how to use") ||
            el.textContent?.toLowerCase().includes("kích hoạt") ||
            el.textContent?.toLowerCase().includes("activation"))
      );
      
      if (usageHeaderIndex !== -1) {
        let nextHeaderIndex = children.findIndex((el, idx) => idx > usageHeaderIndex && el.tagName === "H2");
        if (nextHeaderIndex === -1) nextHeaderIndex = children.length;

        const existingWrappers = container.querySelectorAll(".platform-wrapper-block");
        if (existingWrappers.length > 0) {
          existingWrappers.forEach((wrapper) => {
            while (wrapper.firstChild) {
              wrapper.parentNode?.insertBefore(wrapper.firstChild, wrapper);
            }
            wrapper.parentNode?.removeChild(wrapper);
          });
        }

        const freshChildren = Array.from(container.children);
        const freshNextHeaderIndex =
          freshChildren.findIndex((el, idx) => idx > usageHeaderIndex && el.tagName === "H2") === -1
            ? freshChildren.length
            : freshChildren.findIndex((el, idx) => idx > usageHeaderIndex && el.tagName === "H2");

        interface PlatformGroup {
          targetPlatforms: string[];
          elements: Element[];
        }
        const groups: PlatformGroup[] = [];
        let currentGroup: PlatformGroup | null = null;

        for (let i = usageHeaderIndex + 1; i < freshNextHeaderIndex; i++) {
          const el = freshChildren[i];

          if (
            el.tagName === "H3" ||
            (el.classList.contains("platform-wrapper-block") &&
              (el.firstChild as Element | null)?.tagName === "H3")
          ) {
            const targetEl = el.tagName === "H3" ? el : (el.firstChild as Element);
            const text = targetEl.textContent?.toLowerCase() || "";
            const targetPlatforms: string[] = [];

            if (text.includes("cursor")) targetPlatforms.push("cursor");
            if (text.includes("windsurf")) targetPlatforms.push("windsurf");
            if (text.includes("claude code") || text.includes("claude-code") || text.includes("claude"))
              targetPlatforms.push("claude-code");
            if (
              text.includes("universal") ||
              text.includes("mọi platform") ||
              text.includes("chung") ||
              text.includes("mọi agent")
            )
              targetPlatforms.push("universal");
            if (text.includes("gemini")) targetPlatforms.push("gemini-cli");
            if (text.includes("copilot")) targetPlatforms.push("copilot");
            if (text.includes("openai") || text.includes("codex")) targetPlatforms.push("openai-codex");
            if (text.includes("mcp")) targetPlatforms.push("mcp");

            if (targetPlatforms.length === 0) {
              targetPlatforms.push("universal");
            } else {
              const hasSupportedPlatform = targetPlatforms.some((p) => platforms.includes(p));
              if (!hasSupportedPlatform && !targetPlatforms.includes("universal")) {
                targetPlatforms.push("universal");
              }
            }

            currentGroup = { targetPlatforms, elements: [el] };
            groups.push(currentGroup);
          } else {
            if (currentGroup) {
              currentGroup.elements.push(el);
            } else {
              currentGroup = { targetPlatforms: ["universal"], elements: [el] };
              groups.push(currentGroup);
            }
          }
        }

        groups.forEach((group) => {
          if (group.elements.length === 0) return;
          const firstEl = group.elements[0];

          if (firstEl.classList.contains("platform-wrapper-block")) return;

          const wrapper = document.createElement("div");
          wrapper.className = "platform-wrapper-block transition-all duration-300 w-full";
          wrapper.setAttribute("data-platforms", group.targetPlatforms.join(" "));

          firstEl.parentNode?.insertBefore(wrapper, firstEl);
          group.elements.forEach((el) => {
            wrapper.appendChild(el);
          });
        });
      }

      // Tiếp tục lắng nghe đột biến
      if (observer) {
        observer.observe(container, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      }
    };

    observer = new MutationObserver(() => {
      extractAndDecorate();
    });

    observer.observe(container, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    extractAndDecorate();

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [htmlContent, language, containerMounted, platforms, t]);

  // NOTE: A previous revision of this file had a second `useEffect` here
  // that re-ran on every `htmlContent` change. It did two things:
  //   1. forced every `.platform-wrapper-block` to be visible (no-op —
  //      Effect 1 never adds a `hidden` class, so this loop did nothing),
  //   2. re-extracted the heading list and re-`setHeadings()`.
  // Both pieces duplicated work that the Effect 1 above already performs,
  // and (2) risked an interleaved `setHeadings` race with the first effect.
  // The dead effect has been removed; Effect 1 is the single source of
  // truth for DOM decoration and the heading list.

  // R1: Tối ưu hoá TOC Active Link Tracking bằng IntersectionObserver (Không gây Layout Thrashing)
  useEffect(() => {
    if (headings.length === 0) return;

    const headingElements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    const headingVisibility = new Map<string, boolean>();
    const headingAbove = new Map<string, boolean>();

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        headingVisibility.set(entry.target.id, entry.isIntersecting);
        headingAbove.set(entry.target.id, entry.boundingClientRect.top < 120);
      });

      const activeHeading = headings.find((h) => headingVisibility.get(h.id));

      if (activeHeading) {
        setActiveId(activeHeading.id);
      } else {
        let lastPassedHeadingId = "";
        for (let i = headings.length - 1; i >= 0; i--) {
          if (headingAbove.get(headings[i].id)) {
            lastPassedHeadingId = headings[i].id;
            break;
          }
        }
        if (lastPassedHeadingId) {
          setActiveId(lastPassedHeadingId);
        } else if (headings.length > 0) {
          setActiveId(headings[0].id);
        }
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "-120px 0px -60% 0px",
      threshold: 0,
    });

    headingElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [headings]);

  // Framer Motion Scroll Progress for main detail container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    let scrollTimeout: number | null = null;
    const checkScroll = () => {
      if (scrollTimeout === null) {
        scrollTimeout = window.setTimeout(() => {
          setShowScrollTop(window.scrollY > 500);
          scrollTimeout = null;
        }, 100);
      }
    };
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScroll);
      if (scrollTimeout !== null) {
        window.clearTimeout(scrollTimeout);
      }
    };
  }, []);

  // Smooth scroll to with precise offset for sticky header prevention
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 100; // custom offset to prevent hiding titles under sticky header
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      if (typeof window !== "undefined" && window.history.replaceState) {
        window.history.replaceState(null, "", `#${id}`);
      } else if (typeof window !== "undefined") {
        // eslint-disable-next-line react-hooks/immutability
        window.location.hash = id;
      }
      setActiveId(id);
    }
  };

  return (
    <>
      {/* Global Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-cyber-violet)] via-[var(--color-neon-indigo)] to-[var(--color-accent-primary)] origin-left z-[100] shadow-[0_1px_10px_rgba(139,92,246,0.4)]"
        style={{ scaleX }}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={slug} // Bắt buộc dùng slug làm key để kích hoạt hoạt ảnh EXIT khi đổi trang
          variants={pageVariants}
          initial="initial"
          animate={isExiting ? "exit" : "animate"}
          exit="exit"
          id="main-content"
          tabIndex={-1}
          className="min-h-screen pt-24 pb-20 px-6 w-full will-change-transform will-change-opacity origin-top transform-gpu outline-none bg-[#f4f6fc] text-slate-800 relative overflow-clip"
        >
          {/* Subtle MeshGridBackground for Light mode */}
          <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
            <MeshGridBackground />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            {/* R1: Hero Banner bọc trong motion.div */}
            <motion.div 
              variants={heroVariants}
              className="relative p-5 sm:p-10 rounded-2xl border overflow-hidden mb-6 sm:mb-12 shadow-sm will-change-[transform,opacity] translate-z-0 bg-white"
              style={{
                background: `linear-gradient(135deg, ${category ? `${category.color}14` : 'rgba(99, 102, 241, 0.08)'} 0%, #ffffff 100%)`,
                borderColor: category ? `${category.color}25` : 'rgba(99, 102, 241, 0.15)'
              }}
            >
              {/* Dynamic Ambient Background Glow */}
              <div 
                className="absolute -right-20 -top-20 w-64 h-64 rounded-full blur-[80px] opacity-15 pointer-events-none"
                style={{
                  backgroundColor: category ? category.color : 'rgba(99, 102, 241, 0.5)'
                }}
              />

              <div className="relative z-10">
                {/* Breadcrumb inside hero for cleaner layout */}
                <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 sm:mb-6 flex-wrap font-mono select-none">
                  <Link
                    href="/skills"
                    onClick={(e) => navigateTo(e, "/skills")}
                    className="hover:text-indigo-600 no-underline transition-colors"
                  >
                    Skills
                  </Link>
                  <span>/</span>
                  {category && (
                    <>
                      <Link
                        href={`/skills?category=${category.id}`}
                        onClick={(e) => navigateTo(e, `/skills?category=${category.id}`)}
                        className="hover:text-indigo-600 no-underline transition-colors"
                      >
                        {category.icon} {category.label}
                      </Link>
                      <span>/</span>
                    </>
                  )}
                  <span className="text-slate-800 font-medium">
                    {formatCommand(skill.command, skill.slug)}
                  </span>
                </nav>

                <div className="flex items-start justify-between flex-wrap gap-3 mb-3 sm:mb-4">
                  <div className="space-y-2">
                    <h1
                      className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight break-all flex items-center gap-3 flex-wrap"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      <span 
                        className="gradient-text font-bold"
                        style={{
                          backgroundImage: `linear-gradient(135deg, #1e293b 0%, ${category ? category.color : 'rgba(99, 102, 241, 1)'} 100%)`
                        }}
                      >
                        {formatCommand(skill.command, skill.slug)}
                      </span>
                    </h1>
                  </div>

                </div>



                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl font-sans">
                  {skill.description}
                </p>



                <div className="flex items-center gap-4 flex-wrap mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-slate-100 select-none">
                  {skill.sourceUrl && (
                    <a
                      href={skill.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] py-1.5 px-3.5 flex items-center gap-1.5 no-underline hover:scale-102 active:scale-98 bg-white border border-slate-200 text-slate-600 rounded-full font-sans font-medium hover:text-indigo-600 hover:border-indigo-200 hover:bg-slate-50 transition-all shadow-sm"
                    >
                      <ExternalLink size={12} />
                      {t("detail.viewSource")}
                    </a>
                  )}
                  <div className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-muted)] font-mono">
                    <Calendar size={12} />
                    <span>{t("detail.lastVerified")} {formatDate(skill.lastVerified, language)}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content & TOC Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
              {/* Table of Contents Sidebar - Only on Desktop */}
              <motion.aside
                variants={tocVariants}
                className="hidden lg:block lg:col-span-3 sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-6 relative will-change-[transform,opacity] translate-z-0 transform-gpu translate-x-0"
              >
                {/* Glowing Cyberpunk Scroll Progress Line */}
                <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-slate-200/60 rounded-full overflow-hidden">
                  <motion.div
                    className="w-full origin-top h-full bg-gradient-to-b from-indigo-500 to-purple-600 shadow-[0_0_8px_rgba(99,102,241,0.2)]"
                    style={{ scaleY }}
                  />
                </div>

                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  {t("detail.toc")}
                </div>
                {headings.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">{t("detail.noToc")}</p>
                ) : (
                  <ul className="space-y-2 relative">
                    {headings.map((h) => (
                      <li key={h.id} className="relative py-1" style={{ paddingLeft: h.level === 3 ? "1rem" : "0px" }}>
                        <a
                          href={`#${h.id}`}
                          onClick={(e) => handleScrollTo(e, h.id)}
                          title={h.text}
                          className={cn(
                            "flex items-center gap-2 text-xs py-1 transition-all duration-300 relative z-10 no-underline pl-3 w-full",
                            activeId === h.id
                              ? "font-semibold"
                              : "text-slate-500 hover:text-slate-900"
                          )}
                          style={{
                            color: activeId === h.id ? (category?.color || '#6366f1') : undefined
                          }}
                          aria-current={activeId === h.id ? "location" : undefined}
                        >
                          {h.level === 3 ? (
                            <ChevronRight size={10} className="shrink-0 text-zinc-500/60" aria-hidden="true" />
                          ) : (
                            <span aria-hidden="true">{getHeadingIcon(h.text)}</span>
                          )}
                          <span className="truncate block flex-1 pr-1 line-clamp-1">{h.text}</span>
                        </a>
                        {activeId === h.id && (
                          <motion.div
                            layoutId="activeTOC"
                            className="absolute inset-y-0 left-0 right-0 rounded-r-md -z-10"
                            style={{
                              backgroundColor: category ? `${category.color}0c` : 'rgba(99, 102, 241, 0.05)',
                              borderLeft: `2px solid ${category?.color || '#6366f1'}`
                            }}
                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.aside>

              {/* Main content pane */}
              <motion.div
                variants={contentVariants}
                className="lg:col-span-9 w-full will-change-[transform,opacity] translate-z-0 transform-gpu"
              >


                <MarkdownContent ref={setContainerRef} htmlContent={htmlContent} />
              </motion.div>
            </div>

            {/* Related Skills */}
            {relatedSkills.length > 0 && (
              <motion.div
                initial="initial"
                whileInView="whileInView"
                viewport={scrolledViewport}
                variants={scrolledFadeInVariants}
                className="mt-16 pt-8 border-t border-slate-200 will-change-[transform,opacity] translate-z-0 transform-gpu"
              >
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800">
                  {t("detail.relatedSkills")}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedSkills.map((rs) => (
                    <HologramCard
                      key={rs.slug}
                      href={`/skills/${rs.slug}`}
                      className="relative block"
                      id={`related-${rs.slug}`}
                      onClick={(e) => navigateTo(e, `/skills/${rs.slug}`)}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="font-mono text-sm font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:brightness-110 transition-colors duration-200">{formatCommand(rs.command, rs.slug)}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 transition-colors duration-200">{rs.description}</p>
                    </HologramCard>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Prev / Next Navigation */}
            <Suspense fallback={
              <div className="mt-16 pt-8 border-t border-slate-200 h-24 flex items-center justify-center text-xs font-mono text-slate-400 bg-white rounded-2xl shadow-sm border border-slate-100">
                Loading navigation...
              </div>
            }>
              <ClientNavigationController
                slug={slug}
                allSkills={allSkills}
                rawPrevSkill={prevSkill}
                rawNextSkill={nextSkill}
                navigateTo={navigateTo}
              />
            </Suspense>
          </div>
        </motion.main>
      </AnimatePresence>

      {/* Floating Back to Top FAB Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-border-accent)] text-[var(--color-accent-primary)] shadow-[0_0_15px_rgba(167,139,250,0.3)] hover:shadow-[0_0_25px_rgba(167,139,250,0.5)] hover:bg-[var(--color-bg-card-hover)] transition-all cursor-pointer z-50 flex items-center justify-center hover:scale-105 active:scale-95 group"
            aria-label={t("detail.scrollTop")}
            title={t("detail.scrollTop")}
          >
            <ArrowUp size={18} className="group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}


interface ClientNavigationControllerProps {
  slug: string;
  allSkills: Skill[];
  rawPrevSkill: Skill | null;
  rawNextSkill: Skill | null;
  navigateTo: (e: React.MouseEvent<HTMLElement> | null, href: string) => void;
}

function ClientNavigationController({
  slug,
  allSkills,
  rawPrevSkill,
  rawNextSkill,
  navigateTo,
}: ClientNavigationControllerProps): React.ReactElement {
  const searchParams = useSearchParams();
  const providerFilter = searchParams.get("provider");
  const categoryFilter = searchParams.get("category");
  const searchFilter = searchParams.get("q");

  const filteredList = useMemo(() => {
    if (!allSkills || allSkills.length === 0) return null;
    if (!providerFilter && !categoryFilter && !searchFilter) {
      return null;
    }

    let result = allSkills;
    if (providerFilter) {
      result = result.filter((s) => s.provider === providerFilter);
    }
    if (categoryFilter) {
      result = result.filter((s) => s.category === categoryFilter);
    }
    if (searchFilter && searchFilter.trim()) {
      const fuse = new Fuse(result, {
        keys: [
          { name: "title", weight: 0.4 },
          { name: "command", weight: 0.3 },
          { name: "description", weight: 0.2 },
          { name: "tags", weight: 0.1 },
        ],
        threshold: 0.35,
      });
      result = fuse.search(searchFilter.trim()).map((r) => r.item);
    }
    return result;
  }, [allSkills, providerFilter, categoryFilter, searchFilter]);

  const { prev, next } = useMemo(() => {
    if (filteredList === null) {
      return { prev: rawPrevSkill, next: rawNextSkill };
    }
    const idx = filteredList.findIndex((s) => s.slug === slug);
    if (idx === -1) {
      return { prev: null, next: null };
    }
    const p = idx > 0 ? filteredList[idx - 1] : null;
    const n = idx < filteredList.length - 1 ? filteredList[idx + 1] : null;
    return { prev: p, next: n };
  }, [filteredList, slug, rawPrevSkill, rawNextSkill]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          (activeEl as HTMLElement).isContentEditable)
      ) {
        return;
      }

      const currentQuery = searchParams.toString();
      const querySuffix = currentQuery ? `?${currentQuery}` : "";

      if (e.key === "ArrowLeft" && prev) {
        navigateTo(null, `/skills/${prev.slug}${querySuffix}`);
      } else if (e.key === "ArrowRight" && next) {
        navigateTo(null, `/skills/${next.slug}${querySuffix}`);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [prev, next, navigateTo, searchParams]);

  const currentQuery = searchParams.toString();
  const querySuffix = currentQuery ? `?${currentQuery}` : "";

  return (
    <motion.div
      initial="initial"
      whileInView="whileInView"
      viewport={scrolledViewport}
      variants={scrolledFadeInVariants}
      className={cn(
        "mt-16 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 select-none will-change-[transform,opacity] translate-z-0 transform-gpu",
        !prev && "max-sm:hidden"
      )}
    >
      {prev ? (
        <ElasticPaginationLink
          href={`/skills/${prev.slug}${querySuffix}`}
          isNext={false}
          skill={prev}
          onClick={(e) => navigateTo(e, `/skills/${prev.slug}${querySuffix}`)}
        />
      ) : (
        <div className="hidden sm:block" />
      )}
      {next ? (
        <ElasticPaginationLink
          href={`/skills/${next.slug}${querySuffix}`}
          isNext={true}
          skill={next}
          onClick={(e) => navigateTo(e, `/skills/${next.slug}${querySuffix}`)}
        />
      ) : (
        <div className="hidden sm:block" />
      )}
    </motion.div>
  );
}

// R3: Component phụ của Related Card với hiệu ứng hologram bắt điểm chuột hiệu năng cao
function HologramCard({ children, href, className, id, onClick }: { children: React.ReactNode; href: string; className?: string; id?: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);

  function handleMouseEnter(e: React.MouseEvent<HTMLAnchorElement>) {
    rectRef.current = e.currentTarget.getBoundingClientRect();
  }

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!rectRef.current) {
      rectRef.current = e.currentTarget.getBoundingClientRect();
    }
    
    const { left, top } = rectRef.current;
    const x = e.clientX - left;
    const y = e.clientY - top;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    
    rafRef.current = requestAnimationFrame(() => {
      mouseX.set(x);
      mouseY.set(y);
    });
  }

  function handleMouseLeave() {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }

  return (
    <Link 
      href={href} 
      id={id}
      onClick={onClick}
      className={cn("group relative rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50/50 p-5 sm:p-6 overflow-hidden block no-underline will-change-transform hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 shadow-sm", className)} 
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Soft Light Overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.04),
              transparent 80%
            )
          `
        }}
      />
      {/* Hologram Border Light */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 rounded-2xl"
        style={{
          padding: "1.5px",
          background: useMotionTemplate`
            radial-gradient(
              160px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.25) 0%,
              rgba(167, 139, 250, 0.15) 50%,
              transparent 80%
            )
          `,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
        } as MotionStyle}
      />
      {children}
    </Link>
  );
}

const MotionLink = motion(Link);

// R3: Component phụ Pagination với hoạt ảnh Elastic Slide/Gradient
function ElasticPaginationLink({ href, isNext, skill, onClick }: { href: string; isNext: boolean; skill: Skill; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const { t } = useLanguage();
  const containerVariants: Variants = {
    initial: {},
    hover: {}
  };

  const elasticBgVariants: Variants = {
    initial: { scaleX: 0, opacity: 0 },
    hover: {
      scaleX: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 220, damping: 18 }
    }
  };

  return (
    <MotionLink
      href={href}
      onClick={onClick}
      initial="initial"
      whileHover="hover"
      variants={containerVariants}
      className={cn(
        "bg-white border border-slate-200 p-5 rounded-2xl no-underline group flex flex-col gap-1 relative overflow-hidden transition-all duration-300 will-change-transform transform-gpu shadow-sm active:scale-[0.98]",
        isNext ? "sm:items-end sm:text-right items-start text-left max-sm:hidden" : "items-start text-left"
      )}
    >
      {/* Elastic background slide-out đồng bộ thông qua Variant Orchestration */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-indigo-50/80 to-indigo-50/30 -z-10"
        variants={elasticBgVariants}
        style={{ originX: isNext ? 1 : 0 }}
      />

      <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 uppercase flex items-center gap-1 group-hover:text-indigo-600 transition-colors relative z-10">
        {!isNext && <ArrowLeft size={10} aria-hidden="true" />}
        {isNext ? t("detail.nextSkill") : t("detail.prevSkill")}
        {isNext && <ArrowRight size={10} aria-hidden="true" />}
      </span>
      <span className="text-base font-bold text-slate-800 font-mono group-hover:text-indigo-600 transition-colors mt-1 relative z-10">
        {skill.command}
      </span>
      <span className="text-xs text-slate-500 font-sans line-clamp-1 mt-0.5 relative z-10 group-hover:text-slate-700">
        {skill.oneLiner}
      </span>
    </MotionLink>
  );
}


const MarkdownContent = memo(
  forwardRef<HTMLDivElement, { htmlContent: string }>(({ htmlContent }, ref) => {
    {/* SECURITY NOTE: htmlContent is generated by parseMarkdownToHtml in src/lib/markdown.ts
        which explicitly escapes HTML characters (<, >, &) and blocks dangerous protocols
        (javascript:, data:, vbscript:) in links to prevent Cross-Site Scripting (XSS). */}
    return <div ref={ref} className="skill-content" dangerouslySetInnerHTML={{ __html: htmlContent }} />;
  })
);
MarkdownContent.displayName = "MarkdownContent";
