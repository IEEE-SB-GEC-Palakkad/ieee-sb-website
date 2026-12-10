import React, { useState, useEffect, useMemo } from "react";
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
  {
    src: "/images/gallery/gallery_item_1.jpg",
    alt: "IEEE Workshop Group Photo",
    caption: "Hands-on engineering workshop session"
  },
  {
    src: "/images/gallery/gallery_item_2.jpg",
    alt: "Student Delegates at Excelsior",
    caption: "Inaugural address and delegate seating"
  },
  {
    src: "/images/gallery/gallery_item_3.jpg",
    alt: "Mentalism Show Highlights",
    caption: "Cultural and interactive highlight during Excelsior"
  },
  {
    src: "/images/gallery/gallery_item_4.jpg",
    alt: "Arduino Hands-on Lab Session",
    caption: "Delegates working on circuit boards and prototypes"
  },
  {
    src: "/images/gallery/gallery_item_5.jpg",
    alt: "React Web Development Lab",
    caption: "Intense coding and front-end development workshop"
  },
  {
    src: "/images/gallery/gallery_item_6.jpg",
    alt: "GEC Palakkad Executive Committee",
    caption: "Executive committee members coordination meeting"
  },

  // ==========================================
  // ADD 2026 GALLERY IMAGES HERE
  // ==========================================
  // --- IEEE AGM 2026 (31 items) ---
  {
    src: "/images/gallery/agm26/images/20260309_161138.jpg",
    alt: "IEEE AGM 2026 Photo 1",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161222.jpg",
    alt: "IEEE AGM 2026 Photo 2",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161223.jpg",
    alt: "IEEE AGM 2026 Photo 3",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161224.jpg",
    alt: "IEEE AGM 2026 Photo 4",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161256.jpg",
    alt: "IEEE AGM 2026 Photo 5",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161258.jpg",
    alt: "IEEE AGM 2026 Photo 6",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161339.jpg",
    alt: "IEEE AGM 2026 Photo 7",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161340.jpg",
    alt: "IEEE AGM 2026 Photo 8",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161410.jpg",
    alt: "IEEE AGM 2026 Photo 9",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161441.jpg",
    alt: "IEEE AGM 2026 Photo 10",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161513(0).jpg",
    alt: "IEEE AGM 2026 Photo 11",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161515.jpg",
    alt: "IEEE AGM 2026 Photo 12",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161545.jpg",
    alt: "IEEE AGM 2026 Photo 13",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161546.jpg",
    alt: "IEEE AGM 2026 Photo 14",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161616.jpg",
    alt: "IEEE AGM 2026 Photo 15",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161643.jpg",
    alt: "IEEE AGM 2026 Photo 16",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161713.jpg",
    alt: "IEEE AGM 2026 Photo 17",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161746(0).jpg",
    alt: "IEEE AGM 2026 Photo 18",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161746.jpg",
    alt: "IEEE AGM 2026 Photo 19",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161809(0).jpg",
    alt: "IEEE AGM 2026 Photo 20",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_161810.jpg",
    alt: "IEEE AGM 2026 Photo 21",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_162812.jpg",
    alt: "IEEE AGM 2026 Photo 22",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_162818.jpg",
    alt: "IEEE AGM 2026 Photo 23",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_164103.jpg",
    alt: "IEEE AGM 2026 Photo 24",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_164104.jpg",
    alt: "IEEE AGM 2026 Photo 25",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_164106.jpg",
    alt: "IEEE AGM 2026 Photo 26",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_164126(0).jpg",
    alt: "IEEE AGM 2026 Photo 27",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/images/20260309_164126.jpg",
    alt: "IEEE AGM 2026 Photo 28",
    caption: "IEEE Annual General Meeting 2026 highlights"
  },
  {
    src: "/images/gallery/agm26/videos/20260309_135844.mp4",
    alt: "IEEE AGM 2026 Video 1",
    caption: "IEEE Annual General Meeting 2026 video moment"
  },
  {
    src: "/images/gallery/agm26/videos/20260309_135902.mp4",
    alt: "IEEE AGM 2026 Video 2",
    caption: "IEEE Annual General Meeting 2026 video moment"
  },
  {
    src: "/images/gallery/agm26/videos/20260309_145626.mp4",
    alt: "IEEE AGM 2026 Video 3",
    caption: "IEEE Annual General Meeting 2026 video moment"
  },

  // --- Kusruthikalam 2026 (128 items) ---
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2514.jpg",
    alt: "Kusruthikalam 2026 Photo 1",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2515.jpg",
    alt: "Kusruthikalam 2026 Photo 2",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2516.jpg",
    alt: "Kusruthikalam 2026 Photo 3",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2539.jpg",
    alt: "Kusruthikalam 2026 Photo 4",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2540.jpg",
    alt: "Kusruthikalam 2026 Photo 5",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2541.jpg",
    alt: "Kusruthikalam 2026 Photo 6",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2542.jpg",
    alt: "Kusruthikalam 2026 Photo 7",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2543.jpg",
    alt: "Kusruthikalam 2026 Photo 8",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2557.jpg",
    alt: "Kusruthikalam 2026 Photo 9",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2558.jpg",
    alt: "Kusruthikalam 2026 Photo 10",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2559.jpg",
    alt: "Kusruthikalam 2026 Photo 11",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2560.jpg",
    alt: "Kusruthikalam 2026 Photo 12",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2561.jpg",
    alt: "Kusruthikalam 2026 Photo 13",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2562.jpg",
    alt: "Kusruthikalam 2026 Photo 14",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2563.jpg",
    alt: "Kusruthikalam 2026 Photo 15",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2564.jpg",
    alt: "Kusruthikalam 2026 Photo 16",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2565.jpg",
    alt: "Kusruthikalam 2026 Photo 17",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2566.jpg",
    alt: "Kusruthikalam 2026 Photo 18",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2567.jpg",
    alt: "Kusruthikalam 2026 Photo 19",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2568.jpg",
    alt: "Kusruthikalam 2026 Photo 20",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2569.jpg",
    alt: "Kusruthikalam 2026 Photo 21",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2570.jpg",
    alt: "Kusruthikalam 2026 Photo 22",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2571.jpg",
    alt: "Kusruthikalam 2026 Photo 23",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2572.jpg",
    alt: "Kusruthikalam 2026 Photo 24",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2573.jpg",
    alt: "Kusruthikalam 2026 Photo 25",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2574.jpg",
    alt: "Kusruthikalam 2026 Photo 26",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2589.jpg",
    alt: "Kusruthikalam 2026 Photo 27",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2626.jpg",
    alt: "Kusruthikalam 2026 Photo 28",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2627.jpg",
    alt: "Kusruthikalam 2026 Photo 29",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2628.jpg",
    alt: "Kusruthikalam 2026 Photo 30",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2629.jpg",
    alt: "Kusruthikalam 2026 Photo 31",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2630.jpg",
    alt: "Kusruthikalam 2026 Photo 32",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2632.jpg",
    alt: "Kusruthikalam 2026 Photo 33",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2633.jpg",
    alt: "Kusruthikalam 2026 Photo 34",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2634.jpg",
    alt: "Kusruthikalam 2026 Photo 35",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2636.jpg",
    alt: "Kusruthikalam 2026 Photo 36",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2637.jpg",
    alt: "Kusruthikalam 2026 Photo 37",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2638.jpg",
    alt: "Kusruthikalam 2026 Photo 38",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2639.jpg",
    alt: "Kusruthikalam 2026 Photo 39",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/images/IMG_2640.jpg",
    alt: "Kusruthikalam 2026 Photo 40",
    caption: "Kusruthikalam cultural and engagement highlights"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2517.mp4",
    alt: "Kusruthikalam 2026 Video 1",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2518.mp4",
    alt: "Kusruthikalam 2026 Video 2",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2519.mp4",
    alt: "Kusruthikalam 2026 Video 3",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2520.mp4",
    alt: "Kusruthikalam 2026 Video 4",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2521.mp4",
    alt: "Kusruthikalam 2026 Video 5",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2522.mp4",
    alt: "Kusruthikalam 2026 Video 6",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2523.mp4",
    alt: "Kusruthikalam 2026 Video 7",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2524.mp4",
    alt: "Kusruthikalam 2026 Video 8",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2525.mp4",
    alt: "Kusruthikalam 2026 Video 9",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2526.mp4",
    alt: "Kusruthikalam 2026 Video 10",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2527.mp4",
    alt: "Kusruthikalam 2026 Video 11",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2528.mp4",
    alt: "Kusruthikalam 2026 Video 12",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2529.mp4",
    alt: "Kusruthikalam 2026 Video 13",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2530.mp4",
    alt: "Kusruthikalam 2026 Video 14",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2531.mp4",
    alt: "Kusruthikalam 2026 Video 15",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2532.mp4",
    alt: "Kusruthikalam 2026 Video 16",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2533.mp4",
    alt: "Kusruthikalam 2026 Video 17",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2534.mp4",
    alt: "Kusruthikalam 2026 Video 18",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2535.mp4",
    alt: "Kusruthikalam 2026 Video 19",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2536.mp4",
    alt: "Kusruthikalam 2026 Video 20",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2537.mp4",
    alt: "Kusruthikalam 2026 Video 21",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2538.mp4",
    alt: "Kusruthikalam 2026 Video 22",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2544.mp4",
    alt: "Kusruthikalam 2026 Video 23",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2545.mp4",
    alt: "Kusruthikalam 2026 Video 24",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2546.mp4",
    alt: "Kusruthikalam 2026 Video 25",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2547.mp4",
    alt: "Kusruthikalam 2026 Video 26",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2548.mp4",
    alt: "Kusruthikalam 2026 Video 27",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2549.mp4",
    alt: "Kusruthikalam 2026 Video 28",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2550.mp4",
    alt: "Kusruthikalam 2026 Video 29",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2551.mp4",
    alt: "Kusruthikalam 2026 Video 30",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2552.mp4",
    alt: "Kusruthikalam 2026 Video 31",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2553.mp4",
    alt: "Kusruthikalam 2026 Video 32",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2554.mp4",
    alt: "Kusruthikalam 2026 Video 33",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2555.mp4",
    alt: "Kusruthikalam 2026 Video 34",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2556.mp4",
    alt: "Kusruthikalam 2026 Video 35",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2575.mp4",
    alt: "Kusruthikalam 2026 Video 36",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2576.mp4",
    alt: "Kusruthikalam 2026 Video 37",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2577.mp4",
    alt: "Kusruthikalam 2026 Video 38",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2578.mp4",
    alt: "Kusruthikalam 2026 Video 39",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2579.mp4",
    alt: "Kusruthikalam 2026 Video 40",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2580.mp4",
    alt: "Kusruthikalam 2026 Video 41",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2581.mp4",
    alt: "Kusruthikalam 2026 Video 42",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2582.mp4",
    alt: "Kusruthikalam 2026 Video 43",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2583.mp4",
    alt: "Kusruthikalam 2026 Video 44",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2584.mp4",
    alt: "Kusruthikalam 2026 Video 45",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2585.mp4",
    alt: "Kusruthikalam 2026 Video 46",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2586.mp4",
    alt: "Kusruthikalam 2026 Video 47",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2587.mp4",
    alt: "Kusruthikalam 2026 Video 48",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2588.mp4",
    alt: "Kusruthikalam 2026 Video 49",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2590.mp4",
    alt: "Kusruthikalam 2026 Video 50",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2591.mp4",
    alt: "Kusruthikalam 2026 Video 51",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2592.mp4",
    alt: "Kusruthikalam 2026 Video 52",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2593.mp4",
    alt: "Kusruthikalam 2026 Video 53",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2594.mp4",
    alt: "Kusruthikalam 2026 Video 54",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2595.mp4",
    alt: "Kusruthikalam 2026 Video 55",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2596.mp4",
    alt: "Kusruthikalam 2026 Video 56",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2597.mp4",
    alt: "Kusruthikalam 2026 Video 57",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2598.mp4",
    alt: "Kusruthikalam 2026 Video 58",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2599.mp4",
    alt: "Kusruthikalam 2026 Video 59",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2600.mp4",
    alt: "Kusruthikalam 2026 Video 60",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2601.mp4",
    alt: "Kusruthikalam 2026 Video 61",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2602.mp4",
    alt: "Kusruthikalam 2026 Video 62",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2603.mp4",
    alt: "Kusruthikalam 2026 Video 63",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2604.mp4",
    alt: "Kusruthikalam 2026 Video 64",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2605.mp4",
    alt: "Kusruthikalam 2026 Video 65",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2606.mp4",
    alt: "Kusruthikalam 2026 Video 66",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2607.mp4",
    alt: "Kusruthikalam 2026 Video 67",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2608.mp4",
    alt: "Kusruthikalam 2026 Video 68",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2609.mp4",
    alt: "Kusruthikalam 2026 Video 69",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2610.mp4",
    alt: "Kusruthikalam 2026 Video 70",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2611.mp4",
    alt: "Kusruthikalam 2026 Video 71",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2612.mp4",
    alt: "Kusruthikalam 2026 Video 72",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2613.mp4",
    alt: "Kusruthikalam 2026 Video 73",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2614.mp4",
    alt: "Kusruthikalam 2026 Video 74",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2615.mp4",
    alt: "Kusruthikalam 2026 Video 75",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2616.mp4",
    alt: "Kusruthikalam 2026 Video 76",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2617.mp4",
    alt: "Kusruthikalam 2026 Video 77",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2618.mp4",
    alt: "Kusruthikalam 2026 Video 78",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2619.mp4",
    alt: "Kusruthikalam 2026 Video 79",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2620.mp4",
    alt: "Kusruthikalam 2026 Video 80",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2621.mp4",
    alt: "Kusruthikalam 2026 Video 81",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2622.mp4",
    alt: "Kusruthikalam 2026 Video 82",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2623.mp4",
    alt: "Kusruthikalam 2026 Video 83",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2624.mp4",
    alt: "Kusruthikalam 2026 Video 84",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2625.mp4",
    alt: "Kusruthikalam 2026 Video 85",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2631.mp4",
    alt: "Kusruthikalam 2026 Video 86",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2635.mp4",
    alt: "Kusruthikalam 2026 Video 87",
    caption: "Kusruthikalam event video moment"
  },
  {
    src: "/images/gallery/kusruthikalam/videos/IMG_2641.mp4",
    alt: "Kusruthikalam 2026 Video 88",
    caption: "Kusruthikalam event video moment"
  },

  // --- REISE 2026 (311 items) ---
  {
    src: "/images/gallery/reise/images/4c178212-15d1-4c41-be3a-236f8d34ec79.jpg",
    alt: "REISE 2026 Photo 1",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1216.jpg",
    alt: "REISE 2026 Photo 2",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1241.jpg",
    alt: "REISE 2026 Photo 3",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1243.jpg",
    alt: "REISE 2026 Photo 4",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1244.jpg",
    alt: "REISE 2026 Photo 5",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1246.jpg",
    alt: "REISE 2026 Photo 6",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1248.jpg",
    alt: "REISE 2026 Photo 7",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1250.jpg",
    alt: "REISE 2026 Photo 8",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1251.jpg",
    alt: "REISE 2026 Photo 9",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1255.jpg",
    alt: "REISE 2026 Photo 10",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1256.jpg",
    alt: "REISE 2026 Photo 11",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1258.jpg",
    alt: "REISE 2026 Photo 12",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1259.jpg",
    alt: "REISE 2026 Photo 13",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1260.jpg",
    alt: "REISE 2026 Photo 14",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1263.jpg",
    alt: "REISE 2026 Photo 15",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1265.jpg",
    alt: "REISE 2026 Photo 16",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1268.jpg",
    alt: "REISE 2026 Photo 17",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1270.jpg",
    alt: "REISE 2026 Photo 18",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1272.jpg",
    alt: "REISE 2026 Photo 19",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1275.jpg",
    alt: "REISE 2026 Photo 20",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1276.jpg",
    alt: "REISE 2026 Photo 21",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1277.jpg",
    alt: "REISE 2026 Photo 22",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1280.jpg",
    alt: "REISE 2026 Photo 23",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1281.jpg",
    alt: "REISE 2026 Photo 24",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1284.jpg",
    alt: "REISE 2026 Photo 25",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1286.jpg",
    alt: "REISE 2026 Photo 26",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1287.jpg",
    alt: "REISE 2026 Photo 27",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_1289.jpg",
    alt: "REISE 2026 Photo 28",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2098.jpg",
    alt: "REISE 2026 Photo 29",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2099.jpg",
    alt: "REISE 2026 Photo 30",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2100.jpg",
    alt: "REISE 2026 Photo 31",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2103.jpg",
    alt: "REISE 2026 Photo 32",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2104.jpg",
    alt: "REISE 2026 Photo 33",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2105.jpg",
    alt: "REISE 2026 Photo 34",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2106.jpg",
    alt: "REISE 2026 Photo 35",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2108.jpg",
    alt: "REISE 2026 Photo 36",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2109.jpg",
    alt: "REISE 2026 Photo 37",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2110.jpg",
    alt: "REISE 2026 Photo 38",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2111.jpg",
    alt: "REISE 2026 Photo 39",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2112.jpg",
    alt: "REISE 2026 Photo 40",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2113.jpg",
    alt: "REISE 2026 Photo 41",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2114.jpg",
    alt: "REISE 2026 Photo 42",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2117.jpg",
    alt: "REISE 2026 Photo 43",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2118.jpg",
    alt: "REISE 2026 Photo 44",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2122.jpg",
    alt: "REISE 2026 Photo 45",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2123.jpg",
    alt: "REISE 2026 Photo 46",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2125.jpg",
    alt: "REISE 2026 Photo 47",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2126.jpg",
    alt: "REISE 2026 Photo 48",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2132.jpg",
    alt: "REISE 2026 Photo 49",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2133.jpg",
    alt: "REISE 2026 Photo 50",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2134.jpg",
    alt: "REISE 2026 Photo 51",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2137.jpg",
    alt: "REISE 2026 Photo 52",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2138.jpg",
    alt: "REISE 2026 Photo 53",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2140.jpg",
    alt: "REISE 2026 Photo 54",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2141.jpg",
    alt: "REISE 2026 Photo 55",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2144.jpg",
    alt: "REISE 2026 Photo 56",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2145.jpg",
    alt: "REISE 2026 Photo 57",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2150.jpg",
    alt: "REISE 2026 Photo 58",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2151.jpg",
    alt: "REISE 2026 Photo 59",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2167.jpg",
    alt: "REISE 2026 Photo 60",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2168.jpg",
    alt: "REISE 2026 Photo 61",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2169.jpg",
    alt: "REISE 2026 Photo 62",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2181.jpg",
    alt: "REISE 2026 Photo 63",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2182.jpg",
    alt: "REISE 2026 Photo 64",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2183.jpg",
    alt: "REISE 2026 Photo 65",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2184.jpg",
    alt: "REISE 2026 Photo 66",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2185.jpg",
    alt: "REISE 2026 Photo 67",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2186.jpg",
    alt: "REISE 2026 Photo 68",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2187.jpg",
    alt: "REISE 2026 Photo 69",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2194.jpg",
    alt: "REISE 2026 Photo 70",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2197.jpg",
    alt: "REISE 2026 Photo 71",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2198.jpg",
    alt: "REISE 2026 Photo 72",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2199.jpg",
    alt: "REISE 2026 Photo 73",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2200.jpg",
    alt: "REISE 2026 Photo 74",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2201.jpg",
    alt: "REISE 2026 Photo 75",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2204.jpg",
    alt: "REISE 2026 Photo 76",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2205.jpg",
    alt: "REISE 2026 Photo 77",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2206.jpg",
    alt: "REISE 2026 Photo 78",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2207.jpg",
    alt: "REISE 2026 Photo 79",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2208.jpg",
    alt: "REISE 2026 Photo 80",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2209.jpg",
    alt: "REISE 2026 Photo 81",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2210.jpg",
    alt: "REISE 2026 Photo 82",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2212.jpg",
    alt: "REISE 2026 Photo 83",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2214.jpg",
    alt: "REISE 2026 Photo 84",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2215.jpg",
    alt: "REISE 2026 Photo 85",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2216.jpg",
    alt: "REISE 2026 Photo 86",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2217.jpg",
    alt: "REISE 2026 Photo 87",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2218.jpg",
    alt: "REISE 2026 Photo 88",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2219.jpg",
    alt: "REISE 2026 Photo 89",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2220.jpg",
    alt: "REISE 2026 Photo 90",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2221.jpg",
    alt: "REISE 2026 Photo 91",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2222.jpg",
    alt: "REISE 2026 Photo 92",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2223.jpg",
    alt: "REISE 2026 Photo 93",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2225.jpg",
    alt: "REISE 2026 Photo 94",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2226.jpg",
    alt: "REISE 2026 Photo 95",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2227.jpg",
    alt: "REISE 2026 Photo 96",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2228.jpg",
    alt: "REISE 2026 Photo 97",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2229.jpg",
    alt: "REISE 2026 Photo 98",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2230.jpg",
    alt: "REISE 2026 Photo 99",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2231.jpg",
    alt: "REISE 2026 Photo 100",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2232.jpg",
    alt: "REISE 2026 Photo 101",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2233.jpg",
    alt: "REISE 2026 Photo 102",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2235.jpg",
    alt: "REISE 2026 Photo 103",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2236.jpg",
    alt: "REISE 2026 Photo 104",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2239.jpg",
    alt: "REISE 2026 Photo 105",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2240.jpg",
    alt: "REISE 2026 Photo 106",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2241.jpg",
    alt: "REISE 2026 Photo 107",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2242.jpg",
    alt: "REISE 2026 Photo 108",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2243.jpg",
    alt: "REISE 2026 Photo 109",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2244.jpg",
    alt: "REISE 2026 Photo 110",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2246.jpg",
    alt: "REISE 2026 Photo 111",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2247.jpg",
    alt: "REISE 2026 Photo 112",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2248.jpg",
    alt: "REISE 2026 Photo 113",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2249.jpg",
    alt: "REISE 2026 Photo 114",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2250.jpg",
    alt: "REISE 2026 Photo 115",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2251.jpg",
    alt: "REISE 2026 Photo 116",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2252.jpg",
    alt: "REISE 2026 Photo 117",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2253.jpg",
    alt: "REISE 2026 Photo 118",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2254.jpg",
    alt: "REISE 2026 Photo 119",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2255.jpg",
    alt: "REISE 2026 Photo 120",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2256.jpg",
    alt: "REISE 2026 Photo 121",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2260.jpg",
    alt: "REISE 2026 Photo 122",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2355.jpg",
    alt: "REISE 2026 Photo 123",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2356.jpg",
    alt: "REISE 2026 Photo 124",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2357.jpg",
    alt: "REISE 2026 Photo 125",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2358.jpg",
    alt: "REISE 2026 Photo 126",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2359.jpg",
    alt: "REISE 2026 Photo 127",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2360.jpg",
    alt: "REISE 2026 Photo 128",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2361.jpg",
    alt: "REISE 2026 Photo 129",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2363.jpg",
    alt: "REISE 2026 Photo 130",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2364.jpg",
    alt: "REISE 2026 Photo 131",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2365.jpg",
    alt: "REISE 2026 Photo 132",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2366.jpg",
    alt: "REISE 2026 Photo 133",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2370.jpg",
    alt: "REISE 2026 Photo 134",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2371.jpg",
    alt: "REISE 2026 Photo 135",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2372.jpg",
    alt: "REISE 2026 Photo 136",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2373.jpg",
    alt: "REISE 2026 Photo 137",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2378.jpg",
    alt: "REISE 2026 Photo 138",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2379.jpg",
    alt: "REISE 2026 Photo 139",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2380.jpg",
    alt: "REISE 2026 Photo 140",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2382.jpg",
    alt: "REISE 2026 Photo 141",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2383.jpg",
    alt: "REISE 2026 Photo 142",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2384.jpg",
    alt: "REISE 2026 Photo 143",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2388.jpg",
    alt: "REISE 2026 Photo 144",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2389.jpg",
    alt: "REISE 2026 Photo 145",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2390.jpg",
    alt: "REISE 2026 Photo 146",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2391.jpg",
    alt: "REISE 2026 Photo 147",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2394.jpg",
    alt: "REISE 2026 Photo 148",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2398.jpg",
    alt: "REISE 2026 Photo 149",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2402.jpg",
    alt: "REISE 2026 Photo 150",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2403.jpg",
    alt: "REISE 2026 Photo 151",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2404.jpg",
    alt: "REISE 2026 Photo 152",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2407.jpg",
    alt: "REISE 2026 Photo 153",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2408.jpg",
    alt: "REISE 2026 Photo 154",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2416.jpg",
    alt: "REISE 2026 Photo 155",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2427.jpg",
    alt: "REISE 2026 Photo 156",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2428.jpg",
    alt: "REISE 2026 Photo 157",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2429.jpg",
    alt: "REISE 2026 Photo 158",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2430.jpg",
    alt: "REISE 2026 Photo 159",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2441.jpg",
    alt: "REISE 2026 Photo 160",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2444.jpg",
    alt: "REISE 2026 Photo 161",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2445.jpg",
    alt: "REISE 2026 Photo 162",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2468.jpg",
    alt: "REISE 2026 Photo 163",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2469.jpg",
    alt: "REISE 2026 Photo 164",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2471.jpg",
    alt: "REISE 2026 Photo 165",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2477.jpg",
    alt: "REISE 2026 Photo 166",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2478.jpg",
    alt: "REISE 2026 Photo 167",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2499.jpg",
    alt: "REISE 2026 Photo 168",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2500.jpg",
    alt: "REISE 2026 Photo 169",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2501.jpg",
    alt: "REISE 2026 Photo 170",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2502.jpg",
    alt: "REISE 2026 Photo 171",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2503.jpg",
    alt: "REISE 2026 Photo 172",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2504.jpg",
    alt: "REISE 2026 Photo 173",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2505.jpg",
    alt: "REISE 2026 Photo 174",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2506.jpg",
    alt: "REISE 2026 Photo 175",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2507.jpg",
    alt: "REISE 2026 Photo 176",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2508.jpg",
    alt: "REISE 2026 Photo 177",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2509.jpg",
    alt: "REISE 2026 Photo 178",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2510.jpg",
    alt: "REISE 2026 Photo 179",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/images/IMG_2511.jpg",
    alt: "REISE 2026 Photo 180",
    caption: "REISE event sessions and campus moments"
  },
  {
    src: "/images/gallery/reise/videos/03F1224F-E8AA-4627-8B2E-32D96DD1C9B6.mp4",
    alt: "REISE 2026 Video 1",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/5227671A-7590-4942-B3A5-9D7E46AAFE9F.mp4",
    alt: "REISE 2026 Video 2",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_1227.mp4",
    alt: "REISE 2026 Video 3",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_1234.mp4",
    alt: "REISE 2026 Video 4",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_1296.mp4",
    alt: "REISE 2026 Video 5",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2090.mp4",
    alt: "REISE 2026 Video 6",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2091.mp4",
    alt: "REISE 2026 Video 7",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2092.mp4",
    alt: "REISE 2026 Video 8",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2093.mp4",
    alt: "REISE 2026 Video 9",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2094.mp4",
    alt: "REISE 2026 Video 10",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2095.mp4",
    alt: "REISE 2026 Video 11",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2096.mp4",
    alt: "REISE 2026 Video 12",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2097.mp4",
    alt: "REISE 2026 Video 13",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2101.mp4",
    alt: "REISE 2026 Video 14",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2102.mp4",
    alt: "REISE 2026 Video 15",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2107.mp4",
    alt: "REISE 2026 Video 16",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2116.mp4",
    alt: "REISE 2026 Video 17",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2119.mp4",
    alt: "REISE 2026 Video 18",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2120.mp4",
    alt: "REISE 2026 Video 19",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2124.mp4",
    alt: "REISE 2026 Video 20",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2128.mp4",
    alt: "REISE 2026 Video 21",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2146.mp4",
    alt: "REISE 2026 Video 22",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2160.mp4",
    alt: "REISE 2026 Video 23",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2161.mp4",
    alt: "REISE 2026 Video 24",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2162.mp4",
    alt: "REISE 2026 Video 25",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2163.mp4",
    alt: "REISE 2026 Video 26",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2164.mp4",
    alt: "REISE 2026 Video 27",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2165.mp4",
    alt: "REISE 2026 Video 28",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2166.mp4",
    alt: "REISE 2026 Video 29",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2188.mp4",
    alt: "REISE 2026 Video 30",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2189.mp4",
    alt: "REISE 2026 Video 31",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2190.mp4",
    alt: "REISE 2026 Video 32",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2191.mp4",
    alt: "REISE 2026 Video 33",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2192.mp4",
    alt: "REISE 2026 Video 34",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2193.mp4",
    alt: "REISE 2026 Video 35",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2195.mp4",
    alt: "REISE 2026 Video 36",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2196.mp4",
    alt: "REISE 2026 Video 37",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2202.mp4",
    alt: "REISE 2026 Video 38",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2211.mp4",
    alt: "REISE 2026 Video 39",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2213.mp4",
    alt: "REISE 2026 Video 40",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2224.mp4",
    alt: "REISE 2026 Video 41",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2234.mp4",
    alt: "REISE 2026 Video 42",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2237.mp4",
    alt: "REISE 2026 Video 43",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2245.mp4",
    alt: "REISE 2026 Video 44",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2257.mp4",
    alt: "REISE 2026 Video 45",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2258.mp4",
    alt: "REISE 2026 Video 46",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2259.mp4",
    alt: "REISE 2026 Video 47",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2362.mp4",
    alt: "REISE 2026 Video 48",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2367.mp4",
    alt: "REISE 2026 Video 49",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2368.mp4",
    alt: "REISE 2026 Video 50",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2369.mp4",
    alt: "REISE 2026 Video 51",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2374.mp4",
    alt: "REISE 2026 Video 52",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2375.mp4",
    alt: "REISE 2026 Video 53",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2376.mp4",
    alt: "REISE 2026 Video 54",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2377.mp4",
    alt: "REISE 2026 Video 55",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2381.mp4",
    alt: "REISE 2026 Video 56",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2385.mp4",
    alt: "REISE 2026 Video 57",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2386.mp4",
    alt: "REISE 2026 Video 58",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2387.mp4",
    alt: "REISE 2026 Video 59",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2392.mp4",
    alt: "REISE 2026 Video 60",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2393.mp4",
    alt: "REISE 2026 Video 61",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2395.mp4",
    alt: "REISE 2026 Video 62",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2396.mp4",
    alt: "REISE 2026 Video 63",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2397.mp4",
    alt: "REISE 2026 Video 64",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2399.mp4",
    alt: "REISE 2026 Video 65",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2400.mp4",
    alt: "REISE 2026 Video 66",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2401.mp4",
    alt: "REISE 2026 Video 67",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2405.mp4",
    alt: "REISE 2026 Video 68",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2406.mp4",
    alt: "REISE 2026 Video 69",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2409.mp4",
    alt: "REISE 2026 Video 70",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2412.mp4",
    alt: "REISE 2026 Video 71",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2413.mp4",
    alt: "REISE 2026 Video 72",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2414.mp4",
    alt: "REISE 2026 Video 73",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2415.mp4",
    alt: "REISE 2026 Video 74",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2417.mp4",
    alt: "REISE 2026 Video 75",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2418.mp4",
    alt: "REISE 2026 Video 76",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2419.mp4",
    alt: "REISE 2026 Video 77",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2420.mp4",
    alt: "REISE 2026 Video 78",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2421.mp4",
    alt: "REISE 2026 Video 79",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2422.mp4",
    alt: "REISE 2026 Video 80",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2423.mp4",
    alt: "REISE 2026 Video 81",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2424.mp4",
    alt: "REISE 2026 Video 82",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2425.mp4",
    alt: "REISE 2026 Video 83",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2426.mp4",
    alt: "REISE 2026 Video 84",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2431.mp4",
    alt: "REISE 2026 Video 85",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2432.mp4",
    alt: "REISE 2026 Video 86",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2433.mp4",
    alt: "REISE 2026 Video 87",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2434.mp4",
    alt: "REISE 2026 Video 88",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2435.mp4",
    alt: "REISE 2026 Video 89",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2438.mp4",
    alt: "REISE 2026 Video 90",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2439.mp4",
    alt: "REISE 2026 Video 91",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2440.mp4",
    alt: "REISE 2026 Video 92",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2442.mp4",
    alt: "REISE 2026 Video 93",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2443.mp4",
    alt: "REISE 2026 Video 94",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2446.mp4",
    alt: "REISE 2026 Video 95",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2447.mp4",
    alt: "REISE 2026 Video 96",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2448.mp4",
    alt: "REISE 2026 Video 97",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2449.mp4",
    alt: "REISE 2026 Video 98",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2450.mp4",
    alt: "REISE 2026 Video 99",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2451.mp4",
    alt: "REISE 2026 Video 100",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2452.mp4",
    alt: "REISE 2026 Video 101",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2453.mp4",
    alt: "REISE 2026 Video 102",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2470.mp4",
    alt: "REISE 2026 Video 103",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2472.mp4",
    alt: "REISE 2026 Video 104",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2473.mp4",
    alt: "REISE 2026 Video 105",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2474.mp4",
    alt: "REISE 2026 Video 106",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2475.mp4",
    alt: "REISE 2026 Video 107",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2476.mp4",
    alt: "REISE 2026 Video 108",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2479.mp4",
    alt: "REISE 2026 Video 109",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2480.mp4",
    alt: "REISE 2026 Video 110",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2481.mp4",
    alt: "REISE 2026 Video 111",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2482.mp4",
    alt: "REISE 2026 Video 112",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2483.mp4",
    alt: "REISE 2026 Video 113",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2484.mp4",
    alt: "REISE 2026 Video 114",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2485.mp4",
    alt: "REISE 2026 Video 115",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2486.mp4",
    alt: "REISE 2026 Video 116",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2487.mp4",
    alt: "REISE 2026 Video 117",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2497.mp4",
    alt: "REISE 2026 Video 118",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_2498.mp4",
    alt: "REISE 2026 Video 119",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5410.mp4",
    alt: "REISE 2026 Video 120",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5411.mp4",
    alt: "REISE 2026 Video 121",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5412.mp4",
    alt: "REISE 2026 Video 122",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5413.mp4",
    alt: "REISE 2026 Video 123",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5414.mp4",
    alt: "REISE 2026 Video 124",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5415.mp4",
    alt: "REISE 2026 Video 125",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5416.mp4",
    alt: "REISE 2026 Video 126",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5417.mp4",
    alt: "REISE 2026 Video 127",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5419.mp4",
    alt: "REISE 2026 Video 128",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5420.mp4",
    alt: "REISE 2026 Video 129",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5422.mp4",
    alt: "REISE 2026 Video 130",
    caption: "REISE event video moment"
  },
  {
    src: "/images/gallery/reise/videos/IMG_5423.mp4",
    alt: "REISE 2026 Video 131",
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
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

      {/* Click-to-Expand Lightbox Overlay */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePhotoIndex(null);
          }}
          className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex items-center justify-center select-none animate-in fade-in duration-200"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors duration-200"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-4 p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors duration-200"
            aria-label="Previous item"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Media Display Frame */}
          <div className="max-w-5xl max-h-[85vh] px-4 flex flex-col items-center gap-4">
            {isVideoSrc(activeItem.src) ? (
              <video
                key={activeItem.src}
                src={activeItem.src}
                controls
                autoPlay
                playsInline
                className="max-w-full max-h-[72vh] rounded-lg shadow-2xl bg-black"
              />
            ) : (
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-w-full max-h-[72vh] object-contain rounded-lg shadow-2xl"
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
            className="absolute right-4 p-3 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors duration-200"
            aria-label="Next item"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </section>
  );
}

export default GallerySection;
