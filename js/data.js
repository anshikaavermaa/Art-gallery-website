/**
 * Vida Heydari Contemporary (VHC Art Gallery) — Curated Data Catalog
 * All exhibition records, represented artists, and gallery facts sourced from vhc.art
 */
(function (global) {
  "use strict";

  var EXHIBITIONS = [
    {
      index: "01",
      slug: "not-in-plain-sight",
      title: "(Not) In Plain Sight",
      artists: "Prajith Elampilal & Ramansh Bhargava",
      dates: "November 28, 2026 – January 2, 2027",
      status: "Current Exhibition",
      category: "Duo Exhibition",
      filterGroup: "painting",
      venue: "VHC Main Gallery, Koregaon Park, Pune",
      image: "assets/images/ex-not-in-plain-sight.jpg",
      colors: ["#1e2328", "#d9d4c7", "#c44d34"],
      summary:
        "A two-person exhibition examining perception, peripheral architecture, and the fragile threshold between what is deliberately revealed and what quietly persists out of frame.",
      essay: [
        "Bringing together recent works by Prajith Elampilal and Ramansh Bhargava, (Not) In Plain Sight investigates how spatial memory and surface tension hold meanings that evade immediate gaze.",
        "Through layered pigments, architectural fragments, and tactile paper surfaces, both artists invite viewers in Koregaon Park to slow their reading of the room and notice quiet shifts in light and scale."
      ]
    },
    {
      index: "02",
      slug: "where-the-body-begins-body",
      title: "Where the Body Begins: Body",
      artists: "17-Artist Group Exhibition",
      dates: "October 24, 2026 – November 21, 2026",
      status: "Past Exhibition",
      category: "Group Exhibition",
      filterGroup: "group",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-body-begins-body.jpg",
      colors: ["#2b211c", "#e7dfd5", "#b85c48"],
      summary:
        "The culminating chapter of a three-part curatorial trilogy examining embodiment, gesture, vulnerability, and corporal presence across painting, sculpture, and mixed media.",
      essay: [
        "Featuring seventeen Indian contemporary practitioners including Ketaki Pimpalkhare, Yogesh Ramkrishna, Gauri Gandhi, Mandar Kadam, and Michelle Boyle, this closing chapter turns directly toward physical form.",
        "Rather than treating anatomy as static portraiture, the works register movement, fatigue, intimacy, and resilience as living sculptural records."
      ]
    },
    {
      index: "03",
      slug: "where-the-body-begins-nature",
      title: "Where the Body Begins: Nature",
      artists: "12-Artist Group Exhibition",
      dates: "September 19, 2026 – October 17, 2026",
      status: "Past Exhibition",
      category: "Group Exhibition",
      filterGroup: "group",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-body-begins-nature.jpg",
      colors: ["#203025", "#e2e6d5", "#6a8a5e"],
      summary:
        "Twelve artists trace ecological entanglements, botanical systems, and the reciprocal imprint between landscape and human habitation.",
      essay: [
        "The second installment of VHC's trilogy gathers Deepashri Dixit, Priyanka Bardiya, Smita Kinkale, Sujyot Parkhe, Veena Chandran, and peers around questions of ecological intimacy.",
        "Organic pigments, woven fibers, and geological studies frame nature not as distant scenery, but as an active archive of coexistence."
      ]
    },
    {
      index: "04",
      slug: "where-the-body-begins-memory",
      title: "Where the Body Begins: Memory",
      artists: "16-Artist Group Exhibition",
      dates: "August 8, 2026 – September 12, 2026",
      status: "Past Exhibition",
      category: "Group Exhibition",
      filterGroup: "group",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-body-begins-memory.jpg",
      colors: ["#232227", "#ebe6dc", "#8f7a68"],
      summary:
        "Opening the Where the Body Begins trilogy, sixteen artists probe personal archives, inherited objects, and what time selectively obscures.",
      essay: [
        "With contributions from Aparajita JM, Monali Meher, Narendra Dengle, Kisalay Vora, and Uday Banerjee, Memory examines domestic architecture and recalled rituals.",
        "Through faded photographic transfers, textile imprints, and delicate assemblage, the exhibition reveals how recollection reshapes material truth."
      ]
    },
    {
      index: "05",
      slug: "what-remains-tender",
      title: "What Remains Tender",
      artists: "Samim Alam Beg & Vivek V C",
      dates: "June 20, 2026 – August 1, 2026",
      status: "Past Exhibition",
      category: "Duo Exhibition",
      filterGroup: "painting",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-what-remains-tender.jpg",
      colors: ["#292623", "#f0e8dc", "#c98b5b"],
      summary:
        "Samim Alam Beg and Vivek V C reflect on fragility, quiet domestic labour, and material tenderness held under pressure.",
      essay: [
        "In What Remains Tender, Samim Alam Beg's nuanced tonal surfaces converse with Vivek V C's tactile sculptural interventions.",
        "Both practices foreground subtle gestures of care—inviting close inspection of edges, seams, and atmospheric light."
      ]
    },
    {
      index: "06",
      slug: "green-weapons",
      title: "Green Weapons",
      artists: "Sara Abbasian",
      dates: "March 7, 2026 – June 6, 2026",
      status: "Past Exhibition",
      category: "Solo Exhibition",
      filterGroup: "solo",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-green-weapons.jpg",
      colors: ["#19291e", "#e5eadb", "#5c946e"],
      summary:
        "Iranian contemporary artist Sara Abbasian builds a lush, unsettling botanical vocabulary exploring resilience, tension, and cross-cultural symbolism.",
      essay: [
        "Green Weapons brings Sara Abbasian's incisive visual language to Pune, pairing dense emerald tonalities with stark compositional precision.",
        "Thorns, stems, and ceremonial motifs become instruments of quiet assertion, bridging Iranian contemporary sensibilities with Indian collectors."
      ]
    },
    {
      index: "07",
      slug: "what-surface-remembers",
      title: "What Surface Remembers",
      artists: "Ravi Morya",
      dates: "January 17, 2026 – February 21, 2026",
      status: "Past Exhibition",
      category: "Solo Exhibition",
      filterGroup: "sculpture",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-what-surface-remembers.jpg",
      colors: ["#262421", "#e6dfd3", "#9b5e40"],
      summary:
        "Ravi Morya's solo presentation traces erosion, mineral patina, and architectural memory embedded in tactile ceramic and mixed-media reliefs.",
      essay: [
        "Every surface carries the history of contact, weathering, and repair. Ravi Morya works with earth-toned clays, raw pigments, and scored strata.",
        "Displayed across VHC's daylight-bathed walls, the works shift character continuously from morning clarity to late afternoon warmth."
      ]
    },
    {
      index: "08",
      slug: "appearing",
      title: "Appearing",
      artists: "Arieno Kera · Katayoun Karami · Monali Meher · Ritika Sharma · Sejal Parekh",
      dates: "November 29, 2025 – January 10, 2026",
      status: "Past Exhibition",
      category: "Group Exhibition",
      filterGroup: "group",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-appearing.jpg",
      colors: ["#1f1c24", "#ede8ea", "#b84556"],
      summary:
        "Five women artists across geographies interrogate visibility, veiled narratives, performance residue, and self-representation.",
      essay: [
        "Appearing convenes Iranian, Dutch-Indian, and Indian voices—Katayoun Karami, Monali Meher, Arieno Kera, Ritika Sharma, and Sejal Parekh.",
        "Across photography, mirror works, and textile installations, each work questions who is granted visibility within public and domestic space."
      ]
    },
    {
      index: "09",
      slug: "crescendo",
      title: "Crescendo",
      artists: "Katayoun Karami",
      dates: "September 27, 2025 – November 22, 2025",
      status: "Past Exhibition",
      category: "Solo Exhibition",
      filterGroup: "solo",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-crescendo.jpg",
      colors: ["#1a1a1d", "#eae7e1", "#c73e3a"],
      summary:
        "Tehran-based visual artist Katayoun Karami builds rhythmic repetition across photography and sculptural installation to trace cultural memory.",
      essay: [
        "Katayoun Karami's solo showcase Crescendo orchestrates visual cadence through serial compositions, layered glass, and poetic photographic inversion.",
        "The exhibition amplifies quiet everyday resistance into an enveloping spatial crescendo inside the Koregaon Park gallery."
      ]
    },
    {
      index: "10",
      slug: "mothering",
      title: "MOTHERING",
      artists: "Aravani Art Project · Chathuri Nissansala · Liactuallee · Roghayeh Najdi · Shivangi Ladha",
      dates: "August 7, 2025 – September 5, 2025",
      status: "Past Exhibition",
      category: "Group Exhibition",
      filterGroup: "group",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-mothering.jpg",
      colors: ["#2c1d22", "#f2e8df", "#d46a4e"],
      summary:
        "An international collective inquiry into care, kinship, matrilineal strength, and chosen community across South Asia and Iran.",
      essay: [
        "Bringing together Aravani Art Project alongside Chathuri Nissansala, Liactuallee, Roghayeh Najdi, and Shivangi Ladha, MOTHERING expands care beyond biology.",
        "Vibrant mural gestures, embroidery, and portraiture transform the gallery into an intimate site of shared authorship."
      ]
    },
    {
      index: "11",
      slug: "waypoint",
      title: "Waypoint",
      artists: "Farbod Elkaei",
      dates: "June 7, 2025 – July 26, 2025",
      status: "Past Exhibition",
      category: "Solo Exhibition",
      filterGroup: "painting",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-waypoint.jpg",
      colors: ["#152230", "#e6ecf0", "#4b7ea8"],
      summary:
        "Farbod Elkaei maps transit, displacement, and horizon lines in atmospheric oil and mixed-media compositions.",
      essay: [
        "Waypoint positions painting as a navigational instrument—capturing moments of pause between departure and arrival.",
        "Cool mineral blues and stark horizon structures echo architectural thresholds throughout VHC."
      ]
    },
    {
      index: "12",
      slug: "silent-meander",
      title: "Silent Meander",
      artists: "Aparajita JM",
      dates: "February 22, 2025 – April 19, 2025",
      status: "Past Exhibition",
      category: "Solo Exhibition",
      filterGroup: "sculpture",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-silent-meander.jpg",
      colors: ["#24231e", "#ebe7dd", "#8a795d"],
      summary:
        "Aparajita JM traces quiet rivers, organic line work, and meditative ceramic and paper forms that unfold slowly across the gallery floor.",
      essay: [
        "In Silent Meander, Aparajita JM turns attention to subtle curvature, sediment, and natural flow.",
        "Her restrained palette and tactile hand-built forms reward unhurried contemplation."
      ]
    },
    {
      index: "13",
      slug: "indna",
      title: "InDNA",
      artists: "Lu Xinjian & Zhang Ji",
      dates: "March 16, 2024 – June 16, 2024",
      status: "Past Exhibition",
      category: "Duo Exhibition",
      filterGroup: "painting",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-indna.jpg",
      colors: ["#121824", "#eef0f2", "#e03f3f"],
      summary:
        "Chinese contemporary artists Lu Xinjian and Zhang Ji bridge urban cartography, algorithmic DNA, and bold geometric abstraction.",
      essay: [
        "InDNA pairs Lu Xinjian's iconic City DNA aerial labyrinths with Zhang Ji's expressive painterly abstractions.",
        "The exhibition exemplifies Vida Heydari Contemporary's commitment to cross-border dialogue between India, Iran, and East Asia."
      ]
    },
    {
      index: "14",
      slug: "elysian-fruit-roaring-river",
      title: "Elysian Fruit — Roaring River",
      artists: "Pooya Aryanpour",
      dates: "February 10, 2024 – March 10, 2024",
      status: "Past Exhibition",
      category: "Solo Exhibition",
      filterGroup: "sculpture",
      venue: "VHC Main Gallery, Pune",
      image: "assets/images/ex-elysian-fruit.jpg",
      colors: ["#1f1c2e", "#f4efe6", "#d9534f"],
      summary:
        "Renowned Iranian artist Pooya Aryanpour brings kaleidoscopic mirror mosaics, calligraphic sculpture, and paradise gardens to Pune.",
      essay: [
        "Rooted in Persian architectural craft and contemporary urban mythology, Pooya Aryanpour's solo show refracts light across faceted mirror sculptures.",
        "A landmark presentation bridging Tehran and Pune's contemporary cultural landscapes."
      ]
    }
  ];

  var ARTISTS = [
    {
      name: "Aparajita JM",
      origin: "India",
      medium: "Sculpture · Ceramic & Paper",
      featured: true,
      image: "assets/images/art-aparajita.jpg",
      bio: "Aparajita JM explores organic topography, sediment, and quiet rhythmic forms in hand-built ceramic, paper, and natural mineral pigments."
    },
    {
      name: "Kanan Koteshwar",
      origin: "India",
      medium: "Painting · Mixed Media",
      featured: false,
      image: "assets/images/art-kanan.jpg",
      bio: "Kanan Koteshwar's practice examines cultural linguistics, tactile materiality, and contemplative architectural geometry, notably in Prakrut / Samakrut."
    },
    {
      name: "Katayoun Karami",
      origin: "Iran",
      medium: "Photography · Installation",
      featured: true,
      image: "assets/images/art-katayoun.jpg",
      bio: "Tehran-based artist Katayoun Karami interrogates identity, memory, and veiled perspectives through conceptual photography and layered glass installations."
    },
    {
      name: "Khosrow Hassanzadeh",
      origin: "Iran",
      medium: "Mixed Media · Silkscreen",
      featured: false,
      image: "assets/images/art-khosrow.jpg",
      bio: "Internationally acclaimed Iranian contemporary master whose bold pop-inflected silkscreens and installations are held in the British Museum and LACMA."
    },
    {
      name: "Lu Xinjian",
      origin: "China",
      medium: "Acrylic · Urban Cartography",
      featured: false,
      image: "assets/images/art-lu-xinjian.jpg",
      bio: "Shanghai-based artist renowned for his City DNA series translating satellite topographies of global metropolises into vibrant geometric mazes."
    },
    {
      name: "Monali Meher",
      origin: "India / Netherlands",
      medium: "Performance · Sculpture & Textile",
      featured: true,
      image: "assets/images/art-monali.jpg",
      bio: "Multidisciplinary artist working across performance, wrapped objects, photography, and installation to probe migration, memory, and transformation."
    },
    {
      name: "Pooya Aryanpour",
      origin: "Iran",
      medium: "Mirror Mosaic · Sculpture",
      featured: false,
      image: "assets/images/art-pooya.jpg",
      bio: "Pooya Aryanpour reimagines traditional Persian ayeneh-kari (mirror work) and calligraphy into kinetic contemporary sculptures and luminous canvases."
    },
    {
      name: "Samim Alam Beg",
      origin: "India",
      medium: "Painting · Drawing",
      featured: false,
      image: "assets/images/art-samim.jpg",
      bio: "Samim Alam Beg builds intimate, atmospheric studies of daily labour, quiet surfaces, and tender spatial recollections."
    },
    {
      name: "Vivek Vilasini",
      origin: "India",
      medium: "Sculpture · Photography & Installation",
      featured: false,
      image: "assets/images/art-vivek.jpg",
      bio: "Trained in traditional sculpture before turning to multidisciplinary conceptual works, Vivek Vilasini probes cultural globalization and political memory."
    },
    {
      name: "Zhang Ji",
      origin: "China",
      medium: "Oil & Mixed Media",
      featured: true,
      image: "assets/images/art-zhang-ji.jpg",
      bio: "Zhang Ji constructs densely textured canvases where calligraphic gesture meets industrial pigment and existential landscape."
    }
  ];

  var GALLERY_INFO = {
    name: "Vida Heydari Contemporary",
    shortName: "VHC Art Gallery",
    founded: "December 2020",
    founder: "Vida Heydari",
    address: "Marvel Alaina, Lane 8, Koregaon Park, Pune, Maharashtra 411001, India",
    addressShort: "Marvel Alaina, Lane 8, Koregaon Park, Pune",
    hours: "Monday – Saturday, 10:00 AM – 6:30 PM",
    email: "info@vhc.art",
    phone: "(+91) 853 086 0888",
    instagramGallery: "https://www.instagram.com/vhc.art",
    instagramKitchen: "https://www.instagram.com/vhc.kitchen",
    heroInterior: "assets/images/hero-gallery-1.jpg",
    heroInteriorAlt: "assets/images/hero-gallery-2.jpg",
    logo: "assets/images/vhc-logo.jpg",
    fairsAndHighlights: [
      { title: "India Art Fair, New Delhi", detail: "Featured Gallery Showcase", year: "2024–2026" },
      { title: "STIR Delhi Offsite — Confluences & Terraform", detail: "Curated Satellite Presentation", year: "2025" },
      { title: "The Stands, Mumbai — From Debris We Rise", detail: "M. Pravat · Curated with Anushka Rajendran", year: "2024" },
      { title: "Where the Body Begins (Trilogy)", detail: "Memory · Nature · Body — 45+ Artists", year: "2026" },
      { title: "VHC Kitchen & Lounge Collaboration", detail: "Contemporary European Alfresco Dining", year: "Ongoing" },
      { title: "Cross-Cultural Program", detail: "India · Iran · China · Europe", year: "Est. 2020" }
    ]
  };

  global.VHC_DATA = {
    exhibitions: EXHIBITIONS,
    artists: ARTISTS,
    gallery: GALLERY_INFO
  };
})(window);
