"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useLocale } from "@/lib/locale";
import { catLabel, dimShort, type Artwork } from "@/lib/data";
import AddButton from "./AddButton";
import FavButton from "./FavButton";

type Props = {
  work: Artwork;
  size?: "lg" | "sm";
  aspect?: string;
  sizes?: string;
  showMeta?: boolean;
  bg?: string;
  priority?: boolean;
  className?: string;
};

export default function ArtworkCard({ work, size = "lg", aspect = "4 / 5", sizes = "(min-width: 1200px) 25vw, (min-width: 768px) 33vw, 50vw", showMeta = true, bg, priority, className = "" }: Props) {
  const { locale, t, price } = useLocale();
  const box = useRef<HTMLDivElement>(null);
  const lg = size === "lg";
  const tag = work.available ? catLabel(work.category, locale) : t.common.reserved;
  const href = `/oeuvres/${work.slug}`;
  return (
    <article data-card data-slug={work.slug} className={`group flex flex-col ${lg ? "gap-4" : "gap-2.5"} ${className}`}>
      <div
        ref={box}
        data-img-reveal
        className={`relative overflow-hidden bg-stone ${lg ? "rounded-[24px] md:rounded-[28px]" : "rounded-[20px]"}`}
        style={{ aspectRatio: aspect, ...(bg ? { ["--bg" as string]: bg } : {}) }}
      >
        <Link href={href} className="absolute inset-0 z-[1]" aria-label={`${t.common.seeWork} — ${work.title[locale]}`}>
          <Image
            src={work.image}
            alt={work.title[locale]}
            fill
            sizes={sizes}
            priority={priority}
            className={`zoom-img object-cover ${work.available ? "" : "opacity-55"}`}
          />
        </Link>
        <span className={`notch notch-tl ${lg ? "notch-sm" : "notch-sm"}`}>
          <span
            className={`inline-flex items-center rounded-full font-semibold ${lg ? "h-[30px] px-3 text-xs md:h-[34px] md:px-[13px]" : "h-[26px] px-2.5 text-[11px]"} ${
              work.available ? "bg-ink text-white" : "bg-white text-muted"
            }`}
          >
            {tag}
          </span>
        </span>
        <span className={`absolute z-[2] ${lg ? "right-3 top-3 md:right-3.5 md:top-3.5" : "right-2.5 top-2.5"}`}>
          <FavButton slug={work.slug} size={lg ? 40 : 34} />
        </span>
        <span className="notch notch-br notch-sm">
          <AddButton
            slug={work.slug}
            image={work.image}
            size={lg ? 44 : 36}
            disabled={!work.available}
            getRect={() => box.current?.getBoundingClientRect() ?? null}
          />
        </span>
      </div>
      <div className={`flex justify-between gap-3 ${lg ? "px-1" : "px-0.5"}`}>
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className={`font-semibold ${lg ? "text-[15px] md:text-lg" : "text-[15px]"}`}>
            <Link href={href} className="ulink">
              {work.title[locale]}
            </Link>
          </h3>
          {showMeta && (
            <span className={`truncate text-muted ${lg ? "text-xs md:text-sm" : "text-xs"}`}>
              {work.medium[locale]} · {dimShort(work.dimensions)}
            </span>
          )}
        </div>
        <span className={`whitespace-nowrap font-semibold ${lg ? "text-sm md:text-base" : "text-sm"}`}>{price(work.price)}</span>
      </div>
    </article>
  );
}
