/**
 * Vida Heydari Contemporary (VHC Art Gallery) — Verified Data Catalog
 * All exhibition records, represented artists, art fairs, and gallery details verified against vhc.art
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
        "Featuring seventeen Indian contemporary practitioners including Deepti Munot, Dhruti Mahajan, Gauri Gandhi, Gauri Kulkarni, Hansika Mangwani, Harshit Bondre, Ketaki Pimpalkhare, Manasa Priya Dhulipalla, Mandar Kadam, Michelle Boyle, and peers, this closing chapter turns directly toward physical form.",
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
        "The second installment of VHC's trilogy gathers Deepashri Dixit, Priyanka Bardiya, Puneeta Ranjan, Rachana Bajaj, Saloni Lodha, Shamira Dharap, Shubhankar Chandere, Smita Kinkale, Snehal Kulkarni, Sujyot Parkhe, and Veena Chandran around questions of ecological intimacy.",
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
        "With contributions from Abhishek Pandey, Aparajita JM, Charudatt Pande, Harshada Arvind Kolapkar, Kisalay Vora, Monali Meher, Nandakumar P K, Narendra Dengle, Parth Palsay, Ruby Ram, Ruddhi Vichare, Sameer Gorde, Shilpa Bawane, Uday Banerjee, Vaishnavi Walvekar, and Yash Raj, Memory examines domestic architecture and recalled rituals.",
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
        "In What Remains Tender, Samim Alam Beg's terracotta and stoneware sculptural meditations converse with Vivek V C's tactile material interventions.",
        "Both practices foreground subtle gestures of care—inviting close inspection of seams, weathering, and atmospheric light."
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
        "Thorns, stems, and ceremonial motifs become instruments of quiet assertion, bridging Iranian contemporary sensibilities with Indian audiences."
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
        "Appearing convenes Iranian, European-Indian, and Indian voices—Katayoun Karami, Monali Meher, Arieno Kera, Ritika Sharma, and Sejal Parekh.",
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
        "Printmaking on Hahnemühle rag, portraiture, and textile installations transform the gallery into an intimate site of shared authorship."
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
      origin: "USA / India · b. 1980",
      medium: "Mixed Media · Sculpture & Paper",
      image: "assets/images/art-aparajita.jpg",
      focal: "center 16%",
      exhibitionSlug: "silent-meander",
      exhibitionTitle: "Silent Meander (2025)",
      vhcUrl: "https://www.vhc.art/-artists/aparajita-jain-mahajan",
      bio: "Aparajita JM (b. 1980, New York) is an abstract mixed-media artist. She earned her BFA in Film, Animation and Video from the Rhode Island School of Design (RISD) in 2003 and continued her studies at the Art Students League of New York, creating tactile works rooted in organic topography, sediment, and quiet natural rhythms."
    },
    {
      name: "Kanan Koteshwar",
      origin: "India · b. 1985",
      medium: "Mixed Media · Textile & Installation",
      image: "assets/images/art-kanan.jpg",
      focal: "center 20%",
      exhibitionSlug: "",
      exhibitionTitle: "",
      vhcUrl: "https://www.vhc.art/-artists/kanan-koteshwar",
      bio: "Kanan Koteshwar (b. 1985, Dabhoi, India) trained at Maharaja Sayajirao University (MSU) of Baroda. Her practice investigates cultural linguistics, hand-wrought materiality, and contemplative architectural geometry through restrained paper, thread, and relief works."
    },
    {
      name: "Katayoun Karami",
      origin: "Iran · b. 1967",
      medium: "Photography · Installation",
      image: "assets/images/art-katayoun.jpg",
      focal: "58% 24%",
      exhibitionSlug: "crescendo",
      exhibitionTitle: "Crescendo (2025)",
      vhcUrl: "https://www.vhc.art/-artists/katayoun-karami",
      bio: "Katayoun Karami (b. 1967, Tehran) trained in architecture at Middle East Technical University. Working across conceptual photography, video, and layered glass installation, she explores memory, gender, identity, and the social conditions shaping personal perception."
    },
    {
      name: "Khosrow Hassanzadeh",
      origin: "Iran · 1963–2023",
      medium: "Mixed Media · Silkscreen",
      image: "assets/images/art-khosrow.jpg",
      focal: "center 16%",
      exhibitionSlug: "",
      exhibitionTitle: "",
      vhcUrl: "https://www.vhc.art/-artists/khosrow-hassanzadeh",
      bio: "Khosrow Hassanzadeh (1963–2023, Tehran) held degrees in Painting and Persian Literature and stood among the most influential Iranian artists of his generation. His pop-inflected silkscreens and mixed-media works are held in major museum collections worldwide."
    },
    {
      name: "Lu Xinjian",
      origin: "China · b. 1977",
      medium: "Acrylic · Urban Cartography",
      image: "assets/images/art-lu-xinjian.jpg",
      focal: "center 18%",
      exhibitionSlug: "indna",
      exhibitionTitle: "InDNA (2024)",
      vhcUrl: "https://www.vhc.art/-artists/lu-xinjian",
      bio: "Born in 1977 in Jiangsu province, China, Lu Xinjian studied at the Nanjing Arts Institute (2000) and the Design Academy Eindhoven, Netherlands (2005). His celebrated City DNA canvases translate satellite topographies of global metropolises into rhythmic geometric codes."
    },
    {
      name: "Monali Meher",
      origin: "India / Europe · b. 1969",
      medium: "Performance · Installation & Video",
      image: "assets/images/art-monali.jpg",
      focal: "center 22%",
      exhibitionSlug: "appearing",
      exhibitionTitle: "Appearing (2025–2026)",
      vhcUrl: "https://www.vhc.art/-artists/monali-meher",
      bio: "Monali Meher (b. 1969, Pune) completed her BFA in Painting at Sir J. J. School of Art, Mumbai in 1990. Working across performance, wrapped found objects, textile installation, photography, and video, she examines time, migration, and transformation."
    },
    {
      name: "Pooya Aryanpour",
      origin: "Iran · b. 1971",
      medium: "Mirror Mosaic · Sculpture & Painting",
      image: "assets/images/art-pooya.jpg",
      focal: "center 12%",
      exhibitionSlug: "elysian-fruit-roaring-river",
      exhibitionTitle: "Elysian Fruit — Roaring River (2024)",
      vhcUrl: "https://www.vhc.art/-artists/pooya-aryanpour",
      bio: "Pooya Aryanpour (b. 1971, Tehran) holds a Master's degree in Painting from Azad University, Tehran (1999) and is an artist and university lecturer. Blending traditional Persian ayeneh-kari mirror craft with contemporary abstraction, his luminous sculptures refract architectural light."
    },
    {
      name: "Samim Alam Beg",
      origin: "India · b. 1998",
      medium: "Sculpture · Red Stoneware",
      image: "assets/images/art-samim.jpg",
      focal: "center 18%",
      exhibitionSlug: "what-remains-tender",
      exhibitionTitle: "What Remains Tender (2026)",
      vhcUrl: "https://www.vhc.art/-artists/samim-alam-beg",
      bio: "Born in 1998 in Murshidabad, West Bengal, Samim Alam Beg earned both his BFA (2020) and MFA (2022) in Sculpture from Rabindra Bharati University, Kolkata. Working with stoneware, earth pigments, and cast forms, he probes ruin, labour, and fragile domestic memory."
    },
    {
      name: "Vivek Vilasini",
      origin: "India · b. 1964",
      medium: "Multimedia · Sculpture & Photography",
      image: "assets/images/art-vivek.jpg",
      focal: "center 18%",
      exhibitionSlug: "",
      exhibitionTitle: "",
      vhcUrl: "https://www.vhc.art/-artists/vivek-vilasini",
      bio: "Multimedia artist Vivek Vilasini studied sculpture and traditional Indian craft practices after training earlier as a Marine Radio Officer in Kerala. His conceptual photography, sculpture, and large-scale installations examine cultural globalization and political memory."
    },
    {
      name: "Zhang Ji",
      origin: "China · b. 1978",
      medium: "Oil & Mixed Media · Mural Painting",
      image: "assets/images/art-zhang-ji.jpg",
      focal: "66% 18%",
      exhibitionSlug: "indna",
      exhibitionTitle: "InDNA (2024)",
      vhcUrl: "https://www.vhc.art/-artists/zhang-ji",
      bio: "Born in 1978 in Shandong, China, Zhang Ji graduated with a Master's degree in Mural Painting from the Central Academy of Fine Arts (CAFA) in 2008. His densely textured paintings initiate a dialogue between contemporary abstraction and spiritual iconography."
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
    phoneHref: "tel:+918530860888",
    whatsapp: "https://wa.me/918530860888",
    instagramGallery: "https://www.instagram.com/vhc.art/",
    instagramKitchen: "https://www.instagram.com/vhc.kitchen/",
    artsyUrl: "https://www.artsy.net/partner/vida-heydari-contemporary",
    artnetUrl: "https://www.artnet.com/galleries/vidaheydaricontemporary/",
    heroInterior: "assets/images/hero-gallery-1.jpg",
    heroInteriorAlt: "assets/images/hero-gallery-2.jpg",
    logo: "assets/images/vhc-logo.jpg",
    fairsAndHighlights: [
      { title: "Art Mumbai — Booth Presentation", detail: "Mumbai, India", year: "Nov 13 – 16, 2025" },
      { title: "India Art Fair — New Delhi", detail: "NSIC Exhibition Grounds, New Delhi", year: "Feb 6 – 9, 2025" },
      { title: "Art Mumbai — Gallery Program", detail: "Mumbai, India", year: "Nov 14 – 17, 2024" },
      { title: "India Art Fair — New Delhi", detail: "Featured Contemporary Gallery", year: "Feb 1 – 4, 2024" },
      { title: "AD Design Show — Mumbai", detail: "Design & Contemporary Art Showcase", year: "Sep 15 – 17, 2023" },
      { title: "Art Basel Hong Kong", detail: "International Fair Program", year: "Mar 21 – 25, 2023" },
      { title: "India Design ID — New Delhi", detail: "Curated Collector Presentation", year: "May 12 – 15, 2022" }
    ]
  };

  global.VHC_DATA = {
    exhibitions: EXHIBITIONS,
    artists: ARTISTS,
    gallery: GALLERY_INFO
  };
})(window);
