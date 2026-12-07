"use client";

/**
 * BeOnline News & Gallery
 *
 * Spotlight redesign: featured story in the hero (rotating),
 * headline ticker, staggered gallery, mixed-size news grid.
 *
 * Styling: ./news.module.css
 * Background photo: public/images/news.jpeg
 */

import * as React from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { addPropertyControls, ControlType } from "@/deframer";
import s from "./news.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

interface Props {
  heading?: string;
  description?: string;
  galleryHeading?: string;
  galleryDescription?: string;
  certificate?: string;
  certificateFit?: "contain" | "cover";
  certificateHeight?: number;
  heroImage?: string;
  backgroundImage?: string;
  logo?: string;
  bgColor?: string;
  accent?: string;
  accent2?: string;
  style?: React.CSSProperties;
}

interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  category?: string | null;
  excerpt?: string | null;
  content: string;
  image_path?: string | null;
  image_url?: string | null;
  status: "draft" | "published";
  is_featured: boolean;
  published_at?: string | null;
}

interface GalleryImage {
  id: number;
  title?: string | null;
  image_path?: string | null;
  image_url?: string | null;
  caption?: string | null;
  category?: string | null;
  alt_text?: string | null;
  status?: string;
  display_order?: number;
  published_at?: string | null;
}

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://api.beonlineict.com/api"
).replace(/\/$/, "");

const API_ORIGIN = new URL(API_BASE).origin;

const DEFAULT_BACKGROUND = "/images/news.jpeg";

const NEWS_ENDPOINT = `${API_BASE}/news`;
const GALLERY_ENDPOINT = `${API_BASE}/gallery`;

function resolveImageUrl(
  imageUrl?: string | null,
  imagePath?: string | null
): string | null {
  for (const candidate of [imageUrl, imagePath]) {
    const value = candidate?.trim();

    if (!value) continue;

    if (/^https?:\/\//i.test(value)) {
      return value;
    }

    try {
      return new URL(
        value.replace(/^\/+/, "").startsWith("storage/")
          ? `/${value.replace(/^\/+/, "")}`
          : value,
        API_ORIGIN
      ).toString();
    } catch {
      continue;
    }
  }

  return null;
}

function getArticleImage(article: NewsArticle) {
  return resolveImageUrl(article.image_url, article.image_path);
}

function getGalleryImage(image: GalleryImage) {
  return resolveImageUrl(image.image_url, image.image_path);
}

function formatDate(date?: string | null) {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function unwrapResponse(result: any): any[] {
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  return [];
}

export default function BeOnlineNews(props: Props) {
  const [articles, setArticles] = React.useState<NewsArticle[]>([]);
  const [gallery, setGallery] = React.useState<GalleryImage[]>([]);

  const [newsLoading, setNewsLoading] = React.useState(true);
  const [galleryLoading, setGalleryLoading] = React.useState(true);

  const [newsError, setNewsError] = React.useState("");
  const [galleryError, setGalleryError] = React.useState("");

  const [selectedImage, setSelectedImage] =
    React.useState<GalleryImage | null>(null);

  const [ready, setReady] = React.useState(false);
  const [edge, setEdge] = React.useState({
    start: true,
    end: false,
  });

  // Spotlight rotation
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const rootRef = React.useRef<HTMLDivElement>(null);
  const newsRef = React.useRef<HTMLElement>(null);
  const momentsRef = React.useRef<HTMLElement>(null);
  const moreRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);

  // Load news and gallery.
  React.useEffect(() => {
    const controller = new AbortController();

    async function loadNews() {
      try {
        setNewsLoading(true);
        setNewsError("");

        const response = await fetch(NEWS_ENDPOINT, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load news articles.");
        }

        const result = await response.json();

        if (result.success === false) {
          throw new Error(
            result.message || "The news API returned an error."
          );
        }

        const data = unwrapResponse(result);

        setArticles(
          data.filter(
            (article: NewsArticle) => article.status !== "draft"
          )
        );
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setNewsError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading news."
        );
      } finally {
        if (!controller.signal.aborted) {
          setNewsLoading(false);
        }
      }
    }

    async function loadGallery() {
      try {
        setGalleryLoading(true);
        setGalleryError("");

        const response = await fetch(GALLERY_ENDPOINT, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load gallery images.");
        }

        const result = await response.json();

        if (result.success === false) {
          throw new Error(
            result.message || "The gallery API returned an error."
          );
        }

        const data = unwrapResponse(result);

        const publishedImages = data.filter(
          (image: GalleryImage) => image.status !== "draft"
        );

        publishedImages.sort(
          (a: GalleryImage, b: GalleryImage) =>
            (a.display_order || 0) - (b.display_order || 0)
        );

        setGallery(publishedImages);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setGalleryError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading the gallery."
        );
      } finally {
        if (!controller.signal.aborted) {
          setGalleryLoading(false);
        }
      }
    }

    loadNews();
    loadGallery();

    return () => controller.abort();
  }, []);

  // Lightbox navigation.
  const selectedIndex = selectedImage
    ? gallery.findIndex((image) => image.id === selectedImage.id)
    : -1;

  const stepImage = React.useCallback(
    (dir: 1 | -1) => {
      if (!gallery.length || selectedIndex < 0) return;

      const next =
        (selectedIndex + dir + gallery.length) % gallery.length;

      setSelectedImage(gallery[next]);
    },
    [gallery, selectedIndex]
  );

  React.useEffect(() => {
    if (!selectedImage) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowRight") stepImage(1);
      if (event.key === "ArrowLeft") stepImage(-1);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, stepImage]);

  // Enable animations after mounting.
  React.useEffect(() => {
    setReady(true);
  }, []);

  // Reveal other blocks as they enter the viewport.
  React.useEffect(() => {
    if (!ready || !rootRef.current) return;

    const items = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.setAttribute("data-in", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ready, articles, gallery, newsLoading, galleryLoading]);

  // Carousel arrow state.
  const updateEdge = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setEdge({
      start: track.scrollLeft < 4,
      end:
        track.scrollLeft + track.clientWidth >=
        track.scrollWidth - 4,
    });
  }, []);

  React.useEffect(() => {
    updateEdge();

    window.addEventListener("resize", updateEdge);

    return () => window.removeEventListener("resize", updateEdge);
  }, [updateEdge, gallery]);

  const scrollMoments = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: dir * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  const jumpTo = (ref: React.RefObject<HTMLElement>) => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    ref.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  // Show all featured stories. If none are marked featured,
  // use the first published article.
  const featuredList = React.useMemo(() => {
    const flagged = articles.filter((article) => article.is_featured);

    return flagged.length ? flagged : articles.slice(0, 1);
  }, [articles]);

  const featuredIds = React.useMemo(
    () => new Set(featuredList.map((article) => article.id)),
    [featuredList]
  );

  const moreArticles = articles.filter(
    (article) => !featuredIds.has(article.id)
  );

  // Rotate featured stories automatically.
  React.useEffect(() => {
    if (featuredList.length < 2 || paused) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const t = window.setInterval(
      () => setActive((i) => (i + 1) % featuredList.length),
      7000
    );

    return () => window.clearInterval(t);
  }, [featuredList.length, paused, active]);

  const current =
    featuredList[Math.min(active, featuredList.length - 1)];

  const currentImage = current
    ? getArticleImage(current) || props.certificate
    : null;

  // Parallax for the spotlight.
  const onStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;

    const r = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
      "--px",
      String((e.clientX - r.left) / r.width - 0.5)
    );
    e.currentTarget.style.setProperty(
      "--py",
      String((e.clientY - r.top) / r.height - 0.5)
    );
  };

  const backgroundImage =
    props.backgroundImage || DEFAULT_BACKGROUND;

  const rootStyle = {
    ...(props.bgColor ? { "--bg": props.bgColor } : {}),
    ...(props.accent ? { "--accent": props.accent } : {}),
    ...(props.accent2 ? { "--accent2": props.accent2 } : {}),
    ...(backgroundImage
      ? {
          backgroundImage: `linear-gradient(rgba(7,24,42,.82), rgba(7,24,42,.9)), url("${backgroundImage}")`,
        }
      : {}),
    ...props.style,
  } as React.CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`${s.root} ${serif.variable} ${sans.variable}${
        ready ? ` ${s.ready}` : ""
      }`}
      style={rootStyle}
    >
      {/* HERO + SPOTLIGHT */}
      {/* MOVING HEADLINE (one story, top of page) */}
{!newsLoading && !newsError && featuredList[0] && (
  <div className={s.ticker} role="marquee" aria-label="Latest headline">
    <div className={s.tickerMove}>
      <span>{featuredList[0].title}</span>
    </div>
  </div>
)}

      <header className={s.hero}>
        <div className={s.bg} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>

        <div className={s.heroTop}>
          <div>
            <span className={s.eyebrow} data-reveal>
              BeOnline · Newsroom
            </span>

            <h1 className={s.heading}>
              {props.heading || "News & Gallery"}
            </h1>

            <p className={s.description}>
              {props.description ||
                "Exploring new moments, insights, and milestones at BeOnline."}
            </p>
          </div>

          <div className={s.jump}>
            <button type="button" onClick={() => jumpTo(moreRef)}>
              Read News
            </button>

            <button type="button" onClick={() => jumpTo(momentsRef)}>
              View Gallery
            </button>
          </div>
        </div>

        <section
          ref={newsRef}
          className={s.stage}
          aria-label="Featured news"
        >
          {newsLoading && (
            <div className={s.empty}>Loading BeOnline news...</div>
          )}

          {!newsLoading && newsError && (
            <div className={s.empty}>
              {newsError} Please try again later.
            </div>
          )}

          {!newsLoading && !newsError && !current && (
            <div className={s.empty}>
              No news articles have been published yet.
            </div>
          )}

          {!newsLoading && !newsError && current && (
            <div
              className={s.stageBody}
              data-paused={paused}
              onPointerMove={onStageMove}
              onPointerEnter={() => setPaused(true)}
              onPointerLeave={() => setPaused(false)}
            >
              <article key={current.id} className={s.spot}>
                <span className={s.num} aria-hidden="true">
                  {String(active + 1).padStart(2, "0")}
                </span>

                <div className={s.spotFrame} aria-hidden="true" />

                <div className={s.spotMedia}>
                  {currentImage ? (
                    <img
                      src={currentImage}
                      alt={current.title}
                      className={s.spotImg}
                      style={{
                        objectFit: props.certificateFit || "cover",
                      }}
                    />
                  ) : (
                    <div className={s.placeholder}>
                      <div className={s.brand}>BeOnline</div>
                      <div className={s.platinum}>Platinum</div>
                      <div className={s.partner}>PARTNER</div>
                      <div className={s.accent} />
                    </div>
                  )}
                </div>

                <div className={s.spotCopy}>
                  <div className={s.meta}>
            
                    {current.published_at && (
                      <span className={s.date}>
                        {formatDate(current.published_at)}
                      </span>
                    )}
                  </div>

                  <h2 className={s.storyTitle}>{current.title}</h2>

                  <p className={s.storyDescription}>
                    {current.excerpt || current.content}
                  </p>
                </div>
              </article>

              {featuredList.length > 1 && (
                <div className={s.dots}>
                  {featuredList.map((f, i) => (
                    <button
                      key={f.id}
                      type="button"
                      className={s.dot}
                      aria-label={`Show story ${i + 1}`}
                      aria-current={i === active}
                      onClick={() => setActive(i)}
                    >
                      <span className={s.fill} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </header>

  

      <div className={s.inner}>
        {/* GALLERY */}

        <section
          ref={momentsRef}
          className={s.section}
          aria-label="Moments with BeOnline"
        >
          <div className={s.sectionHead}>
  <div>
    <div className={s.sectionEyebrow}>Gallery</div>

              <h2 className={s.sectionHeading}>
                {props.galleryHeading || "Moments with BeOnline"}
              </h2>

              <p className={s.sectionDescription}>
                {props.galleryDescription ||
                  "Explore moments, events, partnerships, and experiences from the BeOnline community."}
              </p>
            </div>

            {!galleryLoading &&
              !galleryError &&
              gallery.length > 1 && (
                <div className={s.momentsNav}>
                  <button
                    type="button"
                    className={s.momentsArrow}
                    onClick={() => scrollMoments(-1)}
                    disabled={edge.start}
                    aria-label="Previous photos"
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    className={s.momentsArrow}
                    onClick={() => scrollMoments(1)}
                    disabled={edge.end}
                    aria-label="Next photos"
                  >
                    →
                  </button>
                </div>
              )}
          </div>

          {galleryLoading && (
            <div className={s.empty}>Loading gallery images...</div>
          )}

          {!galleryLoading && galleryError && (
            <div className={s.empty}>
              {galleryError}
              <br />
              The gallery will be available once its API is connected.
            </div>
          )}

          {!galleryLoading &&
            !galleryError &&
            gallery.length === 0 && (
              <div className={s.empty}>
                Gallery photos will appear here as they are published.
              </div>
            )}

          {!galleryLoading &&
            !galleryError &&
            gallery.length > 0 && (
              <div
                className={s.momentsTrack}
                ref={trackRef}
                onScroll={updateEdge}
              >
                {gallery.map((image) => {
                  const imageUrl = getGalleryImage(image);

                  return (
                    <button
                      type="button"
                      className={s.moment}
                      key={image.id}
                      onClick={() => setSelectedImage(image)}
                      aria-label={`View ${
                        image.title || "gallery image"
                      }`}
                    >
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={
                            image.alt_text ||
                            image.title ||
                            "BeOnline gallery"
                          }
                          className={s.momentImg}
                          loading="lazy"
                        />
                      ) : (
                        <div className={s.momentPlaceholder}>
                          BeOnline
                        </div>
                      )}

                      <div className={s.momentText}>
                        {image.category && (
                          <span className={s.momentCategory}>
                            {image.category}
                          </span>
                        )}

                        <h3 className={s.momentTitle}>
                          {image.title || "BeOnline Moments"}
                        </h3>

                        {image.caption && (
                          <p className={s.momentCaption}>
                            {image.caption}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
        </section>

        {/* MORE NEWS */}

        {!newsLoading &&
          !newsError &&
          moreArticles.length > 0 && (
            <section
              ref={moreRef}
              className={s.section}
              aria-label="More news"
            >
              <div className={s.sectionHead}>
  <div>
    <div className={s.sectionEyebrow}>
      More from BeOnline
                  </div>
                </div>
              </div>

              <div className={s.grid}>
                {moreArticles.map((article, i) => {
                  const articleImage = getArticleImage(article);

                  return (
                    <article
                      className={s.card}
                      key={article.id}
                      data-reveal
                      style={
                        {
                          "--d": `${(i % 3) * 110}ms`,
                        } as React.CSSProperties
                      }
                    >
                      <div className={s.cardImage}>
                        {articleImage ? (
                          <img
                            src={articleImage}
                            alt={article.title}
                            loading="lazy"
                          />
                        ) : (
                          <div className={s.cardPlaceholder}>
                            BeOnline
                          </div>
                        )}
                      </div>

                      <div className={s.cardBody}>
                        <div className={s.cardMeta}>
                          <span>
                            {article.category || "Company News"}
                          </span>

                          {article.published_at && (
                            <span>
                              {formatDate(article.published_at)}
                            </span>
                          )}
                        </div>

                        <h3 className={s.cardTitle}>
                          {article.title}
                        </h3>

                        <p className={s.cardDescription}>
                          {article.excerpt || article.content}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
      </div>

      {/* GALLERY LIGHTBOX */}

      {selectedImage && getGalleryImage(selectedImage) && (
        <div
          className={s.lightbox}
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <div
            className={s.lightboxContent}
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <button
              type="button"
              className={`${s.lightboxBtn} ${s.lightboxClose}`}
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              ×
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${s.lightboxBtn} ${s.lightboxPrev}`}
                  onClick={() => stepImage(-1)}
                  aria-label="Previous image"
                >
                  ←
                </button>

                <button
                  type="button"
                  className={`${s.lightboxBtn} ${s.lightboxNext}`}
                  onClick={() => stepImage(1)}
                  aria-label="Next image"
                >
                  →
                </button>
              </>
            )}

            <img
              src={getGalleryImage(selectedImage)!}
              alt={
                selectedImage.alt_text ||
                selectedImage.title ||
                "BeOnline gallery image"
              }
              className={s.lightboxImage}
            />

            {selectedImage.title && (
              <p className={s.lightboxTitle}>{selectedImage.title}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

BeOnlineNews.defaultProps = {
  heading: "News & Gallery",
  description:
    "Exploring new moments, insights, and milestones at BeOnline.",
  galleryHeading: "Moments with BeOnline",
  galleryDescription:
    "Explore moments, events, partnerships, and experiences from the BeOnline community.",
  certificate: "",
  certificateFit: "cover",
  certificateHeight: 320,
  heroImage: "",
  backgroundImage: "/images/news.jpeg",
  logo: "",
  bgColor: "#102E49",
  accent: "#35C7CF",
  accent2: "#159EAE",
} as Partial<Props>;

addPropertyControls(BeOnlineNews, {
  heading: {
    type: ControlType.String,
    title: "Heading",
    defaultValue: "News & Gallery",
  },
  description: {
    type: ControlType.String,
    title: "Subtitle",
    defaultValue:
      "Exploring new moments, insights, and milestones at BeOnline.",
    displayTextArea: true,
  },
  backgroundImage: {
    type: ControlType.Image,
    title: "Background Photo",
  },
  heroImage: {
    type: ControlType.Image,
    title: "Extra Hero Image",
  },
  logo: {
    type: ControlType.Image,
    title: "Logo",
  },
  bgColor: {
    type: ControlType.Color,
    title: "Hero Tint",
    defaultValue: "#102E49",
  },
  accent: {
    type: ControlType.Color,
    title: "Accent",
    defaultValue: "#35C7CF",
  },
  accent2: {
    type: ControlType.Color,
    title: "Accent 2",
    defaultValue: "#159EAE",
  },
  galleryHeading: {
    type: ControlType.String,
    title: "Gallery Heading",
    defaultValue: "Moments with BeOnline",
  },
  galleryDescription: {
    type: ControlType.String,
    title: "Gallery Description",
    defaultValue:
      "Explore moments, events, partnerships, and experiences from the BeOnline community.",
    displayTextArea: true,
  },
  certificate: {
    type: ControlType.Image,
    title: "Fallback Certificate",
  },
  certificateFit: {
    type: ControlType.Enum,
    title: "Image Fit",
    options: ["contain", "cover"],
    optionTitles: ["Show Full Image", "Fill / Crop"],
    defaultValue: "cover",
  },
  certificateHeight: {
    type: ControlType.Number,
    title: "Image Height (unused)",
    defaultValue: 320,
    min: 180,
    max: 600,
    step: 10,
    unit: "px",
  },
});