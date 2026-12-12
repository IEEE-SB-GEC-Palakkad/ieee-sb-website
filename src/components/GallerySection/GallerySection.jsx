import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import Heading from "../Common/Heading";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ChevronDown,
  Play
} from "lucide-react";

const isVideoSrc = (src = "") => /\.(mp4|webm|mov)$/i.test(src);

const INITIAL_VISIBLE_COUNT = 24;
const LOAD_MORE_STEP = 24;

// Clean, standalone array of gallery images and videos for scalable architecture.
// Simply drop in new asset paths here to update the gallery.
const GALLERY_IMAGES = [
  {
    src: "/images/gallery/attappadi2.jpg",
    alt: "Attappadi Visit 2026 Group Photo",
    caption: "Extension Activity - Rural Solar Support and Maintenance Program"
  },
  {
    src: "/images/gallery/ex25.jpg",
    alt: "IEEE EXCELSIOR 2025 Group Photo",
    caption: "IEEE EXCELSIOR 2025"
  },
  {
    src: "/images/gallery/yess25.jpg",
    alt: "YESS 2025 Group Photo",
    caption: "YESS 2025"
  },
  {
    src: "/images/gallery/symposium25.jpg",
    alt: "IEEE Symposium 2025 Group Photo",
    caption: "IEEE Symposium 2025"
  },
  {
    src: "/images/gallery/yess24.jpg",
    alt: "YESS 2024 Group Photo",
    caption: "YESS 2024"
  },
  {
    src: "/images/gallery/attappadi1.jpg",
    alt: "Attappadi Visit 2025 Group Photo",
    caption: "Rural Solar Support and Maintenance Program"
  },

  // ==========================================
  // ADD 2026 GALLERY IMAGES HERE
  // ==========================================
  // --- IEEE AGM 2026 (7 items) ---
  {
    src: "/images/gallery/agm26/images/20260309_161441.jpg",
    alt: "IEEE AGM 2026 Photo 1",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161713.jpg",
    alt: "IEEE AGM 2026 Photo 2",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161809(0).jpg",
    alt: "IEEE AGM 2026 Photo 3",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_162812.jpg",
    alt: "IEEE AGM 2026 Photo 4",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_164126(0).jpg",
    alt: "IEEE AGM 2026 Photo 5",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/videos/20260309_135844.mp4",
    alt: "IEEE AGM 2026 Video 1",
    caption: "IEEE Annual General Meeting 2026 video moment"
  },
  {
    src: "/images/gallery/agm26/videos/20260309_145626.mp4",
    alt: "IEEE AGM 2026 Video 2",
    caption: "IEEE Annual General Meeting 2026 video moment"
  },

  // --- Kusruthikalam 2026 (5 items) ---
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2541.jpg",
    alt: "Kusruthikalam 2026 Photo 1",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2542.jpg",
    alt: "Kusruthikalam 2026 Photo 2",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2561.jpg",
    alt: "Kusruthikalam 2026 Photo 3",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2632.jpg",
    alt: "Kusruthikalam 2026 Photo 4",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2522.mp4",
    alt: "Kusruthikalam 2026 Video 1",
    caption: "Kusruthikalam event video moment"
  },

  // --- REISE 2026 (21 items) ---
  {
    src: "/images/gallery/reise/images/4c178212-15d1-4c41-be3a-236f8d34ec79.jpg",
    alt: "REISE 2026 Photo 1",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2103.jpg",
    alt: "REISE 2026 Photo 2",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2108.jpg",
    alt: "REISE 2026 Photo 3",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2132.jpg",
    alt: "REISE 2026 Photo 4",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2140.jpg",
    alt: "REISE 2026 Photo 5",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2144.jpg",
    alt: "REISE 2026 Photo 6",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2168.jpg",
    alt: "REISE 2026 Photo 7",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2198.jpg",
    alt: "REISE 2026 Photo 8",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2214.jpg",
    alt: "REISE 2026 Photo 9",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2235.jpg",
    alt: "REISE 2026 Photo 10",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2255.jpg",
    alt: "REISE 2026 Photo 11",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2366.jpg",
    alt: "REISE 2026 Photo 12",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2383.jpg",
    alt: "REISE 2026 Photo 13",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2441.jpg",
    alt: "REISE 2026 Photo 14",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2445.jpg",
    alt: "REISE 2026 Photo 15",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2471.jpg",
    alt: "REISE 2026 Photo 16",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/videos/03F1224F-E8AA-4627-8B2E-32D96DD1C9B6.mp4",
    alt: "REISE 2026 Video 1",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2124.mp4",
    alt: "REISE 2026 Video 2",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2374.mp4",
    alt: "REISE 2026 Video 3",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2452.mp4",
    alt: "REISE 2026 Video 4",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2476.mp4",
    alt: "REISE 2026 Video 5",
    caption: "REISE event video moment"
  }
];

function GallerySection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [mediaFilter, setMediaFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const filteredItems = useMemo(() => {
    if (mediaFilter === "photos") {
      return GALLERY_IMAGES.filter((item) => !isVideoSrc(item.src));
    }
    if (mediaFilter === "videos") {
      return GALLERY_IMAGES.filter((item) => isVideoSrc(item.src));
    }
    return GALLERY_IMAGES;
  }, [mediaFilter]);

  const photoCount = useMemo(
    () => GALLERY_IMAGES.filter((item) => !isVideoSrc(item.src)).length,
    []
  );
  const videoCount = GALLERY_IMAGES.length - photoCount;

  const displayedItems = useMemo(() => {
    if (!isExpanded) {
      return filteredItems.slice(0, 6);
    }
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, isExpanded, visibleCount]);

  // Close lightbox on Escape key, navigate with Left/Right arrows
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activePhotoIndex === null) return;
      if (e.key === "Escape") setActivePhotoIndex(null);
      if (e.key === "ArrowLeft")
        setActivePhotoIndex((prev) =>
          prev === 0 ? filteredItems.length - 1 : prev - 1
        );
      if (e.key === "ArrowRight")
        setActivePhotoIndex((prev) =>
          prev === filteredItems.length - 1 ? 0 : prev + 1
        );
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, filteredItems.length]);

  // Lock background scroll while lightbox is open
  useEffect(() => {
    if (activePhotoIndex === null) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [activePhotoIndex]);

  const handlePrev = () => {
    setActivePhotoIndex((prev) =>
      prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActivePhotoIndex((prev) =>
      prev === filteredItems.length - 1 ? 0 : prev + 1
    );
  };

  const handleFilterChange = (nextFilter) => {
    setMediaFilter(nextFilter);
    setActivePhotoIndex(null);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleToggleExpand = () => {
    if (isExpanded) {
      setIsExpanded(false);
      setVisibleCount(INITIAL_VISIBLE_COUNT);
    } else {
      setIsExpanded(true);
    }
  };

  const activeItem =
    activePhotoIndex !== null ? filteredItems[activePhotoIndex] : null;
  const remainingCount = Math.max(0, filteredItems.length - displayedItems.length);

  return (
    <section
      id="gallery"
      className="w-full py-20 px-6 sm:px-12 md:px-20 bg-white"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-10">
          <Heading text="MEDIA GALLERY" />
          <p className="text-slate-500 text-sm md:text-base font-light text-center max-w-2xl mt-2">
            Capturing the memorable moments of learning, collaboration, and
            student engagement from past workshops and events.
          </p>
        </div>

        {/* Media Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: "all", label: `All (${GALLERY_IMAGES.length})` },
            { id: "photos", label: `Photos (${photoCount})` },
            { id: "videos", label: `Videos (${videoCount})` }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFilterChange(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                mediaFilter === tab.id
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Expandable Wrapper */}
        <div
          className={`relative expandable-container gallery-container ${isExpanded ? "expanded" : "collapsed"}`}
        >
          {/* Scalable Media Grid */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gallery-grid ${isExpanded ? "expanded" : "collapsed"}`}
          >
            {displayedItems.map((item, index) => {
              const isVideo = isVideoSrc(item.src);
              return (
                <div
                  key={item.src}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${item.alt}`}
                  onClick={() => setActivePhotoIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActivePhotoIndex(index);
                    }
                  }}
                  className="relative aspect-[3/2] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/50 cursor-pointer shadow-sm group hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
                >
                  {isVideo ? (
                    <>
                      <video
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                        src={`${item.src}#t=0.1`}
                        muted
                        playsInline
                        preload="metadata"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-medium backdrop-blur-sm">
                        <Play className="w-3 h-3 fill-current" />
                        Video
                      </span>
                    </>
                  ) : (
                    <img
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='100%' height='100%' fill='%23f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='16' fill='%2394a3b8'>Gallery Photo</text></svg>";
                      }}
                    />
                  )}
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <Maximize2 className="absolute top-4 right-4 w-5 h-5 text-white/80" />
                    <h4 className="text-white font-semibold text-sm translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {item.alt}
                    </h4>
                    <p className="text-white/70 text-xs mt-1 font-light translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {item.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fade Overlay */}
          {!isExpanded && (
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10" />
          )}
        </div>

        {/* Expand & Load More Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
          {isExpanded && remainingCount > 0 && (
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) => prev + LOAD_MORE_STEP)
              }
              className="flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>
                Load More ({Math.min(LOAD_MORE_STEP, remainingCount)} of{" "}
                {remainingCount} left)
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleExpand}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-medium rounded-full shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5"
          >
            <span>{isExpanded ? "Show Less" : "View All Media"}</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 group-hover:text-slate-700 transition-transform duration-500 ${isExpanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Click-to-Expand Lightbox Overlay (portaled to body so ScrollReveal3D transform does not trap fixed positioning) */}
      {activeItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.alt}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActivePhotoIndex(null);
            }}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-[9999] flex items-center justify-center p-4 select-none animate-in fade-in duration-200"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors duration-200"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-2 sm:left-4 z-10 p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors duration-200"
              aria-label="Previous item"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Media Display Frame */}
            <div className="max-w-5xl max-h-[90vh] px-12 sm:px-16 flex flex-col items-center justify-center gap-3">
              {isVideoSrc(activeItem.src) ? (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-w-full max-h-[75vh] rounded-lg shadow-2xl bg-black"
                />
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1000' height='700' viewBox='0 0 1000 700'><rect width='100%' height='100%' fill='%23f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%2394a3b8'>Gallery Photo</text></svg>";
                  }}
                />
              )}
              {/* Metadata Text */}
              <div className="text-center text-white space-y-1">
                <h4 className="font-semibold text-base sm:text-lg">
                  {activeItem.alt}
                </h4>
                <p className="text-white/60 text-xs sm:text-sm font-light">
                  {activeItem.caption} • {activePhotoIndex + 1} /{" "}
                  {filteredItems.length}
                </p>
              </div>
            </div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-2 sm:right-4 z-10 p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors duration-200"
              aria-label="Next item"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>,
          document.body
        )}
    </section>
  );
}

export default GallerySection;
