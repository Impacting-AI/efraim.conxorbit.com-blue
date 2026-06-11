/**
 * projects-data.js — L. Efraim Ltd.
 * Central data store for all project case studies.
 * Referenced by case-study.html to render individual project pages.
 * Keep [CLIENT TO CONFIRM] placeholders until client supplies real data.
 */

/* eslint-disable */
window.EFRAIM_PROJECTS = (function () {

  /* ---------------------------------------------------------------
     Helper: ordered list of slugs for prev/next navigation
  --------------------------------------------------------------- */
  var ORDER = [
    'da-vinci-towers',
    'herzliya-hills',
    'microsoft',
    'menora-tower',
    'intergreens',
    'tzahala-towers',
    'azrieli-rishonim',
    'eilat-shopping-center',
    'comverse-raanana',
    'nahariya-mall',
    'specialist-cladding',
    'high-rise-curtain-wall'
  ];

  var DATA = {

    /* ---------------------------------------------------------------  DA VINCI TOWERS  --------------------------------------------------------------- */
    'da-vinci-towers': {
      name: 'Da Vinci Towers',
      tagline: 'Unitised curtain wall engineered for a landmark Tel Aviv residential tower.',
      hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4',
      heroAlt: 'Da Vinci Towers — unitised curtain wall, Tel Aviv',
      badge: 'Residential · Tel Aviv',
      category: 'curtain-wall residential',
      facts: {
        client:    '[CLIENT TO CONFIRM]',
        location:  'Tel Aviv, Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Unitised Curtain Wall',
        materials: 'Aluminium, Double-glazed IGU',
        role:      'Façade Engineer — Concept to Fabrication'
      },
      challenge: [
        'The Da Vinci Towers project presented a multi-disciplinary engineering challenge: a high-rise residential tower demanding a unitised curtain wall system capable of resisting significant coastal wind loads while maintaining the architect\'s tight modular aesthetic across every elevation.',
        'Installation programme required each curtain-wall unit to be set within a ±2 mm positional tolerance — demanding parametric pre-fabrication sequencing and a custom alignment system developed in-house by L. Efraim to bridge the gap between the structural engineer\'s concrete tolerances and the façade\'s visual precision.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'Our engineering team modelled the full wind load profile across all floor levels using site-specific climatic data, producing a graded aluminium profile schedule that satisfies structural requirements while minimising system weight. Every curtain-wall unit was produced from 3D-extracted shop drawings generated directly from the parametric model, eliminating manual dimensioning errors across the full unitised panel set.',
      parametric: 'The parametric workflow rationalised the apparent architectural complexity into a small number of repeating unit families, reducing the number of unique fabrication types to a minimum. A Grasshopper-to-CAM pipeline automated cutting lists and CNC drilling patterns, ensuring dimensional consistency from design to delivery.',
      outcomes: [
        { value: '[x]',    unit: 'Fabrication',    label: 'Panel System Families' },
        { value: '±2 mm',  unit: 'Setting-out',    label: 'Installation Tolerance' },
        { value: '[x]%',   unit: 'Programme',      label: 'Schedule Adherence' }
      ],
      gallery: [
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Da Vinci Towers — elevation view' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3AkD6tRgOmHheoasIQwH6lC36L_pArqZ_eRU9FQEtVJaDxVYTCBC4UHYB5CEjCUqvE9-Arq0nxV5vyoZOSevVcvCUNkQbEBx4NL1k_y6awc4uh1VgaxJdnloFoHdlQMhgVTy8Wpj21Q0MLekBpDTfQpA1frKI49uH-5uVEg89AAxySC8o8sl03JDaRuIzx0Ymj7fPyD3ska9v9JLlYrcQtHigphKTGPagRvSMHL4lCwBiVwB28CaeQcHpoxu5A54sNRSXOvRL4eQ', alt: 'Curtain wall panel detail' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Cladding connection detail' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Envelope geometry study' }
      ]
    },

    /* ---------------------------------------------------------------  HERZLIYA HILLS  --------------------------------------------------------------- */
    'herzliya-hills': {
      name: 'Herzliya Hills',
      tagline: 'Complex cladding and curtain wall for a mixed-use development with challenging geometry.',
      hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3AkD6tRgOmHheoasIQwH6lC36L_pArqZ_eRU9FQEtVJaDxVYTCBC4UHYB5CEjCUqvE9-Arq0nxV5vyoZOSevVcvCUNkQbEBx4NL1k_y6awc4uh1VgaxJdnloFoHdlQMhgVTy8Wpj21Q0MLekBpDTfQpA1frKI49uH-5uVEg89AAxySC8o8sl03JDaRuIzx0Ymj7fPyD3ska9v9JLlYrcQtHigphKTGPagRvSMHL4lCwBiVwB28CaeQcHpoxu5A54sNRSXOvRL4eQ',
      heroAlt: 'Herzliya Hills — mixed-use envelope',
      badge: 'Mixed-use · Herzliya',
      category: 'cladding curtain-wall',
      facts: {
        client:    '[CLIENT TO CONFIRM]',
        location:  'Herzliya, Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Specialist Cladding + Curtain Wall',
        materials: 'Aluminium, Glass, Composite Panels',
        role:      'Façade Engineer — Full Scope'
      },
      challenge: [
        'Herzliya Hills required L. Efraim to resolve a complex building envelope across a mixed-use programme — residential towers, retail podium, and connecting linkways — each with different structural grids and movement tolerances.',
        'The non-orthogonal geometry at the tower junctions demanded bespoke connection design at each transition zone, coordinating with the structural engineer and contractor to maintain watertightness and aesthetic continuity.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'We developed a unified envelope strategy that separated the residential curtain wall system from the retail cladding, resolving them into compatible profiles sharing a common fixing system. This allowed independent structural movement while maintaining a coherent visual language across both uses.',
      parametric: 'The curtain-wall corners and transition zones were modelled parametrically to extract accurate setting-out data and conflict-check the façade against the base build. The output fed directly into the fabrication drawings, eliminating the manual co-ordination stage that is typically a source of programme delay.',
      outcomes: [
        { value: '[x]',   unit: 'Envelope',   label: 'System Types Unified' },
        { value: '[x]',   unit: 'Panels',     label: 'Unique Cladding Units' },
        { value: '[x]%',  unit: 'Programme',  label: 'Target Accuracy' }
      ],
      gallery: [
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3AkD6tRgOmHheoasIQwH6lC36L_pArqZ_eRU9FQEtVJaDxVYTCBC4UHYB5CEjCUqvE9-Arq0nxV5vyoZOSevVcvCUNkQbEBx4NL1k_y6awc4uh1VgaxJdnloFoHdlQMhgVTy8Wpj21Q0MLekBpDTfQpA1frKI49uH-5uVEg89AAxySC8o8sl03JDaRuIzx0Ymj7fPyD3ska9v9JLlYrcQtHigphKTGPagRvSMHL4lCwBiVwB28CaeQcHpoxu5A54sNRSXOvRL4eQ', alt: 'Herzliya Hills — curtain wall elevation' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Cladding corner detail' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Mixed-use podium cladding' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Aluminium fixing detail' }
      ]
    },

    /* ---------------------------------------------------------------  MICROSOFT  --------------------------------------------------------------- */
    'microsoft': {
      name: 'Microsoft',
      tagline: 'Full envelope engineering for a high-profile commercial campus.',
      hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_MxEeNIY0iVvx4gnhTiU4X4869soao2y7gjv6U8Dw0oosNzp4LC74f2TIHv5T-ZdbmHtSBX6ac9q7pQ76nlcmIjxu2TLrY9ivnwHS9eDKGFm0pCrxoG-iMn9XvaEcI5r66HqpEiu_U-CKYLNwYTjkMrV7iSCp1j3P_KzXbJHRjzYwNBJQNM4PX5ssoDjHHeP0DOz7pu3EWQvbP2TuUvGMEXX-LnZbp9QAWu78lj8XD1cwfKj4SMLt_MKbowZzWAUQorVqc8ed6U',
      heroAlt: 'Microsoft campus — curtain wall and structural glazing',
      badge: 'Commercial',
      category: 'curtain-wall commercial structural-glazing',
      facts: {
        client:    'Microsoft',
        location:  'Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Curtain Wall + Structural Glazing',
        materials: 'Aluminium, Structural Silicone, Float Glass',
        role:      'Façade Engineer — Design & Supervision'
      },
      challenge: [
        'The Microsoft campus required a prestige commercial envelope that balanced technical performance with a transparent, contemporary aesthetic — matching the global campus standards Microsoft applies worldwide.',
        'The structural glazing scope for the main atrium demanded full structural design responsibility including glass sizing, silicone joint calculations, and dead load transfer to the primary structure — all performed to both Israeli and European standards simultaneously.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'L. Efraim led the full envelope design from initial concept through fabrication documentation, providing Microsoft\'s project team with a single point of technical accountability across all façade systems. The curtain wall and structural glazing scopes were coordinated from the outset to share fixing lines, reducing the anchor count into the primary structure and simplifying the waterproofing interface.',
      parametric: 'The atrium structural glazing was modelled in full 3D to extract accurate glass panel geometry and verify the silicone joint widths across the full temperature movement range. The parametric model was updated at each design stage and used directly as the reference for fabrication.',
      outcomes: [
        { value: '[x]',   unit: 'Systems',    label: 'Façade Types Co-ordinated' },
        { value: '[x]',   unit: 'Panels',     label: 'Structural Glass Units' },
        { value: '[x]%',  unit: 'Compliance', label: 'Dual Standard (IL + EU)' }
      ],
      gallery: [
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_MxEeNIY0iVvx4gnhTiU4X4869soao2y7gjv6U8Dw0oosNzp4LC74f2TIHv5T-ZdbmHtSBX6ac9q7pQ76nlcmIjxu2TLrY9ivnwHS9eDKGFm0pCrxoG-iMn9XvaEcI5r66HqpEiu_U-CKYLNwYTjkMrV7iSCp1j3P_KzXbJHRjzYwNBJQNM4PX5ssoDjHHeP0DOz7pu3EWQvbP2TuUvGMEXX-LnZbp9QAWu78lj8XD1cwfKj4SMLt_MKbowZzWAUQorVqc8ed6U', alt: 'Microsoft campus elevation' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Structural glazing atrium' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Curtain wall elevation detail' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Connection fixing detail' }
      ]
    },

    /* ---------------------------------------------------------------  MENORA TOWER  --------------------------------------------------------------- */
    'menora-tower': {
      name: 'Menora Tower',
      tagline: 'Landmark high-rise envelope on the Tel Aviv skyline — Anak Group commission.',
      hero: 'top-bg.webp',
      heroAlt: 'Menora Tower, Tel Aviv — Anak Group façade',
      badge: 'Commercial · Tel Aviv',
      category: 'curtain-wall commercial',
      facts: {
        client:    'Anak Group',
        location:  'Tel Aviv, Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Aluminium Curtain Wall',
        materials: 'Aluminium, High-performance glazing',
        role:      'Façade Engineer — Full Scope'
      },
      challenge: [
        'Menora Tower demanded precision envelope engineering at landmark scale — a curtain wall system visible across the Tel Aviv skyline that needed to meet the stringent thermal, acoustic, and structural performance requirements the Anak Group required for a prestige commercial address.',
        'The tower geometry introduced challenging wind pressure distributions across upper floors, requiring a detailed wind engineering input that was integrated into the façade system design from the earliest stage.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'Working from concept through to full fabrication documentation, L. Efraim provided the Anak Group with complete facade engineering responsibility — thermal calculations, structural sizing of all aluminium members, glass specification, and interface co-ordination with the structural and MEP engineers on every floor plate.',
      parametric: 'The tower curtain wall was modelled parametrically to manage the floor-to-floor variation caused by the structural frame tolerances. The model fed directly into the shop drawing production, allowing the fabricator to begin CNC production without a manual redrawing stage.',
      outcomes: [
        { value: '[x]',   unit: 'Floors',      label: 'Curtain Wall Covered' },
        { value: '[x] m²', unit: 'Façade',     label: 'Total Envelope Area' },
        { value: '[x]',   unit: 'Systems',     label: 'Façade Types Integrated' }
      ],
      gallery: [
        { src: 'top-bg.webp', alt: 'Menora Tower — skyline elevation' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_MxEeNIY0iVvx4gnhTiU4X4869soao2y7gjv6U8Dw0oosNzp4LC74f2TIHv5T-ZdbmHtSBX6ac9q7pQ76nlcmIjxu2TLrY9ivnwHS9eDKGFm0pCrxoG-iMn9XvaEcI5r66HqpEiu_U-CKYLNwYTjkMrV7iSCp1j3P_KzXbJHRjzYwNBJQNM4PX5ssoDjHHeP0DOz7pu3EWQvbP2TuUvGMEXX-LnZbp9QAWu78lj8XD1cwfKj4SMLt_MKbowZzWAUQorVqc8ed6U', alt: 'Curtain wall panel detail' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Upper floor envelope' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Aluminium profile detail' }
      ]
    },

    /* ---------------------------------------------------------------  INTERGREENS  --------------------------------------------------------------- */
    'intergreens': {
      name: 'Intergreens',
      tagline: 'Parametric rationalisation of a complex building envelope with non-orthogonal geometry.',
      hero: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp',
      heroAlt: 'Intergreens — complex envelope geometry',
      badge: 'Envelope Geometry',
      category: 'cladding structural-glazing',
      facts: {
        client:    '[CLIENT TO CONFIRM]',
        location:  'Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Parametric Cladding + Structural Glazing',
        materials: 'Aluminium, Composite Panels, Glass',
        role:      'Façade Engineer — Parametric Design & Engineering'
      },
      challenge: [
        'The Intergreens project presented one of the most geometrically complex envelope challenges in the L. Efraim portfolio: a building form driven by non-orthogonal architectural geometry that resisted straightforward rationalisation into standard cladding modules.',
        'The architect\'s original surface description could not be realised as specified — panel warpage and joint widths exceeded manufacturability limits across a large proportion of the skin. L. Efraim\'s remit was to rationalise the geometry to a buildable system while preserving the visual intent of the original design.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'We rebuilt the architectural surface in a parametric environment, applying curvature analysis to identify the zones of maximum distortion. A rationalisation strategy was developed that replaced the original double-curved surface with a faceted approximation, reducing every panel to a flat unit while maintaining continuity across the full envelope.',
      parametric: 'The parametric workflow was central to the project outcome: the Grasshopper model drove the rationalisation, automatically generating the panel layout optimised for flatness, minimum joint variation, and a controlled number of unique panel types. The same model fed directly into the fabrication documentation, eliminating a manual translation stage.',
      outcomes: [
        { value: '[x]',   unit: 'Panel',      label: 'Unique Cladding Families' },
        { value: '100%',  unit: 'Panels',     label: 'Fabricated Flat (no warpage)' },
        { value: '[x]',   unit: 'Geometry',   label: 'Original Design Preserved' }
      ],
      gallery: [
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Intergreens — complex envelope geometry' },
        { src: 'banner-2.png', alt: 'Rationalised panel layout' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Facade panel joint detail' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Corner condition resolution' }
      ]
    },

    /* ---------------------------------------------------------------  TZAHALA TOWERS  --------------------------------------------------------------- */
    'tzahala-towers': {
      name: 'Tzahala Towers',
      tagline: 'Full envelope scope — concept through fabrication documentation for a multi-tower residential development.',
      hero: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp',
      heroAlt: 'Tzahala Towers — residential cladding',
      badge: 'Residential',
      category: 'curtain-wall residential',
      facts: {
        client:    '[CLIENT TO CONFIRM]',
        location:  'Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Curtain Wall',
        materials: 'Aluminium, Double-glazed IGU',
        role:      'Façade Engineer — Concept to Fabrication'
      },
      challenge: [
        'Tzahala Towers involved co-ordinating the envelope scope across multiple residential towers being built on a shared programme, each with its own structural contractor but requiring a visually unified façade system.',
        'Standardising the curtain-wall system across all towers while accommodating floor-to-floor height variations between blocks required a flexible profile family with documented tolerance protocols at every fixing interface.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'L. Efraim developed a single curtain wall profile family that could accommodate the height variations across towers through a system of adjustable brackets and standardised panel widths. A shared specification document was prepared for all contractors, with L. Efraim providing technical oversight during fabrication and installation across the full development.',
      parametric: 'The tower-wide co-ordination model was built parametrically, allowing each tower\'s elevation to be extracted as a unique drawing set while maintaining a single source-of-truth for the profile geometry. Changes at profile level propagated automatically to all towers, eliminating version conflicts.',
      outcomes: [
        { value: '[x]',   unit: 'Towers',     label: 'Co-ordinated' },
        { value: '[x]',   unit: 'Profile',    label: 'Shared System Families' },
        { value: '[x] m²', unit: 'Total',    label: 'Façade Area Engineered' }
      ],
      gallery: [
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Tzahala Towers — residential tower' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3AkD6tRgOmHheoasIQwH6lC36L_pArqZ_eRU9FQEtVJaDxVYTCBC4UHYB5CEjCUqvE9-Arq0nxV5vyoZOSevVcvCUNkQbEBx4NL1k_y6awc4uh1VgaxJdnloFoHdlQMhgVTy8Wpj21Q0MLekBpDTfQpA1frKI49uH-5uVEg89AAxySC8o8sl03JDaRuIzx0Ymj7fPyD3ska9v9JLlYrcQtHigphKTGPagRvSMHL4lCwBiVwB28CaeQcHpoxu5A54sNRSXOvRL4eQ', alt: 'Curtain wall corner detail' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Multi-tower elevation' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Aluminium profile system' }
      ]
    },

    /* ---------------------------------------------------------------  AZRIELI RISHONIM  --------------------------------------------------------------- */
    'azrieli-rishonim': {
      name: 'Azrieli Rishonim',
      tagline: 'Structural glazing and unitised curtain wall for a landmark retail and office complex.',
      hero: 'banner-2.png',
      heroAlt: 'Azrieli Rishonim, Rishon LeZion',
      badge: 'Commercial · Rishon LeZion',
      category: 'structural-glazing commercial curtain-wall',
      facts: {
        client:    'Azrieli Group',
        location:  'Rishon LeZion, Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Unitised Curtain Wall + Structural Glazing',
        materials: 'Aluminium, Structural Silicone, Low-E Glass',
        role:      'Façade Engineer — Detail Design & Supervision'
      },
      challenge: [
        'Azrieli Rishonim, L. Efraim\'s local landmark project in Rishon LeZion, demanded envelope engineering to match the high architectural standards of the Azrieli brand — a prestige mixed retail-and-office complex requiring both a high-performance curtain wall and a technically demanding structural glazing system for the main atrium.',
        'The atrium structural glazing required full structural design including independent glass sizing, silicone joint calculations, and integration into the base build structure — delivered to both Israeli and European codes.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'L. Efraim co-ordinated the curtain wall and structural glazing scopes from the earliest design stage, establishing a common fixing grid and interface protocol that simplified the site installation and reduced the number of sealant interface types to a minimum. Full technical responsibility was held throughout — from concept to completion.',
      parametric: 'The atrium structural glazing was modelled in full 3D to verify the glass panel geometry, confirm the silicone joint widths across the full temperature range, and produce the setting-out data for the steelwork contractor.',
      outcomes: [
        { value: '[x]',   unit: 'Atrium',     label: 'Structural Glass Panels' },
        { value: '[x]',   unit: 'Systems',    label: 'Façade Types Unified' },
        { value: '[x] m²', unit: 'Envelope', label: 'Total Façade Area' }
      ],
      gallery: [
        { src: 'banner-2.png', alt: 'Azrieli Rishonim — curtain wall elevation' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_MxEeNIY0iVvx4gnhTiU4X4869soao2y7gjv6U8Dw0oosNzp4LC74f2TIHv5T-ZdbmHtSBX6ac9q7pQ76nlcmIjxu2TLrY9ivnwHS9eDKGFm0pCrxoG-iMn9XvaEcI5r66HqpEiu_U-CKYLNwYTjkMrV7iSCp1j3P_KzXbJHRjzYwNBJQNM4PX5ssoDjHHeP0DOz7pu3EWQvbP2TuUvGMEXX-LnZbp9QAWu78lj8XD1cwfKj4SMLt_MKbowZzWAUQorVqc8ed6U', alt: 'Atrium structural glazing' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Aluminium profile detail' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Curtain wall corner panel' }
      ]
    },

    /* ---------------------------------------------------------------  EILAT SHOPPING CENTER  --------------------------------------------------------------- */
    'eilat-shopping-center': {
      name: 'Eilat Shopping Center',
      tagline: 'Large-scale retail envelope with solar-performance cladding across the complete building perimeter.',
      hero: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp',
      heroAlt: 'Eilat Shopping Center — specialist cladding',
      badge: 'Retail · Eilat',
      category: 'cladding commercial',
      facts: {
        client:    '[CLIENT TO CONFIRM]',
        location:  'Eilat, Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Ventilated Cladding',
        materials: 'Aluminium, Composite Panels, Solar Shading',
        role:      'Façade Engineer — Full Scope'
      },
      challenge: [
        'Eilat\'s extreme climate — intense solar radiation, high ambient temperatures, and demanding thermal cycles — required the Shopping Center\'s envelope to be engineered to a higher solar performance standard than typical Israeli commercial projects.',
        'The full-perimeter cladding scope required co-ordination across multiple building faces with different orientation, solar exposure, and wind loading profiles, each demanding a tailored cladding detail while maintaining a coherent system.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'We developed a ventilated cladding system with integrated solar shading elements tuned to each elevation\'s orientation. The thermal modelling confirmed the strategy, reducing peak summer heat gain significantly versus a conventional sealed cladding approach — a critical factor in Eilat\'s climate.',
      parametric: 'The shading element geometry was parametrically optimised for each elevation, with the model generating the required shading angles, element spacing, and fixings schedule for each orientation zone. Output fed directly into the fabrication drawings.',
      outcomes: [
        { value: '[x]%',  unit: 'Solar',      label: 'Heat Gain Reduction' },
        { value: '[x]',   unit: 'Elevations', label: 'Orientations Engineered' },
        { value: '[x] m²', unit: 'Envelope', label: 'Cladding Area' }
      ],
      gallery: [
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Eilat Shopping Center — cladding elevation' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3AkD6tRgOmHheoasIQwH6lC36L_pArqZ_eRU9FQEtVJaDxVYTCBC4UHYB5CEjCUqvE9-Arq0nxV5vyoZOSevVcvCUNkQbEBx4NL1k_y6awc4uh1VgaxJdnloFoHdlQMhgVTy8Wpj21Q0MLekBpDTfQpA1frKI49uH-5uVEg89AAxySC8o8sl03JDaRuIzx0Ymj7fPyD3ska9v9JLlYrcQtHigphKTGPagRvSMHL4lCwBiVwB28CaeQcHpoxu5A54sNRSXOvRL4eQ', alt: 'Solar shading element detail' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Composite panel fixing' },
        { src: 'banner-2.png', alt: 'Retail perimeter cladding' }
      ]
    },

    /* ---------------------------------------------------------------  COMVERSE RA'ANANA  --------------------------------------------------------------- */
    'comverse-raanana': {
      name: "Comverse Ra\u2019anana",
      tagline: "Corporate campus envelope with aluminium curtain wall and integrated solar shading.",
      hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_MxEeNIY0iVvx4gnhTiU4X4869soao2y7gjv6U8Dw0oosNzp4LC74f2TIHv5T-ZdbmHtSBX6ac9q7pQ76nlcmIjxu2TLrY9ivnwHS9eDKGFm0pCrxoG-iMn9XvaEcI5r66HqpEiu_U-CKYLNwYTjkMrV7iSCp1j3P_KzXbJHRjzYwNBJQNM4PX5ssoDjHHeP0DOz7pu3EWQvbP2TuUvGMEXX-LnZbp9QAWu78lj8XD1cwfKj4SMLt_MKbowZzWAUQorVqc8ed6U',
      heroAlt: "Comverse Ra\u2019anana — corporate campus",
      badge: "Office \u00b7 Ra\u2019anana",
      category: 'curtain-wall commercial structural-glazing',
      facts: {
        client:    'Comverse',
        location:  "Ra\u2019anana, Israel",
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Curtain Wall + Structural Glazing (Atrium)',
        materials: 'Aluminium, Solar Shading, Low-E Glass',
        role:      'Façade Engineer — Full Scope'
      },
      challenge: [
        "Comverse's Ra\u2019anana campus required a high-performance corporate façade that balanced the thermal demands of an Israeli summer against the need for generous natural light — a challenge addressed through an integrated solar shading strategy.",
        'The main atrium structural glazing required full structural design responsibility alongside the curtain wall engineering, making L. Efraim the single point of accountability for the entire envelope.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'We designed the curtain wall profile system and solar shading as a single integrated assembly, avoiding the typical co-ordination issues that arise when shading is added as an afterthought to a complete curtain wall. The atrium structural glazing was co-designed with the structural engineer from the earliest stage to minimise load transfer complexity.',
      parametric: 'Solar shading optimisation was performed parametrically across each elevation, balancing summer shading performance against winter daylight penetration. The resulting shading geometry was extracted directly into shop drawings.',
      outcomes: [
        { value: '[x]',   unit: 'Systems',    label: 'Unified Envelope Scope' },
        { value: '[x]%',  unit: 'Daylight',   label: 'Target Factor Achieved' },
        { value: '[x]',   unit: 'Atrium',     label: 'Structural Glass Panels' }
      ],
      gallery: [
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_MxEeNIY0iVvx4gnhTiU4X4869soao2y7gjv6U8Dw0oosNzp4LC74f2TIHv5T-ZdbmHtSBX6ac9q7pQ76nlcmIjxu2TLrY9ivnwHS9eDKGFm0pCrxoG-iMn9XvaEcI5r66HqpEiu_U-CKYLNwYTjkMrV7iSCp1j3P_KzXbJHRjzYwNBJQNM4PX5ssoDjHHeP0DOz7pu3EWQvbP2TuUvGMEXX-LnZbp9QAWu78lj8XD1cwfKj4SMLt_MKbowZzWAUQorVqc8ed6U', alt: "Comverse Ra\u2019anana — curtain wall" },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Solar shading system' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Atrium structural glazing' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Aluminium curtain wall detail' }
      ]
    },

    /* ---------------------------------------------------------------  NAHARIYA MALL  --------------------------------------------------------------- */
    'nahariya-mall': {
      name: 'Nahariya Mall',
      tagline: 'Ventilated cladding across the full perimeter of a regional shopping centre.',
      hero: 'top-bg.webp',
      heroAlt: 'Nahariya Mall — regional retail cladding',
      badge: 'Retail · Nahariya',
      category: 'cladding commercial',
      facts: {
        client:    '[CLIENT TO CONFIRM]',
        location:  'Nahariya, Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Ventilated Cladding',
        materials: 'Composite Panels, Aluminium Framing',
        role:      'Façade Engineer — Full Scope'
      },
      challenge: [
        'Nahariya Mall required a full-perimeter cladding solution that balanced visual impact with long-term durability — a ventilated system capable of withstanding the Mediterranean coastal environment while maintaining the retail aesthetic over a 25+ year service life.',
        'The large panel sizes required careful structural sizing of the aluminium framing to accommodate the wind loads across the exposed north and west elevations without visible deflection at mid-span.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'A ventilated aluminium-framed system with composite panels was selected and sized to the full wind load profile. The aluminium framing was kept to a concealed sub-frame to maintain the clean flush appearance specified by the architect.',
      parametric: 'The panel layout was rationalised parametrically to minimise cutting waste and simplify the fixing grid. The model was used to check panel flatness across the full temperature movement range before fabrication drawings were issued.',
      outcomes: [
        { value: '[x] m²', unit: 'Envelope', label: 'Cladding Perimeter' },
        { value: '[x]',   unit: 'Panel',     label: 'Composite Types' },
        { value: '[x]',   unit: 'Framing',   label: 'Aluminium Sections' }
      ],
      gallery: [
        { src: 'top-bg.webp', alt: 'Nahariya Mall — cladding elevation' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Composite panel system' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3AkD6tRgOmHheoasIQwH6lC36L_pArqZ_eRU9FQEtVJaDxVYTCBC4UHYB5CEjCUqvE9-Arq0nxV5vyoZOSevVcvCUNkQbEBx4NL1k_y6awc4uh1VgaxJdnloFoHdlQMhgVTy8Wpj21Q0MLekBpDTfQpA1frKI49uH-5uVEg89AAxySC8o8sl03JDaRuIzx0Ymj7fPyD3ska9v9JLlYrcQtHigphKTGPagRvSMHL4lCwBiVwB28CaeQcHpoxu5A54sNRSXOvRL4eQ', alt: 'Corner cladding detail' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Aluminium sub-frame detail' }
      ]
    },

    /* ---------------------------------------------------------------  SPECIALIST CLADDING  --------------------------------------------------------------- */
    'specialist-cladding': {
      name: 'Specialist Cladding Study',
      tagline: 'A recurring L. Efraim typology — complex architectural geometry resolved to a manufacturable cladding system.',
      hero: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp',
      heroAlt: 'Specialist cladding detail',
      badge: 'Specialist Cladding',
      category: 'cladding structural-glazing',
      facts: {
        client:    '[CLIENT TO CONFIRM]',
        location:  'Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Bespoke Cladding',
        materials: 'Aluminium, Specialist Finishes',
        role:      'Façade Engineer — Detail Design'
      },
      challenge: [
        'This project represents a recurring challenge type in the L. Efraim portfolio: an architect\'s cladding concept developed at design stage without regard for manufacturable geometry — requiring L. Efraim to intervene early in the detailed design phase to rescue the buildability of the skin.',
        'The initial geometry contained panels with double curvature, varying joint widths, and inconsistent module sizes across different elevations — all of which would have resulted in cost overruns and programme delays if taken to fabrication as drawn.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'L. Efraim re-engineered the cladding geometry from the architect\'s intent rather than the impractical geometry, identifying the minimum change required to achieve full manufacturability while preserving the visual character. Every intervention was documented and reviewed with the architect before being incorporated into the production drawings.',
      parametric: 'The rationalisation was performed entirely within a parametric environment, allowing rapid iteration and direct comparison between the original design and the proposed fabricatable version. The final geometry was adopted by the architect as a design improvement rather than a compromise.',
      outcomes: [
        { value: '[x]',   unit: 'Geometry',  label: 'Panels Rationalised' },
        { value: '100%',  unit: 'Panels',    label: 'Buildable — No Warpage' },
        { value: '[x]%',  unit: 'Cost',      label: 'Fabrication Saving' }
      ],
      gallery: [
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp', alt: 'Specialist cladding detail' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Panel geometry study' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Aluminium frame detail' },
        { src: 'banner-2.png', alt: 'Final cladding system' }
      ]
    },

    /* ---------------------------------------------------------------  HIGH-RISE CURTAIN WALL  --------------------------------------------------------------- */
    'high-rise-curtain-wall': {
      name: 'High-Rise Curtain Wall',
      tagline: 'Wind-load-governed unitised curtain wall system for a major Israeli high-rise.',
      hero: 'banner-2.png',
      heroAlt: 'High-rise curtain wall — unitised system',
      badge: 'Curtain Wall · Israel',
      category: 'curtain-wall cladding',
      facts: {
        client:    '[CLIENT TO CONFIRM]',
        location:  'Israel',
        year:      '[CLIENT TO CONFIRM]',
        area:      '[CLIENT TO CONFIRM] m²',
        system:    'Unitised Curtain Wall',
        materials: 'Aluminium, High-performance IGU',
        role:      'Façade Engineer — Full Scope'
      },
      challenge: [
        'At high-rise scale, curtain wall engineering is dominated by wind loading — and in particular by the amplified pressures at building corners and in the upper third of the tower, where wind speeds can exceed the basic site wind speed by 40% or more.',
        'This project required a carefully graded profile schedule with heavier sections in the high-load zones and lighter, leaner profiles lower down — a balance between structural performance and system cost that demands detailed load analysis, not conservative blanket assumptions.',
        '[Final project narrative and confirmed specifics — client to supply.]'
      ],
      approach: 'L. Efraim produced a full wind load map from first principles and applied it directly to the curtain wall sizing, avoiding the over-engineering that results from applying the peak-zone loads to the entire tower. The result was a lean, cost-effective profile schedule verified to the actual loads at every floor level.',
      parametric: 'The load map was parametrically linked to the profile selection model, so any change in the structural engineer\'s base wind data propagated automatically to the curtain wall profile sizes — enabling rapid re-checking at each design iteration without manual recalculation.',
      outcomes: [
        { value: '[x]',   unit: 'Profile',   label: 'Sizes in Final Schedule' },
        { value: '[x]%',  unit: 'Weight',    label: 'Aluminium Optimised vs. Uniform Section' },
        { value: '[x] m²', unit: 'Total',   label: 'Façade Engineered' }
      ],
      gallery: [
        { src: 'banner-2.png', alt: 'High-rise curtain wall — elevation' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-_MxEeNIY0iVvx4gnhTiU4X4869soao2y7gjv6U8Dw0oosNzp4LC74f2TIHv5T-ZdbmHtSBX6ac9q7pQ76nlcmIjxu2TLrY9ivnwHS9eDKGFm0pCrxoG-iMn9XvaEcI5r66HqpEiu_U-CKYLNwYTjkMrV7iSCp1j3P_KzXbJHRjzYwNBJQNM4PX5ssoDjHHeP0DOz7pu3EWQvbP2TuUvGMEXX-LnZbp9QAWu78lj8XD1cwfKj4SMLt_MKbowZzWAUQorVqc8ed6U', alt: 'Unitised panel system' },
        { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4', alt: 'Corner curtain wall unit' },
        { src: 'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp', alt: 'Aluminium profile detail' }
      ]
    }

  }; // end DATA

  /* ---------------------------------------------------------------
     Public API
  --------------------------------------------------------------- */
  return {
    get: function (slug) { return DATA[slug] || null; },
    order: ORDER,
    prev: function (slug) {
      var i = ORDER.indexOf(slug);
      return i > 0 ? DATA[ORDER[i - 1]] : DATA[ORDER[ORDER.length - 1]];
    },
    next: function (slug) {
      var i = ORDER.indexOf(slug);
      return i < ORDER.length - 1 ? DATA[ORDER[i + 1]] : DATA[ORDER[0]];
    }
  };

})();
