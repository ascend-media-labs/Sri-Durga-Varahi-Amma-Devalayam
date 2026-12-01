import { useState, type ReactNode } from "react";
import { Building2, CalendarDays, Clock, ExternalLink, Flame, Flower2, Gift, HeartHandshake, MapPin, MessageSquare, Phone, Play, Send, Sparkles, UtensilsCrossed, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useNav } from "@/lib/navContext";
import { useTempleStore } from "@/lib/templeStore";
import { TEMPLE_CONFIG } from "@/lib/constants/templeConfig";
import { InstagramIcon, WhatsAppIcon } from "./Footer";
import temple from "@/assets/hero-temple.jpg";
import goddess from "@/assets/hero-goddess.jpg";
import aarti from "@/assets/hero-aarti.jpg";
import prasadam from "@/assets/prasadam.jpg";
import navaratriBanner from "@/assets/navaratri-banner.jpg";
import varahiMain from "@/assets/hero-varahi-main.jpg";
import varahiGreen from "@/assets/hero-varahi-green.jpg";
import varahiVideo1 from "@/assets/varahi-video-1.jpg";
import varahiVideo2 from "@/assets/varahi-video-2.jpg";
import varahiVideo3 from "@/assets/varahi-video-3.jpg";
import varahiVideo4 from "@/assets/varahi-video-4.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import gallery9 from "@/assets/gallery-9.jpg";
import gallery10 from "@/assets/gallery-10.jpg";

export function SectionTitle({
  children,
  className = "mb-3 sm:mb-4",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "sm";
}) {
  return (
    <div className={`text-center ${className}`}>
      <Flower2 className={`mx-auto text-gold ${size === "sm" ? "h-5 w-5" : "h-6 w-6"}`} />
      <h2
        className={`mt-1 font-display font-bold text-primary ${
          size === "sm" ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
        }`}
      >
        {children}
      </h2>
      <div className="mx-auto mt-1.5 flex items-center justify-center gap-2">
        <span className={`h-px bg-gold ${size === "sm" ? "w-10" : "w-14"}`} />
        <span className={`rotate-45 bg-primary ${size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2"}`} />
        <span className={`h-px bg-gold ${size === "sm" ? "w-10" : "w-14"}`} />
      </div>
    </div>
  );
}

const videoReels = [
  {
    thumb: varahiVideo1,
    title: "Karthika Masam Kumkuma Pujas & Abhishekam",
    titleTe: "కార్తీక మాస విశేష కుంకుమ పూజలు & అభిషేకం",
  },
  {
    thumb: varahiVideo2,
    title: "Sri Durga Varahi Ammavaru Divine Darshanam",
    titleTe: "శ్రీ దుర్గా వారాహి అమ్మవారి దివ్య దర్శనం",
  },
  {
    thumb: varahiVideo3,
    title: "Pisini Temple Daily Sevas & Kumkuma Archana",
    titleTe: "పిసిని ఆలయ కుంకుమ పూజలు & విశేష సేవలు",
  },
  {
    thumb: varahiVideo4,
    title: "Sanctum Darshanam & Deeparadhana",
    titleTe: "గర్భాలయ దర్శనం & కార్తీక దీపారాధన",
  },
];

export function About() {
  const { t, lang } = useLang();
  return (
    <section id="about" className="kolam-bg py-5 md:py-6 border-b border-border/60 scroll-mt-24 sm:scroll-mt-28">
      <div className="mx-auto w-full max-w-[1920px] px-3.5 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-12 md:gap-8 lg:gap-12 xl:gap-16">
          {/* Left Column: Responsive Sacred Arch Image */}
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <div className="relative w-full max-w-[240px] sm:max-w-[270px] md:max-w-[290px] lg:max-w-[340px] xl:max-w-[380px]">
              <div className="absolute -inset-2 rounded-t-full border-2 border-gold/80 shadow-xs" />
              <img
                src={varahiMain}
                alt="Goddess Sri Durga Varahi"
                loading="lazy"
                width={600}
                height={750}
                className="relative aspect-[3.8/5] max-h-[340px] lg:max-h-[390px] xl:max-h-[440px] w-full rounded-t-full object-cover object-top shadow-temple"
              />
            </div>
          </div>

          {/* Right Column: Information & Points (Screen-fitted for all display sizes) */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-primary tracking-wide">
              {t.aboutTitle}
            </h2>
            <div className="my-2 sm:my-2.5 flex items-center gap-1.5">
              <span className="h-0.5 w-12 bg-gold" />
              <span className="h-1.5 w-1.5 rotate-45 bg-primary" />
              <span className="h-0.5 w-6 bg-gold/60" />
            </div>
            <p className="font-serif text-sm sm:text-base lg:text-lg leading-relaxed text-foreground/90 text-justify">
              {t.aboutText}
            </p>
            <ul className="mt-3.5 space-y-2 text-xs sm:text-sm lg:text-base font-medium text-foreground/85">
              {t.aboutPoints.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/15 text-gold shrink-0">
                    <Sparkles className="h-3 w-3" />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            {/* 4 Extracted Instagram Videos Showcase */}
            <div className="mt-4 pt-3.5 border-t border-gold/40">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="flex items-center gap-1.5 text-primary font-bold text-xs sm:text-sm">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-2xs">
                    <InstagramIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "te" ? "ఆలయ పూజా వీడియోలు (Videos) :" : "Temple Darshan Videos :"}</span>
                </span>
                <a
                  href={TEMPLE_CONFIG.INSTAGRAM_VIDEOS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] sm:text-xs font-bold text-primary hover:text-amber-700 flex items-center gap-1 group"
                  title="View all reels on Instagram"
                >
                  <span>{lang === "te" ? "ఇన్‌స్టాగ్రామ్‌లో చూడండి" : "View on Instagram"}</span>
                  <ExternalLink className="h-3 w-3 text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>

              {/* 4 Video Thumbnails Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                {videoReels.map((vid, idx) => (
                  <a
                    key={idx}
                    href={TEMPLE_CONFIG.INSTAGRAM_VIDEOS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block aspect-[3/4] overflow-hidden rounded-xl border border-gold/60 bg-black shadow-md transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:border-gold cursor-pointer"
                    title={lang === "te" ? `${vid.titleTe} - వీడియో చూడండి` : `${vid.title} - Watch Video`}
                  >
                    <img
                      src={vid.thumb}
                      alt={vid.title}
                      loading="lazy"
                      width={240}
                      height={320}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 group-hover:via-black/10 transition-colors" />

                    {/* Top Reel Badge */}
                    <div className="absolute top-1.5 right-1.5 flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-xs px-1.5 py-0.5 text-[8.5px] font-bold text-white shadow-xs">
                      <Play className="h-2 w-2 fill-white text-white" />
                      <span>Reel</span>
                    </div>

                    {/* Center Glowing Play Button */}
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-full bg-gold/90 text-maroon shadow-md transition-all duration-300 group-hover:scale-115 group-hover:bg-gold group-hover:shadow-[0_0_15px_rgba(234,179,8,0.7)]">
                        <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-maroon text-maroon ml-0.5" />
                      </span>
                    </div>

                    {/* Bottom Title Bar */}
                    <div className="absolute bottom-0 inset-x-0 p-1.5 sm:p-2 text-left leading-tight bg-gradient-to-t from-black/95 to-transparent">
                      <p className="text-[9.5px] sm:text-[10.5px] font-bold text-white line-clamp-2 drop-shadow-sm">
                        {lang === "te" ? vid.titleTe : vid.title}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Clickable URL */}
              <div className="mt-2.5 flex items-center gap-1.5 text-[11px] sm:text-xs">
                <span className="font-bold text-foreground/85 shrink-0">Videos :</span>
                <a
                  href={TEMPLE_CONFIG.INSTAGRAM_VIDEOS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-amber-700 underline decoration-gold/80 underline-offset-2 font-medium transition-colors break-all inline-flex items-center gap-1 group"
                >
                  <span>{TEMPLE_CONFIG.INSTAGRAM_VIDEOS_URL}</span>
                  <ExternalLink className="h-3 w-3 text-gold shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function History() {
  const { t, lang } = useLang();
  return (
    <section id="history" className="bg-secondary py-6 md:py-9 scroll-mt-24 sm:scroll-mt-28">
      <div className="mx-auto w-full max-w-[1920px] px-3.5 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <SectionTitle className="mb-2 sm:mb-3">{t.historyTitle}</SectionTitle>
        <p className="text-center font-serif text-xs sm:text-sm md:text-base text-primary/90 max-w-3xl mx-auto mb-6 sm:mb-8 font-medium">
          {t.historySubtitle}
        </p>

        {/* Sacred Narrative Parchment Card */}
        <div className="relative overflow-hidden rounded-2xl border-2 border-gold/70 bg-card p-5 sm:p-7 md:p-9 shadow-temple">
          {/* Subtle ॐ Watermark */}
          <span className="pointer-events-none absolute -bottom-10 -right-6 font-display text-9xl text-gold/5 select-none">
            ॐ
          </span>

          {/* Devotional Invocation Badge */}
          <div className="mb-5 sm:mb-6 flex flex-wrap items-center justify-center gap-2 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-4 py-1.5 text-xs sm:text-sm font-bold text-primary shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-gold animate-pulse" />
              <span>{lang === "te" ? "|| ॐ శ్రీ వారాహ్యై నమః ||" : "|| Om Sri Varahyai Namaha ||"}</span>
              <Sparkles className="h-3.5 w-3.5 text-gold animate-pulse" />
            </span>
          </div>

          {/* Full Narrative Paragraphs */}
          <div className="space-y-4 sm:space-y-4.5 text-sm sm:text-base md:text-[16.5px] font-serif leading-relaxed text-foreground/90 text-justify">
            {t.historyParagraphs.map((para, idx) => (
              <p key={idx} className="relative pl-3 sm:pl-4 border-l-2 border-gold/50 hover:border-primary transition-colors text-justify">
                {para}
              </p>
            ))}
          </div>

          {/* Sri Durga Varahi Ammavari Temple - Pisini */}
          <div className="mt-8 sm:mt-10 pt-7 sm:pt-9 border-t-2 border-gold/60">
            {/* Header Badge & Temple Name */}
            <div className="text-center mb-6 sm:mb-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <Flower2 className="h-3.5 w-3.5 text-gold" />
                <span>{lang === "te" ? "పిసిని దివ్యక్షేత్రం" : "Pisini Sacred Kshetram"}</span>
              </span>
              <h3 className="mt-2.5 font-display text-xl sm:text-2xl md:text-3xl font-bold text-primary">
                {t.pisiniTemple.templeName}
              </h3>
              <p className="mt-1 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground">
                <MapPin className="h-4 w-4 text-gold shrink-0" />
                <span>{t.pisiniTemple.location}</span>
              </p>
              <div className="mx-auto mt-2 flex items-center justify-center gap-2">
                <span className="h-px bg-gold/70 w-12" />
                <span className="rotate-45 bg-primary h-1.5 w-1.5" />
                <span className="h-px bg-gold/70 w-12" />
              </div>
            </div>

            {/* Temple History & Milestones */}
            <div className="mb-7 sm:mb-9">
              <div className="flex items-center gap-2 mb-3">
                <CalendarDays className="h-5 w-5 text-gold shrink-0" />
                <h4 className="font-display text-base sm:text-lg md:text-xl font-bold text-primary">
                  {t.pisiniTemple.historyHeading}
                </h4>
              </div>
              <p className="font-serif text-sm sm:text-base text-foreground/90 leading-relaxed mb-4 pl-3 border-l-2 border-gold/60 text-justify">
                {t.pisiniTemple.historyIntro}
              </p>
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {t.pisiniTemple.milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="temple-border rounded-xl bg-background/80 p-3.5 sm:p-4 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 border border-gold/40"
                  >
                    <span className="inline-block rounded-md bg-gold/20 border border-gold/50 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-primary mb-2">
                      {m.date}
                    </span>
                    <p className="font-display text-sm sm:text-[15px] font-bold text-primary mb-1">{m.title}</p>
                    <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed text-justify">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Divine Form of the Goddess */}
            <div className="mb-7 sm:mb-9 rounded-xl border border-gold/50 bg-gold/10 p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-2.5">
                <Sparkles className="h-5 w-5 text-gold shrink-0" />
                <h4 className="font-display text-base sm:text-lg font-bold text-primary">
                  {t.pisiniTemple.divineFormHeading}
                </h4>
              </div>
              <div className="space-y-2 font-serif text-sm sm:text-base text-foreground/90 leading-relaxed text-justify">
                {t.pisiniTemple.divineFormTexts.map((txt, idx) => (
                  <p key={idx} className="flex items-start gap-2">
                    <span className="text-gold text-base leading-none select-none mt-1">✦</span>
                    <span className="text-justify">{txt}</span>
                  </p>
                ))}
              </div>
            </div>

            {/* Blessings of Sri Ammavaru */}
            <div className="mb-7 sm:mb-9">
              <div className="flex items-center gap-2 mb-2">
                <Flower2 className="h-5 w-5 text-gold shrink-0" />
                <h4 className="font-display text-base sm:text-lg md:text-xl font-bold text-primary">
                  {t.pisiniTemple.blessingsHeading}
                </h4>
              </div>
              <p className="font-serif text-xs sm:text-sm text-foreground/80 mb-3.5">
                {t.pisiniTemple.blessingsIntro}
              </p>
              <div className="grid gap-2.5 sm:gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {t.pisiniTemple.blessingsList.map((blessing, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 rounded-lg border border-gold/40 bg-card p-2.5 sm:p-3 shadow-xs hover:border-gold hover:bg-gold/5 transition-colors"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/20 text-primary text-xs font-bold">
                      ✓
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-foreground/90">{blessing}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 font-serif text-xs sm:text-sm italic text-primary/90 font-medium">
                {t.pisiniTemple.blessingsOutro}
              </p>
            </div>

            {/* Two-Column Grid: Special Worship & Festivals + Temple Timings */}
            <div className="grid gap-5 md:grid-cols-2 mb-7 sm:mb-8">
              {/* Special Worship & Festivals */}
              <div className="rounded-xl border border-gold/50 bg-card p-4 sm:p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-2.5">
                  <CalendarDays className="h-5 w-5 text-gold shrink-0" />
                  <h4 className="font-display text-base sm:text-lg font-bold text-primary">
                    {t.pisiniTemple.worshipHeading}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-foreground/80 mb-2.5 font-medium">
                  {t.pisiniTemple.worshipIntro}
                </p>
                <div className="flex flex-wrap gap-2 mb-3.5">
                  {t.pisiniTemple.auspiciousDays.map((day, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-gold/60 bg-gold/15 px-3 py-1 text-xs font-bold text-primary shadow-2xs"
                    >
                      {day}
                    </span>
                  ))}
                </div>
                <div className="space-y-1.5 text-xs sm:text-sm text-foreground/85 leading-relaxed">
                  {t.pisiniTemple.worshipDetails.map((det, idx) => (
                    <p key={idx} className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>{det}</span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Temple Timings & Homam */}
              <div className="rounded-xl border border-gold/50 bg-card p-4 sm:p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <Clock className="h-5 w-5 text-gold shrink-0" />
                    <h4 className="font-display text-base sm:text-lg font-bold text-primary">
                      {t.pisiniTemple.timingsHeading}
                    </h4>
                  </div>
                  <div className="space-y-2.5 text-xs sm:text-sm text-foreground/85 leading-relaxed">
                    {t.pisiniTemple.timingsTexts.map((txt, idx) => (
                      <p key={idx} className="flex items-start gap-2">
                        <span className="text-gold font-bold mt-0.5">•</span>
                        <span>{txt}</span>
                      </p>
                    ))}
                  </div>
                </div>

                {/* Homam Schedule: Pournami & Amavasya */}
                <div className="mt-4 pt-3.5 border-t border-gold/40">
                  <div className="rounded-xl border border-gold/60 bg-gradient-to-r from-gold/15 via-gold/10 to-saffron/10 p-3 sm:p-3.5 shadow-2xs space-y-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <div className="grid h-6 w-6 sm:h-7 sm:w-7 place-items-center rounded-full bg-saffron text-primary-foreground shadow-xs shrink-0">
                          <Flame className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </div>
                        <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">
                          {t.pisiniTemple.homamHeading}
                        </span>
                        <span className="text-gold font-bold">→</span>
                        <span className="font-display text-xs sm:text-sm font-extrabold text-foreground">
                          {t.pisiniTemple.homamName}
                        </span>
                      </div>
                      {t.pisiniTemple.homamOccasion && (
                        <span className="inline-flex items-center gap-1 self-start sm:self-auto rounded-full bg-saffron/20 border border-saffron/40 px-2.5 py-0.5 text-[11px] sm:text-xs font-bold text-primary whitespace-nowrap">
                          <span>🔥</span>
                          <span>{t.pisiniTemple.homamOccasion}</span>
                        </span>
                      )}
                    </div>

                    {/* Clear Split Cards for Pournami vs Amavasya */}
                    <div className="grid gap-2 sm:grid-cols-2 pl-0 sm:pl-9">
                      <div className="rounded-lg border border-gold/50 bg-card/80 px-2.5 py-2 text-xs">
                        <div className="font-bold text-primary flex items-center gap-1">
                          <span>🌕</span>
                          <span>{lang === "te" ? "పౌర్ణమి" : "Pournami"}</span>
                        </div>
                        <p className="font-display font-bold text-foreground mt-0.5">
                          {lang === "te" ? "గణపతి మహా చండీ హోమం" : "Ganapati Maha Chandi Homam"}
                        </p>
                      </div>
                      <div className="rounded-lg border border-gold/50 bg-card/80 px-2.5 py-2 text-xs">
                        <div className="font-bold text-primary flex items-center gap-1">
                          <span>🌑</span>
                          <span>{lang === "te" ? "అమావాస్య" : "Amavasya"}</span>
                        </div>
                        <p className="font-display font-bold text-foreground mt-0.5">
                          {lang === "te" ? "ప్రత్యంగిరి హోమం" : "Prathyangari Homam"}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] text-foreground/90 leading-relaxed pl-1 sm:pl-9">
                      {t.pisiniTemple.homamDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sacred Temple Traditions & Development Sevas */}
            {t.pisiniTemple.traditionsList && (
              <div className="mb-7 sm:mb-9">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 mb-3.5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-gold shrink-0" />
                    <h4 className="font-display text-base sm:text-lg md:text-xl font-bold text-primary">
                      {t.pisiniTemple.traditionsHeading}
                    </h4>
                  </div>
                  <span className="text-xs text-muted-foreground font-serif">
                    {t.pisiniTemple.traditionsSubtitle}
                  </span>
                </div>

                <div className="grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {t.pisiniTemple.traditionsList.map((item, idx) => {
                    const icons = [
                      <Flame key="0" className="h-4.5 w-4.5 text-primary" />,
                      <Flower2 key="1" className="h-4.5 w-4.5 text-primary" />,
                      <HeartHandshake key="2" className="h-4.5 w-4.5 text-primary" />,
                      <UtensilsCrossed key="3" className="h-4.5 w-4.5 text-primary" />,
                      <Building2 key="4" className="h-4.5 w-4.5 text-primary" />,
                    ];
                    return (
                      <div
                        key={idx}
                        className={`rounded-xl border border-gold/50 bg-card p-4 shadow-xs hover:border-gold hover:shadow-md transition-all duration-300 flex flex-col justify-between ${
                          idx === 4 ? "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-gold/15 via-card to-saffron/10 border-gold/70" : ""
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                              <span className="grid h-7 w-7 place-items-center rounded-full bg-gold/20 shrink-0">
                                {icons[idx % icons.length]}
                              </span>
                              <span>{item.tag}</span>
                            </span>
                            <span className="rounded-full bg-primary/10 border border-primary/30 px-2 py-0.5 text-[10.5px] font-bold text-primary whitespace-nowrap">
                              {item.badge}
                            </span>
                          </div>
                          <h5 className="font-display text-sm sm:text-[15px] font-bold text-foreground mb-1.5">
                            {item.title}
                          </h5>
                          <p className="text-xs text-muted-foreground leading-relaxed text-justify">
                            {item.desc}
                          </p>
                        </div>
                        {idx === 4 && (
                          <div className="mt-3.5 pt-3 border-t border-gold/30 space-y-2.5 text-xs">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                              <span className="font-semibold text-foreground/80 mr-0.5">
                                {lang === "te" ? "అభివృద్ధి పనులు:" : "Developing:"}
                              </span>
                              <span className="rounded-md bg-gold/25 border border-gold/40 font-bold text-primary px-2 py-0.5">
                                {lang === "te" ? "ధ్వజస్తంభం" : "Dwaja Sthambam"}
                              </span>
                              <span className="rounded-md bg-gold/25 border border-gold/40 font-bold text-primary px-2 py-0.5">
                                {lang === "te" ? "కల్యాణ కట్ట" : "Kalyana Katta"}
                              </span>
                              <span className="rounded-md bg-gold/25 border border-gold/40 font-bold text-primary px-2 py-0.5">
                                {lang === "te" ? "ఉత్సవ మూర్తి" : "Utsava Murthi"}
                              </span>
                              <span className="rounded-md bg-gold/25 border border-gold/40 font-bold text-primary px-2 py-0.5">
                                {lang === "te" ? "నవగ్రహ మండపం" : "Navagraha Mandapam"}
                              </span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                <span className="font-semibold text-foreground/80 mr-0.5">
                                  {lang === "te" ? "విరాళ విధానం:" : "Offerings:"}
                                </span>
                                <span className="rounded-md bg-saffron/15 border border-saffron/30 font-semibold text-primary px-2 py-0.5">
                                  {lang === "te" ? "వస్తు రూపం (వస్త్రాలు)" : "Vasthu Roopam (Clothes)"}
                                </span>
                                <span className="rounded-md bg-saffron/15 border border-saffron/30 font-semibold text-primary px-2 py-0.5">
                                  {lang === "te" ? "ధన రూపం (డబ్బు)" : "Dhana Roopam (Money)"}
                                </span>
                              </div>
                              <a
                                href="#contact"
                                className="self-start sm:self-auto shrink-0 whitespace-nowrap inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-3.5 py-1.5 text-xs font-semibold hover:opacity-95 transition-opacity shadow-xs"
                              >
                                <span>{lang === "te" ? "విరాళాల వివరాలు" : "Donate / Inquire"}</span>
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Devotees' Prayers & Sacred Invocations */}
            <div className="rounded-xl border-2 border-gold/70 bg-gradient-to-r from-gold/15 via-gold/10 to-gold/15 p-4 sm:p-6 text-center shadow-xs">
              <h4 className="font-display text-base sm:text-lg font-bold text-primary mb-2">
                {t.pisiniTemple.prayersHeading}
              </h4>
              <p className="font-serif text-xs sm:text-sm md:text-[15px] text-foreground/90 max-w-2xl mx-auto mb-1.5 leading-relaxed">
                {t.pisiniTemple.prayersText1}
              </p>
              <p className="font-serif text-xs sm:text-sm md:text-[15px] text-foreground/90 max-w-2xl mx-auto mb-4 font-semibold text-primary">
                {t.pisiniTemple.prayersText2}
              </p>
              <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-gold bg-card px-5 py-2 shadow-xs">
                {t.pisiniTemple.chants.map((chant, idx) => (
                  <span key={idx} className="font-display text-sm sm:text-base font-bold text-primary tracking-wide">
                    {chant}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pujas() {
  const { t, lang } = useLang();
  const { pujas } = useTempleStore();
  const ev = t.navaratriEvent;
  const ms = t.monthlySevas;
  const regularPujas = pujas.filter((p) => p.type === "puja" && p.active);

  return (
    <section id="puja" className="py-5 md:py-7 scroll-mt-24 sm:scroll-mt-28">
      <div className="mx-auto w-full max-w-[1920px] px-3.5 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <SectionTitle size="sm" className="mb-3 sm:mb-4">{t.pujaTitle}</SectionTitle>

        {/* Featured Navaratri Festival Banner & Bilingual Details Card */}
        <div className="mb-5 sm:mb-6 overflow-hidden rounded-2xl border-2 border-gold/70 bg-card shadow-temple transition-all">
          {/* Header Banner Image - Perfect Fit with Zero Cropping */}
          <div className="relative w-full overflow-hidden bg-maroon/10">
            <img
              src={navaratriBanner}
              alt={ev.eventTitle}
              width={1024}
              height={512}
              className="w-full h-auto block select-none transition-transform duration-500 hover:scale-[1.008]"
            />
          </div>

          {/* Detailed Content in English/Telugu */}
          <div className="p-4 sm:p-5 md:p-6 space-y-4">
            {/* Titles, Badge & Date Pill */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border/80 pb-3.5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-saffron px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-xs">
                    <Sparkles className="h-3 w-3" />
                    {ev.badge}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {ev.templeHeading}
                  </p>
                </div>
                <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-primary">
                  {ev.eventTitle}
                </h3>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/40 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-primary shadow-xs">
                  <CalendarDays className="h-4 w-4 text-gold shrink-0" />
                  <span>{ev.dateBadge}</span>
                </span>
              </div>
            </div>

            {/* Description & Rituals Points */}
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2 items-start">
              {/* Left Column: Rituals & Annadanam */}
              <div className="space-y-3">
                <h4 className="font-display text-base font-bold text-primary flex items-center gap-2">
                  <Flower2 className="h-4 w-4 text-gold" />
                  <span>{ev.ritualsTitle}</span>
                </h4>

                <ul className="space-y-1.5">
                  {ev.rituals.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 rotate-45 bg-primary shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                {/* Annadanam Pill */}
                <div className="rounded-xl border border-gold/50 bg-saffron/10 p-3.5 flex items-center gap-3 text-xs sm:text-sm font-semibold text-primary">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-saffron text-primary-foreground shadow-xs">
                    🍚
                  </span>
                  <div>
                    <p className="font-bold">{ev.annadanamTitle}</p>
                    <p className="text-xs font-normal text-muted-foreground mt-0.5">{ev.annadanamText}</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Location & Organizer Card */}
              <div className="space-y-3.5 rounded-xl border border-border bg-secondary/50 p-3.5 sm:p-4">
                {/* Location */}
                <div className="flex items-start gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-4 w-4 text-gold" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">{ev.locationLabel}</p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-foreground leading-snug">{ev.location}</p>
                  </div>
                </div>

                <div className="h-px bg-border/80" />

                {/* Organizer */}
                <div className="flex items-start gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Phone className="h-4 w-4 text-gold" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">{ev.organizerLabel}</p>
                    <p className="mt-0.5 text-xs sm:text-sm font-bold text-foreground">{ev.organizer}</p>
                    <p className="text-xs text-primary font-semibold mt-0.5 flex flex-wrap items-center gap-1">
                      <span>సెల్ / Phone:</span>
                      <a href={`tel:${TEMPLE_CONFIG.WHATSAPP_NUMBER}`} className="hover:underline font-bold whitespace-nowrap">{TEMPLE_CONFIG.PHONE_PRIMARY}</a>
                      <span className="text-muted-foreground">,</span>
                      <a href={`tel:${TEMPLE_CONFIG.PHONE_SECONDARY.replace(/[^0-9]/g, "").slice(-10)}`} className="hover:underline font-bold whitespace-nowrap">{TEMPLE_CONFIG.PHONE_SECONDARY}</a>
                    </p>
                  </div>
                </div>

                {/* Call & Book Buttons */}
                <div className="pt-1 flex flex-wrap gap-2">
                  <a
                    href={`tel:${TEMPLE_CONFIG.WHATSAPP_NUMBER}`}
                    className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-1.5 rounded-full bg-primary py-1.5 px-3 text-center text-xs font-semibold text-primary-foreground transition hover:opacity-95 shadow-xs whitespace-nowrap"
                    title={`Call ${TEMPLE_CONFIG.PHONE_PRIMARY}`}
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>89194 18447</span>
                  </a>
                  <a
                    href={`tel:${TEMPLE_CONFIG.PHONE_SECONDARY.replace(/[^0-9]/g, "").slice(-10)}`}
                    className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-1.5 rounded-full bg-primary py-1.5 px-3 text-center text-xs font-semibold text-primary-foreground transition hover:opacity-95 shadow-xs whitespace-nowrap"
                    title={`Call ${TEMPLE_CONFIG.PHONE_SECONDARY}`}
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>96427 49187</span>
                  </a>
                  <a
                    href="#contact"
                    className="w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-primary py-1.5 px-3.5 text-center text-xs font-semibold text-primary transition hover:bg-primary/10"
                  >
                    <span>{ev.enquireButton}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Monthly Sacred Sevas Highlight Card */}
        {ms && (
          <div className="mb-5 sm:mb-6 overflow-hidden rounded-2xl border-2 border-gold/70 bg-gradient-to-br from-gold/15 via-background to-gold/10 p-4 sm:p-5 md:p-6 shadow-temple transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-b border-gold/40 pb-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-saffron px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-xs">
                    <Sparkles className="h-3 w-3" />
                    {ms.badge}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {lang === "te" ? "పిసిని శ్రీ దుర్గా వారాహి క్షేత్రం" : "Pisini Sri Durga Varahi Kshetram"}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-primary">
                  {ms.title}
                </h3>
                <p className="text-xs sm:text-sm text-foreground/80 mt-0.5">
                  {ms.subtitle}
                </p>
              </div>
            </div>

            {/* 2 Ritual Highlights */}
            <div className="grid gap-3.5 sm:gap-4 grid-cols-1 md:grid-cols-2">
              {/* Pasupu Kunkuma Card */}
              <div className="rounded-xl border border-gold/60 bg-card/90 p-4 shadow-xs hover:border-gold transition-colors">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-base font-bold text-primary">
                    <Flower2 className="h-4 w-4 text-gold shrink-0" />
                    <span>{ms.pasupuTitle}</span>
                  </span>
                  <span className="rounded-full bg-primary/10 border border-primary/30 px-2.5 py-0.5 text-[11px] font-bold text-primary whitespace-nowrap">
                    {ms.pasupuFreq}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {ms.pasupuDesc}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="rounded-md bg-gold/15 px-2 py-0.5 font-semibold text-primary">
                    {lang === "te" ? "సౌభాగ్యం" : "Auspiciousness"}
                  </span>
                  <span className="rounded-md bg-gold/15 px-2 py-0.5 font-semibold text-primary">
                    {lang === "te" ? "కుటుంబ క్షేమం" : "Family Well-being"}
                  </span>
                  <span className="rounded-md bg-gold/15 px-2 py-0.5 font-semibold text-primary">
                    {lang === "te" ? "ఐశ్వర్య సిద్ధి" : "Prosperity"}
                  </span>
                </div>
              </div>

              {/* Abhyangana Snanam Card */}
              <div className="rounded-xl border border-gold/60 bg-card/90 p-4 shadow-xs hover:border-gold transition-colors">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-base font-bold text-primary">
                    <Sparkles className="h-4 w-4 text-gold shrink-0" />
                    <span>{ms.abhyanganaTitle}</span>
                  </span>
                  <span className="rounded-full bg-primary/10 border border-primary/30 px-2.5 py-0.5 text-[11px] font-bold text-primary whitespace-nowrap">
                    {ms.abhyanganaFreq}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {ms.abhyanganaDesc}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="rounded-md bg-gold/15 px-2 py-0.5 font-semibold text-primary">
                    {lang === "te" ? "సర్వ దోష నివారణ" : "Dosha Nivarana"}
                  </span>
                  <span className="rounded-md bg-gold/15 px-2 py-0.5 font-semibold text-primary">
                    {lang === "te" ? "గ్రహ శాంతి" : "Planetary Peace"}
                  </span>
                  <span className="rounded-md bg-gold/15 px-2 py-0.5 font-semibold text-primary">
                    {lang === "te" ? "దివ్య రక్షణ" : "Divine Protection"}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Contact / Inquiries Strip */}
            <div className="mt-4 pt-3 border-t border-gold/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
              <span className="text-foreground/80 font-medium">
                {ms.callToParticipate}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`tel:${TEMPLE_CONFIG.WHATSAPP_NUMBER}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 px-3 py-1 font-bold transition-colors"
                >
                  <Phone className="h-3 w-3 text-gold" />
                  <span>89194 18447</span>
                </a>
                <a
                  href={`tel:${TEMPLE_CONFIG.PHONE_SECONDARY.replace(/[^0-9]/g, "").slice(-10)}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 px-3 py-1 font-bold transition-colors"
                >
                  <Phone className="h-3 w-3 text-gold" />
                  <span>96427 49187</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-3 py-1 font-semibold hover:opacity-95 transition-opacity"
                >
                  <span>{lang === "te" ? "వివరాల కోసం సంప్రదించండి" : "Inquire Now"}</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Regular Daily & Monthly Sevas Header */}
        <div className="mb-3.5 flex items-center justify-between">
          <h4 className="font-display text-base sm:text-lg font-bold text-primary flex items-center gap-2">
            <CalendarDays className="h-4.5 w-4.5 text-gold" />
            <span>{t.regularPujasTitle}</span>
          </h4>
          <span className="h-px flex-1 bg-border/80 ml-4 hidden sm:block" />
        </div>

        <div className="grid gap-2.5 sm:gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {regularPujas.map((p) => {
            const displayName = lang === "te" ? (p.nameTe || p.name) : p.name;
            const displayDesc = lang === "te" ? (p.descTe || p.desc) : p.desc;
            return (
              <div
                key={p.id}
                className="group flex flex-col rounded-xl border border-border bg-card p-3 sm:p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-temple hover:border-gold/60"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-full bg-saffron text-primary-foreground shadow-xs">
                    <CalendarDays className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xs sm:text-sm md:text-[14px] font-bold text-primary leading-snug">{displayName}</h3>
                <p className="mt-1 flex items-center gap-1 text-[10.5px] sm:text-xs font-semibold text-accent-foreground">
                  <Clock className="h-3 w-3 text-gold shrink-0" />
                  <span>{p.time}</span>
                </p>
                <p className="mt-1 flex-1 text-[11px] sm:text-xs leading-relaxed text-muted-foreground text-justify">{displayDesc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const { t, lang } = useLang();
  const { gallery } = useTempleStore();
  const [activeImg, setActiveImg] = useState<{ src: string; title: string; desc: string } | null>(null);

  const galleryList = gallery.map((item) => ({
    src: item.src,
    title: lang === "te" ? (item.titleTe || item.title) : item.title,
    desc: lang === "te" ? (item.descTe || item.desc) : item.desc,
  }));

  return (
    <section id="gallery" className="bg-maroon py-6 md:py-8 text-primary-foreground scroll-mt-24 sm:scroll-mt-28">
      <div className="mx-auto w-full max-w-[1920px] px-3.5 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="mb-4 sm:mb-5 text-center">
          <Flower2 className="mx-auto h-5 w-5 text-gold" />
          <h2 className="mt-1 font-display text-xl sm:text-2xl md:text-3xl font-bold text-gold">{t.templeTitle}</h2>
          <p className="mt-1 text-xs sm:text-sm text-gold/80 max-w-lg mx-auto">{t.gallerySub}</p>
          <div className="mx-auto mt-2 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-gold/60" /><span className="h-1.5 w-1.5 rotate-45 bg-gold" /><span className="h-px w-10 bg-gold/60" />
          </div>
        </div>

        {/* Gallery Grid - 12 Sacred Temple Photos */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 md:gap-4 xl:gap-5">
          {galleryList.map((item, i) => (
            <div
              key={i}
              onClick={() => setActiveImg(item)}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-gold/40 bg-card/10 shadow-md transition-all duration-300 hover:border-gold hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1 active:scale-98"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-black/20">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108 origin-top"
                />
              </div>

              {/* Hover Caption */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-maroon/95 via-maroon/40 to-transparent p-2.5 sm:p-3 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-display text-xs sm:text-sm font-bold text-gold leading-tight">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[10px] sm:text-[11px] text-primary-foreground/80 line-clamp-2">
                  {item.desc}
                </p>
              </div>

              {/* Corner badge */}
              <div className="absolute top-2 right-2 rounded-full bg-maroon/80 px-2 py-0.5 text-[10px] font-semibold text-gold border border-gold/40">
                #{i + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Timings */}
        <div className="mt-5 sm:mt-6 grid gap-3 rounded-xl border border-gold/40 bg-card/5 backdrop-blur-xs p-3.5 sm:p-4 text-center sm:grid-cols-4">
          <p className="font-display text-base font-bold text-gold sm:text-left flex items-center justify-center sm:justify-start">{t.timingsTitle}</p>
          {t.timings.map(([a, b]) => (
            <div key={a} className="rounded-lg bg-gold/10 p-2 sm:bg-transparent sm:p-0">
              <p className="font-semibold text-xs sm:text-sm text-gold">{a}</p>
              <p className="text-[11px] sm:text-xs opacity-85 mt-0.5">{b}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Premium Open Transition */}
      {activeImg && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-3 sm:p-4 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={() => setActiveImg(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[92vh] overflow-y-auto rounded-2xl border-2 border-gold/80 bg-maroon p-3.5 sm:p-5 text-center shadow-2xl animate-modal-in my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImg(null)}
              className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-gold hover:bg-gold hover:text-maroon transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer shadow-md z-10"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-hidden rounded-xl border border-gold/40 max-h-[65vh] sm:max-h-[75vh] flex items-center justify-center bg-black/40 shadow-inner">
              <img
                src={activeImg.src}
                alt={activeImg.title}
                className="max-h-[65vh] sm:max-h-[75vh] w-auto object-contain mx-auto"
              />
            </div>
            <div className="mt-3.5 sm:mt-4">
              <h4 className="font-display text-base sm:text-lg font-bold text-gold">{activeImg.title}</h4>
              <p className="text-xs sm:text-sm text-primary-foreground/80 mt-1">{activeImg.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function Prasadam() {
  const { t, lang } = useLang();
  const { openDonation } = useNav();
  const { prasadams, annadanamInfo } = useTempleStore();
  const availablePrasadams = prasadams.filter((p) => p.isAvailable);

  const mainPrasadamText = lang === "te" ? (annadanamInfo.descTe || t.prasadamText) : (annadanamInfo.desc || t.prasadamText);

  return (
    <section id="prasadam" className="kolam-bg py-5 md:py-7 scroll-mt-24 sm:scroll-mt-28">
      <div className="mx-auto w-full max-w-[1920px] px-3.5 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <SectionTitle size="sm" className="mb-3 sm:mb-4">{t.prasadamTitle}</SectionTitle>
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
          <div className="mx-auto w-full max-w-md lg:max-w-lg">
            <img
              src={prasadam}
              alt="Prasadam"
              loading="lazy"
              width={1280}
              height={960}
              className="aspect-[4/3] w-full rounded-xl border-2 border-gold/60 object-cover shadow-temple max-h-[300px] lg:max-h-[360px] transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
          <div>
            <p className="font-serif text-sm sm:text-base lg:text-lg leading-relaxed text-foreground text-justify">{mainPrasadamText}</p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {availablePrasadams.map((p) => {
                const displayName = lang === "te" ? (p.nameTe || p.name) : p.name;
                const displayDesc = lang === "te" ? (p.descTe || p.desc) : p.desc;
                return (
                  <div key={p.id} className="rounded-lg border-l-4 border-primary bg-card p-3 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-gold">
                    <p className="font-display text-xs sm:text-sm font-bold text-primary">{displayName}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground leading-relaxed text-justify">{displayDesc}</p>
                  </div>
                );
              })}
            </div>

            {/* Quick Annadanam Donation Banner */}
            <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-gold/40 bg-card/80 p-3.5 shadow-xs">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-saffron text-white shadow-xs">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-primary">
                    {lang === "te" ? "నిత్య అన్నదాన కైంకర్య విరాళం" : "Support Daily Annadanam (Donations)"}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-muted-foreground">
                    {lang === "te"
                      ? "PhonePe, Google Pay, లేదా Paytm ద్వారా విరాళం సమర్పించండి."
                      : "Donate directly via PhonePe, Google Pay, Paytm, or UPI."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openDonation("501")}
                className="shrink-0 self-stretch sm:self-auto rounded-full bg-saffron px-4 py-2 text-xs font-bold text-white shadow-md ring-1 ring-gold/70 hover:scale-105 active:scale-95 transition cursor-pointer text-center"
              >
                {lang === "te" ? "విరాళం ఇవ్వండి" : "Donate Now"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Slokhas() {
  const { t } = useLang();
  return (
    <section id="info" className="bg-secondary py-5 md:py-7 scroll-mt-24 sm:scroll-mt-28">
      <div className="mx-auto w-full max-w-[1920px] px-3.5 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <SectionTitle className="mb-3 sm:mb-4">{t.slokhaTitle}</SectionTitle>
        <div className="grid gap-3.5 sm:gap-4 lg:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {t.slokhas.map((s) => (
            <div key={s.title} className="temple-border rounded-xl bg-card p-4 sm:p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-gold">
              <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">{s.title}</p>
              <p className="mt-2.5 font-serif text-base sm:text-lg italic leading-relaxed">“{s.text}”</p>
              <p className="mt-2.5 text-xs text-muted-foreground text-justify">{s.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t, lang } = useLang();
  const c = t.contactSection;
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-6 md:py-8 kolam-bg scroll-mt-24 sm:scroll-mt-28">
      <div className="mx-auto w-full max-w-[1920px] px-3.5 sm:px-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="grid gap-6 lg:gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Card: Get in touch */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-sm flex flex-col justify-between">
            {/* Watermark ॐ */}
            <span className="pointer-events-none absolute -bottom-6 -right-4 font-display text-9xl text-gold/10 select-none">
              ॐ
            </span>

            <div>
              <h3 className="font-display text-xl font-bold text-foreground">
                {c.getInTouch}
              </h3>
              <div className="my-3 h-0.5 w-12 bg-gold" />

              <div className="mt-6 space-y-6">
                {/* Location / Executive Officer */}
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary border border-gold/30 shadow-xs">
                    <MapPin className="h-5 w-5 text-primary" />
                  </span>
                  <div className="text-xs sm:text-sm">
                    <p className="font-bold text-foreground">{c.officerTitle}</p>
                    <p className="font-semibold text-primary">{c.devasthanamName}</p>
                    <p className="mt-0.5 text-muted-foreground leading-snug">{c.addressDetails}</p>
                    <a
                      href="https://maps.google.com/?q=Pisini+Ranasthalam+Srikakulam"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-block rounded-md border border-primary/50 px-3.5 py-1 text-xs font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:scale-105 active:scale-95 shadow-2xs cursor-pointer"
                    >
                      {c.getDirections}
                    </a>
                  </div>
                </div>

                {/* Phone / Information Center */}
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary border border-gold/30 shadow-xs">
                    <Phone className="h-4.5 w-4.5 text-primary" />
                  </span>
                  <div className="text-xs sm:text-sm min-w-0">
                    <p className="text-muted-foreground">{c.queriesText}</p>
                    <p className="mt-1 font-bold text-foreground tracking-wide flex flex-wrap items-center gap-1.5">
                      <a href={`tel:${TEMPLE_CONFIG.WHATSAPP_NUMBER}`} className="hover:text-primary transition-colors underline decoration-gold/50 underline-offset-2 whitespace-nowrap">
                        {TEMPLE_CONFIG.PHONE_PRIMARY}
                      </a>
                      <span className="text-muted-foreground font-normal">/</span>
                      <a href={`tel:${TEMPLE_CONFIG.PHONE_SECONDARY.replace(/[^0-9]/g, "").slice(-10)}`} className="hover:text-primary transition-colors underline decoration-gold/50 underline-offset-2 whitespace-nowrap">
                        {TEMPLE_CONFIG.PHONE_SECONDARY}
                      </a>
                    </p>
                  </div>
                </div>

                {/* WhatsApp Chat Support */}
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/30 shadow-xs">
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                  </span>
                  <div className="text-xs sm:text-sm pt-0.5 min-w-0">
                    <p className="text-muted-foreground">{lang === "te" ? "వాట్సాప్ ద్వారా సంప్రదించండి" : "WhatsApp Inquiry / Support"}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 sm:gap-2.5">
                      <a
                        href={`https://wa.me/91${TEMPLE_CONFIG.WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 transition-colors underline decoration-emerald-500/50 underline-offset-2 whitespace-nowrap"
                      >
                        {TEMPLE_CONFIG.PHONE_PRIMARY}
                      </a>
                      <a
                        href={`https://wa.me/91${TEMPLE_CONFIG.WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] sm:text-xs bg-[#25D366] hover:bg-[#20bd5a] text-white px-2.5 py-1 rounded-full font-semibold shadow-2xs hover:brightness-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                        title={lang === "te" ? "వాట్సాప్‌లో చాట్ చేయండి" : "Chat on WhatsApp"}
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 fill-current" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Friendly team message */}
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary border border-gold/30 shadow-xs">
                    <MessageSquare className="h-4.5 w-4.5 text-primary" />
                  </span>
                  <p className="text-xs sm:text-sm text-muted-foreground pt-1.5 leading-relaxed text-justify">
                    {c.friendlyTeam}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Send Us A Message */}
          <div className="lg:col-span-7 rounded-2xl border border-gold/40 bg-card p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-primary tracking-wide">
                {c.sendMsgTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                {c.sendMsgSub}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                  (e.target as HTMLFormElement).reset();
                }}
                className="mt-6 space-y-4"
              >
                {/* 2-column grid inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* First Name */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      {c.firstName} <span className="text-destructive">*</span>
                    </label>
                    <input
                      required
                      placeholder={c.firstNamePh}
                      className="w-full rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      {c.lastName} <span className="text-destructive">*</span>
                    </label>
                    <input
                      required
                      placeholder={c.lastNamePh}
                      className="w-full rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      {c.mobile} <span className="text-destructive">*</span>
                    </label>
                    <input
                      required
                      type="tel"
                      pattern="[0-9]{10}"
                      placeholder={c.mobilePh}
                      className="w-full rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  {/* City / Village */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      {c.city}
                    </label>
                    <input
                      placeholder={c.cityPh}
                      className="w-full rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  {/* Contact Type Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      {c.contactType} <span className="text-destructive">*</span>
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="" disabled>
                        {c.selectContactType}
                      </option>
                      {c.contactTypes.map((ct) => (
                        <option key={ct} value={ct}>
                          {ct}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1 text-[11px] text-muted-foreground">{c.contactTypeHelper}</p>
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      {c.service} <span className="text-destructive">*</span>
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="" disabled>
                        {c.selectService}
                      </option>
                      {c.services.map((sv) => (
                        <option key={sv} value={sv}>
                          {sv}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1 text-[11px] text-muted-foreground">{c.serviceHelper}</p>
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    {c.message} <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder={c.messagePh}
                    className="w-full rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <div>
                    {sent && (
                      <p className="text-xs sm:text-sm font-semibold text-primary animate-in fade-in">
                        {c.sentSuccess}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3 text-sm font-bold text-primary-foreground shadow-temple transition-all duration-300 hover:brightness-110 hover:scale-102 hover:shadow-[0_0_24px_rgba(180,83,9,0.45)] active:scale-95 cursor-pointer"
                  >
                    <span>{c.sendMessage}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
