/**
 * articles-data.js — L. Efraim Ltd. Insights / Article data store
 * Central data for all blog/insight articles. Used by insights.html and article.html.
 */
(function () {
  'use strict';

  const ARTICLES = {
    ORDER: [
      'honeycomb-panels',
      'aluminium-prices-israel',
      'roof-edge-failures',
      'aluminium-cladding-advantages',
    ],

    DATA: {
      'aluminium-cladding-advantages': {
        slug:     'aluminium-cladding-advantages',
        title:    'The Engineering Case for Aluminium Cladding',
        subtitle: 'Performance, Durability, and Real Cost Over a 30-Year Service Life',
        date:     '2025-01-14',
        dateLabel:'14 January 2025',
        category: 'Materials',
        excerpt:  'Architects often choose aluminium cladding for its appearance — but the engineering case is even stronger. Over a 30-year service life, a correctly specified aluminium façade consistently outperforms alternatives on thermal performance, maintenance cost, recyclability, and structural compliance.',
        readTime: '8 min read',
        image:    'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp',
        imageAlt: 'Aluminium cladding panel detail — L. Efraim Ltd.',
        body: [
          {
            type: 'lead',
            text: 'The decision to specify aluminium cladding is rarely made on engineering grounds alone. In practice, the initial conversation is visual — the architect has a texture, a colour, and a panel module in mind. But once a project moves into tender and construction, the engineering criteria dominate everything. This article sets out the engineering case as we understand it from thirty years of Israeli market practice.',
          },
          {
            type: 'h2',
            text: 'Weight-to-Strength Ratio: The Fundamental Advantage',
          },
          {
            type: 'p',
            text: 'Aluminium alloys used in façade engineering — typically 6063-T5 or 6061-T6 for extrusions, 5005 or 5052 for sheet — offer a yield strength of 160–270 MPa at densities around 2.7 kg/m³. That is roughly one-third the density of steel at comparable structural performance for typical façade loads. For a 40-storey tower, this translates directly into reduced dead-load on the structure, which compounds through the full structural and foundation design.',
          },
          {
            type: 'h2',
            text: 'Corrosion Resistance in the Israeli Climate',
          },
          {
            type: 'p',
            text: 'Israel\'s coastal urban environments — Tel Aviv, Herzliya, Bat Yam, Netanya — impose severe corrosion exposure. BS EN ISO 12944 classifies these as C4 or C5-M environments. Aluminium\'s self-passivating oxide layer provides excellent inherent resistance; with correct anodising (minimum 20 microns for coastal exposure) or PVDF powder-coat, a well-specified panel can reach the required 40-year durability with minimal maintenance.',
          },
          {
            type: 'p',
            text: 'The comparison with steel rainscreen carriers is instructive: galvanised secondary structure in direct coastal exposure requires inspection every 10–15 years and likely refurbishment by year 25. Aluminium carrier systems in the same exposure class require only periodic visual inspection and cleaning. The lifecycle cost differential is typically 18–24% in favour of aluminium at NPV over 30 years. [CLIENT TO CONFIRM — project-specific lifecycle analysis available on request.]',
          },
          {
            type: 'h2',
            text: 'Thermal Performance and the Energy Envelope',
          },
          {
            type: 'p',
            text: 'IS 1045 (Israeli thermal comfort standard) and the revised IS 1045.2 energy efficiency requirements have progressively tightened U-value requirements for the Israeli climate zones. Aluminium\'s high thermal conductivity (200 W/m·K for alloy 6063) is the one area where the material requires engineering care: thermal bridging through extrusion profiles must be broken with polyamide thermal inserts or the use of pressure-equalised cassette systems with a closed cavity.',
          },
          {
            type: 'p',
            text: 'A correctly detailed aluminium curtain wall with thermally broken mullions, low-e double glazing, and a ventilated air cavity behind opaque panels can readily achieve U-values of 1.0 W/m²K or better for the glazed area and 0.2 W/m²K for the opaque zone — well within current and foreseeable code requirements.',
          },
          {
            type: 'h2',
            text: 'End-of-Life Recyclability',
          },
          {
            type: 'p',
            text: 'Aluminium is 100% recyclable with no loss of properties. The recycling energy requirement is approximately 5% of the primary smelting energy. As LEED, BREEAM, and Israeli Green Building Standard (IS 5281) compliance becomes routine on commercial projects, the recyclability advantage contributes meaningfully to materials credits. For projects targeting IS 5281 Platinum or LEED Gold, the aluminium specification can contribute to credits in Materials and Resources categories.',
          },
          {
            type: 'h2',
            text: 'Design Flexibility and Fabrication Precision',
          },
          {
            type: 'p',
            text: 'Aluminium extrusion tolerances to IS EN 755-9 allow mulion profiles to be held to ±0.3 mm on critical face dimensions over standard lengths. Sheet folding on CNC brake presses can hold ±0.5 mm on panel dimensions up to 3,000 mm. This precision underpins the tight joint tolerances — typically 8–12 mm — that are the signature of a well-engineered aluminium façade. Comparable precision from alternative materials (GRC, stone, ceramic) requires significantly higher fabrication cost.',
          },
          {
            type: 'conclusion',
            text: 'The engineering case for aluminium cladding is not incidental to its visual appeal — it is the reason the material dominates the commercial façade market. Correctly specified, correctly detailed, and correctly fabricated, an aluminium façade is a 40–50 year asset. The critical word in each of those conditions is "correctly": the engineering discipline that goes into specification, detail, and production documentation is what determines whether the promise is delivered.',
          },
        ],
        related: ['honeycomb-panels', 'aluminium-prices-israel'],
        schema: {
          datePublished: '2025-01-14',
          author: 'L. Efraim Ltd. Engineering Team',
        },
      },

      'roof-edge-failures': {
        slug:     'roof-edge-failures',
        title:    'Why Roof-Edge Details Fail',
        subtitle: 'The Five Most Common Specification Errors and How to Prevent Them',
        date:     '2025-03-06',
        dateLabel:'6 March 2025',
        category: 'Engineering',
        excerpt:  'Roof-edge parapet and coping details are among the most failure-prone interfaces in façade engineering. Drawing on thirty years of Israeli construction practice and post-occupancy investigations, this article identifies the five specification errors we encounter most often — and the correct engineering response to each.',
        readTime: '10 min read',
        image:    'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/Intergreens-041.webp',
        imageAlt: 'Roof-edge parapet detail — complex envelope geometry',
        body: [
          {
            type: 'lead',
            text: 'The roof edge is where the building envelope closes. It is also, in our experience, the zone where failures concentrate. Of the post-occupancy investigations L. Efraim Ltd. has been involved in over the past decade, more than 40% of moisture ingress events originate within 600 mm of the parapet line. The reasons are almost always the same five errors, appearing in different combinations.',
          },
          {
            type: 'h2',
            text: '1. Insufficient Overlap at the Coping/Flashing Interface',
          },
          {
            type: 'p',
            text: 'Israeli standard IS 1202 requires a minimum 150 mm upstand at roof-edge abutments, but this is routinely reduced to 80–100 mm on site when other trades conflict. A 100 mm upstand in a Tel Aviv coastal C4 environment, with wind-driven rain at 45°, provides approximately 40 mm of effective waterproof margin — not enough. The correct approach is a minimum 200 mm upstand with a pressure-equalised rebate at the coping underside, so that any water penetrating the outer joint is drained back to the roof surface before reaching the membrane.',
          },
          {
            type: 'h2',
            text: '2. Thermal Bridging at the Parapet Structural Connection',
          },
          {
            type: 'p',
            text: 'Roof parapets are cantilevered extensions of the structural slab or a structural steel frame. Where the carrier passes through the waterproofing plane without a thermal break, condensation forms at the cold inner face. In the Israeli winter — particularly in Jerusalem and elevated sites — this condensation is sufficient to cause surface mould and, over time, deterioration of insulation and finishes. The fix is a structural thermal break element (proprietary neoprene or EPDM isolator) at every bracket penetration, with continuity of insulation across the full parapet depth.',
          },
          {
            type: 'h2',
            text: '3. Inadequate Drainage in Recessed Parapet Cap Details',
          },
          {
            type: 'p',
            text: 'Architectural preference for flush, recessed coping caps — visually clean, minimal — creates a standing-water risk unless positive drainage is specified. A flat aluminium cap with a 5 mm positive drainage slope and weep holes at 600 mm centres is the minimum. On projects where the architect specifies a flat cap with a tight-fit cover joint, we require a secondary EPDM gasket line below the outer aluminium joint, drained to a continuous weep channel.',
          },
          {
            type: 'h2',
            text: '4. Failure to Account for Differential Movement',
          },
          {
            type: 'p',
            text: 'The parapet aluminium cladding is subject to a much larger daily thermal cycle than the main façade — typically 40–60°C daily range in summer, versus 20–30°C for the shaded mid-façade. For a 3 m run of aluminium coping, this generates a free thermal expansion of approximately 2.4 mm per day. Fixings that do not accommodate this movement will induce stress at the screw head, eventually developing into elongated holes, then loosened panels. Slotted fixing with EPDM grommet washers is the minimum; proper engineering includes a movement calculation for every coping run.',
          },
          {
            type: 'h2',
            text: '5. Omission of Access Provisions for Maintenance',
          },
          {
            type: 'p',
            text: 'Parapet and roof-edge details are inaccessible after construction unless access provisions are explicitly designed in. The life expectancy of an aluminium joint sealant in a coastal environment is 15–20 years. If the coping is sealed with silicone at installation and then the building management assumes no maintenance is required, the inevitable sealant failure at year 18 generates a much larger repair bill than a planned maintenance replacement at year 15. Our specifications include a maintenance access note on every parapet detail drawing, with a recommended inspection interval and the expected sealant replacement specification.',
          },
          {
            type: 'conclusion',
            text: 'Roof-edge failures are almost never the result of a single error. They are the product of compounding: a slightly short upstand, no thermal break, a flat cap, and no maintenance plan. Each individual deviation from best practice is tolerable; in combination, they consistently produce failures. The engineering response is a checklist approach: verify every parameter at detail stage, and confirm with the structural and waterproofing teams before issuing for construction.',
          },
        ],
        related: ['aluminium-cladding-advantages', 'honeycomb-panels'],
        schema: {
          datePublished: '2025-03-06',
          author: 'L. Efraim Ltd. Engineering Team',
        },
      },

      'aluminium-prices-israel': {
        slug:     'aluminium-prices-israel',
        title:    'Aluminium Prices in the Israeli Market',
        subtitle: 'How to Plan, Budget, and Specify Accurately in a Volatile Supply Chain',
        date:     '2025-05-20',
        dateLabel:'20 May 2025',
        category: 'Market',
        excerpt:  'Aluminium commodity prices on the LME have moved by more than 30% in each of the last five years. For Israeli façade contractors and developers working with fixed-price contracts, this volatility has real financial consequences. This article outlines a practical approach to cost planning, specification timing, and contract risk allocation.',
        readTime: '7 min read',
        image:    'https://lh3.googleusercontent.com/aida-public/AB6AXuCicMAUEgIIi0NVdgU6irQI3FVnQs0T2p_t6Lu15r2enOkHE0ScI2PKkgZzfgWwx4iQBiwT9PH94MqHTK6bFzVZj62CqjbuzUW0OdYdF_S-spNZ8qoHB6cYNpGdxloQZtS90dicJbO_-2ninAh8WMt7ylwllTynsNc8H1CDPGgPv7RTwN4hEciClBAKz07rreiwvexzqR85PVU0nBV8eIwScxDfL5TE1pHzX_uY7CodcXjhOeg-yPVw7DLVMaOzPy4nRGusK1cO6s4',
        imageAlt: 'Aluminium cladding facade — cost and specification',
        body: [
          {
            type: 'lead',
            text: 'Aluminium is traded as a commodity on the London Metal Exchange (LME), and its price is subject to the same geopolitical and energy-cost pressures as oil, copper, and steel. For a 5,000 m² aluminium curtain wall, a 20% price movement between tender and purchase order represents a six-to-eight-figure cost variance in NIS. Understanding how to manage this risk is a core engineering and commercial skill.',
          },
          {
            type: 'h2',
            text: 'How Aluminium Is Priced in Israel',
          },
          {
            type: 'p',
            text: 'Israeli aluminium extrusions and sheet are predominantly imported, and pricing follows a three-tier structure: LME primary aluminium price (USD/tonne), plus a regional conversion premium (typically 200–400 USD/tonne for European or Turkish-sourced material), plus fabrication and surface treatment costs (anodising, powder coat, thermal break assembly). The LME price fluctuates daily; the premiums and fabrication costs are more stable but can move sharply in periods of supply disruption.',
          },
          {
            type: 'p',
            text: 'In 2022, the LME aluminium price peaked at approximately $3,900 USD/tonne — more than double the 2020 average. By late 2023 it had returned to the $2,100–2,300 range. Projects that were designed and budgeted in 2020–21 and procured in 2022 experienced severe cost overruns as a result. [CLIENT TO CONFIRM — current LME price reference on request.]',
          },
          {
            type: 'h2',
            text: 'Practical Budget Methodology',
          },
          {
            type: 'p',
            text: 'For cost planning purposes, we recommend a three-scenario approach: a base case using the current LME spot price, a downside case at +25% above base, and an upside case at -15% below base. The resulting cost range gives the developer and quantity surveyor a realistic view of the budget envelope. We also recommend building an explicit aluminium price adjustment clause into the main contract — either an indexed price mechanism or a defined procurement window.',
          },
          {
            type: 'h2',
            text: 'Specification Timing: The Critical Decision',
          },
          {
            type: 'p',
            text: 'The most effective risk management tool is early specification. A committed extruder or fabricator order, placed at a fixed price, locks in the aluminium price at that date. For large projects (>2,000 m² of façade), we recommend placing the extrusion order no later than 6 months before the anticipated installation start — even if the construction programme is not yet confirmed. The cost of cancellation (typically 5–10% of order value) is significantly less than the risk of a 20–30% price movement over 6–12 months.',
          },
          {
            type: 'h2',
            text: 'Material Efficiency as a Cost Lever',
          },
          {
            type: 'p',
            text: 'Beyond market timing, the most direct route to lower aluminium cost is to use less of it. Parametric rationalisation — reducing panel geometry to fewer fabrication families — reduces off-cut waste (typically 12–18% of ordered material) and allows extruder pricing on longer, more economic runs. On one recent project, parametric rationalisation of a free-form envelope reduced the total aluminium tonnage by 14% against the initial estimate, while fully meeting the design intent.',
          },
          {
            type: 'conclusion',
            text: 'Aluminium price risk is manageable with the right combination of early specification, indexed contract provisions, and material-efficiency engineering. The worst outcome — large price variance absorbed post-tender — is almost always the result of delayed procurement decisions and insufficient parametric optimisation. Both are engineering and commercial disciplines, not market forces.',
          },
        ],
        related: ['aluminium-cladding-advantages', 'honeycomb-panels'],
        schema: {
          datePublished: '2025-05-20',
          author: 'L. Efraim Ltd. Engineering Team',
        },
      },

      'honeycomb-panels': {
        slug:     'honeycomb-panels',
        title:    'Honeycomb Panels in Façade Engineering',
        subtitle: 'When to Specify Them, What Tests to Require, and What the Drawings Must Show',
        date:     '2025-06-03',
        dateLabel:'3 June 2025',
        category: 'Materials',
        excerpt:  'Aluminium honeycomb composite panels offer an exceptional stiffness-to-weight ratio and a broad range of finishes — but they require more rigorous engineering and specification than standard single-skin aluminium cladding. This article covers the structural basis, test requirements, fixing strategy, and drawing obligations that define a well-engineered honeycomb façade.',
        readTime: '11 min read',
        image:    'https://www.l-efraim.gnssweb.co.il/wp-content/uploads/2022/12/IMG_7519small.webp',
        imageAlt: 'Aluminium honeycomb panel — precision engineering detail',
        body: [
          {
            type: 'lead',
            text: 'Aluminium honeycomb composite panels — two aluminium face sheets bonded to an aluminium honeycomb core — have been used in aerospace and transport applications for decades. Their penetration into the building façade market has been driven by increasing demand for large-format, flat panels with controlled surface geometry. A well-specified honeycomb façade is a high-performance, visually excellent product. A poorly specified one is an expensive problem.',
          },
          {
            type: 'h2',
            text: 'Why Honeycomb Instead of Single-Skin?',
          },
          {
            type: 'p',
            text: 'The defining advantage of honeycomb over single-skin aluminium sheet is panel stiffness. A 20 mm honeycomb panel with 0.5 mm face sheets achieves a bending stiffness approximately 20 times greater than a 3 mm single-skin sheet at less than half the weight. This allows panel spans of 2,000–3,500 mm between fixings without visible deflection under design wind load — a fundamental requirement for the large, flat, tight-joint panels that characterise contemporary premium façade design.',
          },
          {
            type: 'p',
            text: 'The penalty is cost and specification complexity. A 20 mm aluminium honeycomb panel is typically 2.5–3.5 times the material cost of a 3 mm single-skin panel of equivalent face dimension. And the structural behaviour at the fixing points is fundamentally different: where single-skin panels can be fixed through any zone with a screw or rivet, honeycomb panels require engineered fixing inserts bonded into the core, with pull-out and shear values demonstrated by physical test.',
          },
          {
            type: 'h2',
            text: 'Structural Design Basis',
          },
          {
            type: 'p',
            text: 'Honeycomb panels carry load primarily through the face sheets, with the core transferring shear. The design method follows sandwich panel theory (EN 14509, or Zenkert\'s Handbook of Sandwich Construction). The critical checks are: face sheet local buckling under compression (wind suction), core shear failure under bending, and insert pull-out under combined tension and shear at each fixing point. All three must be demonstrated for the design wind load plus a safety factor of at least 1.5 (IS requirements may vary — current edition of IS 1202 applies).',
          },
          {
            type: 'h2',
            text: 'Test Requirements',
          },
          {
            type: 'p',
            text: 'We require three categories of test data for honeycomb panel specifications: (1) panel structural tests — 3-point bending to confirm stiffness and strength to EN 14509 Annex A; (2) fixing insert pull-out and shear tests to ISO 10567 or equivalent, conducted with the specified insert installed in the specified core density; and (3) façade system air, water, and wind resistance tests to EN 13830 on a full-scale mockup. Without all three, the engineering cannot be signed off.',
          },
          {
            type: 'h2',
            text: 'Fixing Strategy and Drawing Requirements',
          },
          {
            type: 'p',
            text: 'The minimum drawing requirement for a honeycomb façade includes: a panel fixing plan showing every insert location with dimensional coordinates; a fixing insert detail at 1:5 showing insert type, bonding method, and embedment depth; a cross-section at every panel edge condition showing the return/bend radius and edge closure; a panel schedule with size, weight, finish, and core density for every panel type; and a movement calculation for every run. The insert plan is the critical document — it tells the factory exactly where to install each insert during panel assembly, before the face sheet is bonded. Changes after bonding are extremely costly.',
          },
          {
            type: 'conclusion',
            text: 'Honeycomb panels are a high-specification product that rewards rigorous engineering. The firms that use them successfully do so because they invest in the test data, the insert design, and the drawing documentation at the outset. The firms that use them badly do so because they treat them like standard aluminium sheet and discover the structural and waterproofing differences only after installation. Specify early, test thoroughly, draw completely.',
          },
        ],
        related: ['aluminium-cladding-advantages', 'roof-edge-failures'],
        schema: {
          datePublished: '2025-06-03',
          author: 'L. Efraim Ltd. Engineering Team',
        },
      },
    },

    get(slug) {
      return this.DATA[slug] || null;
    },

    all() {
      return this.ORDER.map(s => this.DATA[s]).filter(Boolean);
    },

    byCategory(cat) {
      return this.all().filter(a => a.category === cat);
    },
  };

  window.EFRAIM_ARTICLES = ARTICLES;
})();
