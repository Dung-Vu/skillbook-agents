"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export interface DisplayCardProps {
  id?: string;
  slug?: string;
  className?: string;
  innerClassName?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  date?: string;
  iconClassName?: string;
  titleClassName?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLDivElement>) => void;
}

export function DisplayCard({
  className,
  innerClassName,
  icon = <Sparkles className="size-4 text-blue-300" />,
  title = "Featured",
  description = "Discover amazing content",
  date = "Just now",
  iconClassName = "text-blue-500",
  titleClassName = "text-blue-500",
  id,
  href,
  onClick,
}: DisplayCardProps) {
  const finalId = id || (href?.split("/").pop() ? `skill-${href.split("/").pop()}` : undefined);

  // The actual card visual styles - Premium Glassmorphism with deep opacity and strong blur to block text overlap visibility
  const baseCardStyles = "relative flex h-36 w-[22rem] -skew-y-[8deg] select-none flex-col justify-between rounded-xl border-2 bg-[#0c0926]/96 backdrop-blur-2xl px-4 py-3 transition-all duration-500 ease-out after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[20rem] after:bg-gradient-to-l after:from-background after:to-transparent after:content-[''] group-hover:border-white/20 [&>*]:flex [&>*]:items-center [&>*]:gap-2 text-slate-100 border-white/10 shadow-2xl shadow-black/80 transform-gpu";

  const cardInner = (
    <div className={cn(baseCardStyles, innerClassName)}>
      <div className="flex items-center gap-2">
        <span className={cn("relative inline-block rounded-full bg-blue-800 p-1 shrink-0", iconClassName)}>
          {icon}
        </span>
        <p className={cn("text-lg font-medium truncate", titleClassName)}>{title}</p>
      </div>
      <p className="whitespace-nowrap text-lg text-slate-200 overflow-hidden text-ellipsis max-w-[90%] z-10">{description}</p>
      <p className="text-muted-foreground text-xs">{date}</p>
    </div>
  );

  // The outer wrapper has the .skill-card class and layout positioning classes, acts as static hitbox with "group" class
  if (href) {
    return (
      <Link
        id={finalId}
        href={href}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        className={cn(
          "skill-card block no-underline focus:outline-none group",
          className
        )}
      >
        {cardInner}
      </Link>
    );
  }

  return (
    <div
      id={finalId}
      onClick={onClick as React.MouseEventHandler<HTMLDivElement>}
      className={cn(
        "skill-card cursor-pointer focus:outline-none group",
        className
      )}
      role="button"
      tabIndex={0}
    >
      {cardInner}
    </div>
  );
}

export interface DisplayCardsProps {
  cards?: DisplayCardProps[];
  className?: string;
}

export function DisplayCards({ cards, className }: DisplayCardsProps) {
  const defaultCards = [
    {
      className: "[grid-area:stack] z-30",
      innerClassName: "group-hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] group-hover:before:opacity-0 before:transition-opacity before:duration-700 group-hover:grayscale-0 before:left-0 before:top-0",
    },
    {
      className: "[grid-area:stack] z-20 translate-x-16 translate-y-10",
      innerClassName: "group-hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] group-hover:before:opacity-0 before:transition-opacity before:duration-700 group-hover:grayscale-0 before:left-0 before:top-0",
    },
    {
      className: "[grid-area:stack] z-10 translate-x-32 translate-y-20",
      innerClassName: "group-hover:translate-y-10",
    },
  ];

  const displayCards = cards || defaultCards;

  return (
    <div className={cn("grid [grid-template-areas:'stack'] place-items-center opacity-100 animate-in fade-in-0 duration-700 w-full min-h-[220px] relative pb-10", className)}>
      {displayCards.map((cardProps, index) => {
        let parentClass = cardProps.className || "";
        let childClass = cardProps.innerClassName || "";

        // Automatically inject stacking classes if custom cards are provided without custom stack layout classes
        if (cards && !parentClass.includes("[grid-area:stack]")) {
          if (index === 0) {
            parentClass = cn("[grid-area:stack] z-30", parentClass);
            childClass = cn(
              "group-hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] group-hover:before:opacity-0 before:transition-opacity before:duration-700 group-hover:grayscale-0 before:left-0 before:top-0",
              childClass
            );
          } else if (index === 1) {
            parentClass = cn("[grid-area:stack] z-20 translate-x-12 translate-y-8", parentClass);
            childClass = cn(
              "group-hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] group-hover:before:opacity-0 before:transition-opacity before:duration-700 group-hover:grayscale-0 before:left-0 before:top-0",
              childClass
            );
          } else {
            parentClass = cn("[grid-area:stack] z-10 translate-x-24 translate-y-16", parentClass);
            childClass = cn(
              "group-hover:translate-y-6",
              childClass
            );
          }
        }

        return <DisplayCard key={index} {...cardProps} className={parentClass} innerClassName={childClass} />;
      })}
    </div>
  );
}

export default DisplayCards;
