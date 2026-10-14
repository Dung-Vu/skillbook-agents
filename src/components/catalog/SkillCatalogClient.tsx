"use client";

import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import Fuse from "fuse.js";
import { cn } from "@/lib/utils";
import {
  Skill,
  CategoryId,
} from "@/types/skill";
import { CATEGORIES } from "@/lib/categories";
import { TahoeBackground } from "@/components/ui/TahoeBackground";
import { useTransitionNavigator } from "@/hooks/useTransitionNavigator";
import { useLanguage } from "@/context/LanguageContext";
import { TranslationKey } from "@/lib/translations";
import { DisplayCards, DisplayCardProps } from "@/components/ui/display-cards";

interface SkillCatalogClientProps {
  skills: Skill[];
  categoryCountMap: Record<string, number>;
}

export function SkillCatalogClient({
  skills = [],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  categoryCountMap = {},
}: SkillCatalogClientProps): React.ReactElement {
  const searchParams = useSearchParams();
  const router = useRouter();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [searchVal, setSearchVal] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [activeProvider, setActiveProvider] = useState<"antigravity" | "minimax" | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 3;

  useEffect(() => {
    queueMicrotask(() => {
      setCurrentPage(1);
    });
  }, [activeCategory, activeProvider, searchQuery]);

  // Sync URL query params with state on mount & handle focusSearch
  useEffect(() => {
    const providerParam = searchParams.get("provider");
    const categoryParam = searchParams.get("category");

    queueMicrotask(() => {
      if (providerParam === "antigravity" || providerParam === "minimax") {
        setActiveProvider(providerParam);
      }
      if (categoryParam) {
        const isValidCategory = Object.values(CATEGORIES).some((cat) => cat.id === categoryParam);
        if (isValidCategory) {
          setActiveCategory(categoryParam as CategoryId);
        }
      }
    });

    if (searchParams.get("focusSearch") === "true") {
      const timer = setTimeout(() => {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  // Update URL query params when state changes
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("focusSearch");

    if (activeProvider) {
      params.set("provider", activeProvider);
    } else {
      params.delete("provider");
    }

    if (activeCategory) {
      params.set("category", activeCategory);
    } else {
      params.delete("category");
    }

    const newSearch = params.toString();
    const currentSearch = searchParams.toString();

    if (newSearch !== currentSearch && typeof window !== "undefined") {
      router.replace(`/skills${newSearch ? `?${newSearch}` : ""}`, { scroll: false });
    }
  }, [activeProvider, activeCategory, searchParams, router]);

  const [isMobile, setIsMobile] = useState(false);
  const { language, t } = useLanguage();

  const localizedSkills = useMemo(() => {
    return skills.map((s) => {
      if (language === "en" && s.en) {
        return {
          ...s,
          title: s.en.title || s.title,
          description: s.en.description || s.description,
          oneLiner: s.en.oneLiner || s.oneLiner,
        };
      }
      return s;
    });
  }, [skills, language]);

  const currentCategoryCountMap = useMemo(() => {
    const counts: Record<string, number> = {};
    const filteredByProvider = activeProvider
      ? localizedSkills.filter((s) => s.provider === activeProvider)
      : localizedSkills;
    filteredByProvider.forEach((skill) => {
      counts[skill.category] = (counts[skill.category] || 0) + 1;
    });
    return counts;
  }, [localizedSkills, activeProvider]);

  const providerFilteredSkillsCount = useMemo(() => {
    if (!activeProvider) return localizedSkills.length;
    return localizedSkills.filter((s) => s.provider === activeProvider).length;
  }, [localizedSkills, activeProvider]);

  useEffect(() => {
    const checkMobile = (): void => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchVal);
    }, 200);
    return () => clearTimeout(timer);
  }, [searchVal]);

  const sortedCategories = useMemo(
    () =>
      Object.values(CATEGORIES)
        .filter((cat) => (currentCategoryCountMap[cat.id] || 0) > 0)
        .sort((a, b) => a.order - b.order),
    [currentCategoryCountMap]
  );

  const categoryScopedSkills = useMemo(() => {
    let result = localizedSkills || [];
    if (activeCategory) {
      result = result.filter((s) => s.category === activeCategory);
    }
    if (activeProvider) {
      result = result.filter((s) => s.provider === activeProvider);
    }
    return result;
  }, [localizedSkills, activeCategory, activeProvider]);

  const scopedFuse = useMemo(() => {
    return new Fuse(categoryScopedSkills, {
      keys: [
        { name: "title", weight: 0.4 },
        { name: "command", weight: 0.3 },
        { name: "description", weight: 0.2 },
        { name: "tags", weight: 0.1 },
      ],
      threshold: 0.35,
    });
  }, [categoryScopedSkills]);

  const filteredSkills = useMemo(() => {
    if (!searchQuery.trim()) {
      return categoryScopedSkills;
    }
    const searchResults = scopedFuse.search(searchQuery);
    return searchResults.map((r) => r.item);
  }, [categoryScopedSkills, scopedFuse, searchQuery]);

  const filteredTotal = categoryScopedSkills.length;

  const handleCategoryClick = useCallback((categoryId: CategoryId | null): void => {
    setActiveCategory((prev) => (prev === categoryId ? null : categoryId));
  }, []);

  const clearFilters = useCallback((): void => {
    setSearchVal("");
    setSearchQuery("");
    setActiveCategory(null);
    setActiveProvider(null);
  }, []);

  const hasFilters = useMemo(() => {
    return !!(searchVal || activeCategory || activeProvider);
  }, [searchVal, activeCategory, activeProvider]);

  const { isExiting, navigateTo } = useTransitionNavigator();

  const currentQueryString = useMemo(() => {
    const params = new URLSearchParams();
    if (activeProvider) {
      params.set("provider", activeProvider);
    }
    if (activeCategory) {
      params.set("category", activeCategory);
    }
    if (searchQuery.trim()) {
      params.set("q", searchQuery.trim());
    }
    return params.toString();
  }, [activeProvider, activeCategory, searchQuery]);

  const totalPages = Math.ceil(filteredSkills.length / pageSize);
  const activePage = Math.min(currentPage, Math.max(1, totalPages));

  const paginatedSkills = useMemo(() => {
    const start = (activePage - 1) * pageSize;
    return filteredSkills.slice(start, start + pageSize);
  }, [filteredSkills, activePage, pageSize]);

  const displayCardsProps = useMemo<DisplayCardProps[]>(() => {
    return paginatedSkills.map((skill) => {
      const detailHref = currentQueryString
        ? `/skills/${skill.slug}?${currentQueryString}`
        : `/skills/${skill.slug}`;

      return {
        id: `skill-${skill.slug}`,
        slug: skill.slug,
        title: skill.title,
        description: skill.oneLiner || skill.description,
        date: skill.lastVerified,
        icon: CATEGORIES[skill.category as CategoryId]?.icon || "🧩",
        href: detailHref,
        onClick: (e: React.MouseEvent<HTMLAnchorElement | HTMLDivElement>) => {
          navigateTo(e as React.MouseEvent<HTMLAnchorElement>, detailHref);
        },
      };
    });
  }, [paginatedSkills, currentQueryString, navigateTo]);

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

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="min-h-screen pt-28 bg-transparent text-slate-100 relative overflow-hidden pb-20 transition-colors duration-300">
      <TahoeBackground />

      {/* Premium Ambient Background Aurora/Glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] animate-pulse" style={{ animationDuration: "12s" }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[120px] animate-pulse" style={{ animationDuration: "16s" }} />
        {/* Subtle grid lines for high tech coding aesthetic */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} 
        />
      </div>

      <motion.div
        variants={{
          initial: { opacity: 1, scale: 1, filter: "blur(0px)" },
          animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
          exit: {
            opacity: 0,
            scale: 0.97,
            filter: "blur(4px)",
            transition: { duration: 0.3, ease: "easeInOut" }
          }
        }}
        initial="initial"
        animate={isExiting ? "exit" : "animate"}
        className="will-change-transform will-change-opacity origin-top transform-gpu relative z-10"
      >
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          
          {/* Header Title Section (Premium Mirror Glass Console) */}
          <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] text-center space-y-4 relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-tr before:from-white/5 before:to-transparent before:pointer-events-none transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04]">
            <h1 className="text-3xl sm:text-4xl font-black tracking-wider bg-gradient-to-r from-teal-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent uppercase font-mono drop-shadow-[0_2px_10px_rgba(99,102,241,0.25)]">
              {t("catalog.title") || "Skillbook Agents"}
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-300 max-w-md mx-auto leading-relaxed font-mono tracking-wide opacity-80">
              {t("catalog.subtitle") || "Khám phá bộ sưu tập kỹ năng chuyên biệt cho AI Agents — được phân loại, kiểm chứng và giải thích chi tiết bằng mã nguồn."}
            </p>
          </div>

          {/* Interactive Search Console */}
          <div className="max-w-md mx-auto w-full relative z-20">
            <form role="search" onSubmit={(e) => e.preventDefault()} className="relative flex items-center bg-white/[0.03] border border-white/10 focus-within:border-teal-400/50 focus-within:shadow-[0_0_25px_rgba(45,212,191,0.2)] focus-within:bg-white/[0.08] backdrop-blur-xl transition-all duration-300 rounded-full w-full px-4 py-2.5">
              <label htmlFor="skill-search" className="sr-only">{t("nav.search")}</label>
              <Search size={16} className="text-slate-400 mr-3" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder={isMobile ? t("catalog.mobileSearchPlaceholder") : t("catalog.searchPlaceholder")}
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full bg-transparent border-none text-slate-100 placeholder:text-slate-500 outline-none text-xs font-mono"
                id="skill-search"
              />
              
              {/* Status Badge */}
              <div className="absolute right-3 font-mono text-[9px] font-bold px-2 py-0.5 rounded bg-white/5 border border-white/10 select-none pointer-events-none flex items-center gap-1.5">
                <span className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  searchVal ? "bg-indigo-400 animate-pulse" : "bg-emerald-400"
                )} aria-hidden="true" />
                <span className="text-slate-400">
                  {searchVal ? `FOUND: ${filteredSkills.length}` : `TOTAL: ${filteredTotal}`}
                </span>
              </div>
            </form>
          </div>

          {/* Filter Pills Hub */}
          <div className="space-y-4">
            {/* Category selection bar */}
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto z-20">
              <button
                onClick={() => handleCategoryClick(null)}
                className={cn(
                  "chip px-4 py-1.5 rounded-full font-mono text-[10px] sm:text-xs border transition-all duration-200 cursor-pointer shadow-sm active:scale-95",
                  !activeCategory
                    ? "bg-teal-500/20 border-teal-400 text-teal-200 font-bold shadow-[0_0_15px_rgba(45,212,191,0.25)] backdrop-blur-xl"
                    : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:border-white/20 hover:text-white backdrop-blur-md"
                )}
              >
                {t("catalog.allDocs") || "Tất cả"} ({providerFilteredSkillsCount})
              </button>

              {sortedCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id)}
                    className={cn(
                      "chip px-4 py-1.5 rounded-full font-mono text-[10px] sm:text-xs border transition-all duration-200 cursor-pointer shadow-sm active:scale-95",
                      isActive
                        ? "bg-teal-500/20 border-teal-400 text-teal-200 font-bold shadow-[0_0_15px_rgba(45,212,191,0.25)] backdrop-blur-xl"
                        : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:border-white/20 hover:text-white backdrop-blur-md"
                    )}
                  >
                    <span>{cat.icon} {t(("category." + cat.id) as TranslationKey) || cat.label}</span>
                    <span className="ml-1.5 opacity-60 font-semibold">({currentCategoryCountMap[cat.id] || 0})</span>
                  </button>
                );
              })}
            </div>

            {/* Source/Engine Selector */}
            {(() => {
              const antigravityCount = localizedSkills.filter(s => s.provider === "antigravity").length;
              const minimaxCount = localizedSkills.filter(s => s.provider === "minimax").length;
              if (antigravityCount === 0 && minimaxCount === 0) return null;
              return (
                <div className="flex justify-center gap-3">
                  {antigravityCount > 0 && (
                    <button
                      onClick={() => setActiveProvider(prev => prev === "antigravity" ? null : "antigravity")}
                      className={cn(
                        "text-[9px] font-mono px-3 py-1.5 rounded-full border cursor-pointer transition-all duration-150 flex items-center gap-2",
                        activeProvider === "antigravity"
                          ? "bg-teal-500/20 border-teal-400 text-teal-200 font-bold shadow-[0_0_15px_rgba(45,212,191,0.25)] backdrop-blur-xl"
                          : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:text-white backdrop-blur-md"
                      )}
                    >
                      <Filter size={10} />
                      <span>{t("nav.antigravity")} ({antigravityCount})</span>
                    </button>
                  )}
                  {minimaxCount > 0 && (
                    <button
                      onClick={() => setActiveProvider(prev => prev === "minimax" ? null : "minimax")}
                      className={cn(
                        "text-[9px] font-mono px-3 py-1.5 rounded-full border cursor-pointer transition-all duration-150 flex items-center gap-2",
                        activeProvider === "minimax"
                          ? "bg-teal-500/20 border-teal-400 text-teal-200 font-bold shadow-[0_0_15px_rgba(45,212,191,0.25)] backdrop-blur-xl"
                          : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:text-white backdrop-blur-md"
                      )}
                    >
                      <Filter size={10} />
                      <span>{t("nav.minimax")} ({minimaxCount})</span>
                    </button>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Clean active filters indicator */}
          {hasFilters && (
            <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-slate-500">
              <span>{t("catalog.activeFilters") || "Đang lọc:"}</span>
              <button
                onClick={clearFilters}
                className="text-indigo-400 hover:underline border-none bg-transparent cursor-pointer font-bold"
              >
                {t("catalog.clearFilters") || "[Xóa bộ lọc]"}
              </button>
            </div>
          )}

          {/* Central Main Stage: 3D Stacked Cards display with flanking Navigation Buttons */}
          <div className="relative w-full min-h-[350px] flex items-center justify-between select-none">
            {filteredSkills.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md max-w-sm mx-auto shadow-xl w-full"
              >
                <div className="mb-4 p-4 rounded-full bg-red-500/10 text-red-400 border border-red-500/10">
                  <Search size={24} />
                </div>
                <h3 className="text-sm font-bold font-mono text-slate-200 mb-1">
                  {t("catalog.noSkills") || "Không tìm thấy kỹ năng"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 max-w-xs leading-relaxed font-mono">
                  {t("catalog.noSkillsDesc") || "Vui lòng thử lại với từ khóa hoặc danh mục khác."}
                </p>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-[1.02] text-white transition-all duration-150 cursor-pointer shadow-lg"
                >
                  {t("catalog.clearSearchFilters") || "Đặt lại bộ lọc"}
                </button>
              </motion.div>
            ) : (
              <>
                {/* Flanking Left Navigation Button */}
                <div className="hidden sm:block shrink-0">
                  <button
                    onClick={handlePrevPage}
                    disabled={activePage === 1}
                    aria-label="Previous Page"
                    className={cn(
                      "w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer backdrop-blur-xl shadow-md active:scale-90",
                      activePage === 1
                        ? "bg-white/5 border-white/5 text-slate-600 cursor-not-allowed"
                        : "bg-white/[0.03] border-white/10 text-slate-200 hover:bg-white/[0.1] hover:border-white/30 hover:text-white backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(99,102,241,0.15)]"
                    )}
                  >
                    <ChevronLeft size={20} />
                  </button>
                </div>

                {/* Main Card Stage */}
                <div className="flex-1 max-w-[22rem] mx-auto relative h-[250px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePage}
                      initial={{ opacity: 0, x: 30, rotate: -2 }}
                      animate={{ opacity: 1, x: 0, rotate: 0 }}
                      exit={{ opacity: 0, x: -30, rotate: 2 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="w-full h-full absolute inset-0 flex items-center justify-center"
                    >
                      <DisplayCards cards={displayCardsProps} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Flanking Right Navigation Button */}
                <div className="hidden sm:block shrink-0">
                  <button
                    onClick={handleNextPage}
                    disabled={activePage === totalPages}
                    aria-label="Next Page"
                    className={cn(
                      "w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer backdrop-blur-xl shadow-md active:scale-90",
                      activePage === totalPages
                        ? "bg-white/5 border-white/5 text-slate-600 cursor-not-allowed"
                        : "bg-white/[0.03] border-white/10 text-slate-200 hover:bg-white/[0.1] hover:border-white/30 hover:text-white backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(99,102,241,0.15)]"
                    )}
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Compact Pagination and progress info for Mobile view and statistics */}
          {totalPages >= 1 && (
            <div className="space-y-4">
              {/* Mobile controls row */}
              <div className="flex sm:hidden items-center justify-between px-6 select-none font-mono text-xs">
                <button
                  onClick={handlePrevPage}
                  disabled={activePage === 1}
                  className={cn(
                    "px-4 py-2 rounded-full border cursor-pointer",
                    activePage === 1
                      ? "bg-white/5 border-white/5 text-slate-600 cursor-not-allowed"
                      : "bg-white/10 border-white/10 text-slate-200"
                  )}
                >
                  ← {t("catalog.prev" as TranslationKey) || "Trước"}
                </button>
                <span className="text-slate-400 font-bold">{activePage} / {totalPages}</span>
                <button
                  onClick={handleNextPage}
                  disabled={activePage === totalPages}
                  className={cn(
                    "px-4 py-2 rounded-full border cursor-pointer",
                    activePage === totalPages
                      ? "bg-white/5 border-white/5 text-slate-600 cursor-not-allowed"
                      : "bg-white/10 border-white/10 text-slate-200"
                  )}
                >
                  {t("catalog.next" as TranslationKey) || "Sau"} →
                </button>
              </div>

              {/* Progress status indicators (number buttons for E2E tests and premium page navigation) */}
              <div className="flex items-center justify-center gap-2 select-none">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  const isActive = pageNum === activePage;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={cn(
                        "w-7 h-7 rounded-lg border transition-all duration-150 flex items-center justify-center font-bold text-[11px] cursor-pointer",
                        isActive
                          ? "bg-indigo-50 border-teal-400 text-teal-200 shadow-[0_0_15px_rgba(45,212,191,0.3)] backdrop-blur-xl"
                          : "bg-white/[0.03] border-white/10 text-slate-400 hover:bg-white/[0.08] hover:text-white backdrop-blur-md"
                      )}
                      aria-label={`Go to page ${pageNum}`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              {/* Page Number statistics label */}
              <p className="text-center font-mono text-[10px] text-slate-500 select-none uppercase tracking-wider">
                Trang {activePage} / {totalPages} — {t("catalog.showingSkills" as TranslationKey) || "Đang hiển thị"} {paginatedSkills.length}/{filteredSkills.length} kỹ năng
              </p>
            </div>
          )}

        </div>
      </motion.div>

      {/* Embedding necessary style fixes. We removed all older overrides that borked card transforms. */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* Maintain absolute stack layout and allow card rotation/skew to rendering correctly */
        .skills-cards-container {
          perspective: 1000px;
        }

        /* Reset all global .skill-card styles from globals.css to let the inner card div control styling */
        .skill-card {
          display: block !important;
          background: transparent !important;
          border: none !important;
          padding: 0 !important;
          margin: 0 !important;
          box-shadow: none !important;
          transform: none !important;
          transition: none !important;
          gap: 0 !important;
          border-radius: 0 !important;
          width: auto !important;
          height: auto !important;
        }

        .skill-card:hover {
          background: transparent !important;
          border: none !important;
          transform: none !important;
          box-shadow: none !important;
        }
      `}} />
    </div>
  );
}
