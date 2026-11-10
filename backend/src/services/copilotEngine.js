// Intelligent, Comprehensive Food Packaging Copilot Brain
// Answers any food packaging, preservation, shelf-life, material, and regulatory question.
// Supports:
// 1. Natural greetings and general conversational handling
// 2. Explanation modes: 'simple' (Plain & Actionable), 'technical' (In-Depth Food Science), 'regulatory' (FSSAI & CPCB)
// 3. Domain breadth: barrier engineering (OTR/WVTR), micro-perforations, anti-fog, MAP, mono-materials, recycling, converters, food vulnerabilities

export function getCopilotAnswer(query, mode = 'simple', foodProfile = null, packagingResult = null) {
  const q = (query || '').toLowerCase().trim();

  // 1. Empty query
  if (!q) {
    return {
      text: "I'm your KAVACH AI Packaging Copilot. Ask me anything about food packaging materials, shelf-life math, barrier limits, MAP gases, or recyclability standards!",
      followUps: [
        "What is the difference between OTR and WVTR?",
        "Which packaging materials are 100% recyclable in India?",
        "How do micro-perforations keep fruits crisp?"
      ]
    };
  }

  // 2. Natural Greetings & Introductions (Fixes "hi" bullshit response)
  const greetingWords = [
    'hi', 'hello', 'hey', 'hii', 'hiii', 'hi there', 'hello there', 'hey there',
    'good morning', 'good afternoon', 'good evening', 'namaste', 'greetings',
    'yo', 'sup', 'howdy', 'who are you', 'what can you do', 'help', 'start',
    'hi kavach', 'hello kavach'
  ];
  const isGreeting = greetingWords.includes(q) || 
                     greetingWords.some(g => q === g || q.startsWith(g + ' ') || q.startsWith(g + '!') || q.startsWith(g + ',') || q.startsWith(g + '.'));

  if (isGreeting) {
    if (mode === 'technical') {
      return {
        text: `Hello! I'm your **KAVACH Technical Packaging Copilot**.\n\nI specialize in food packaging engineering, bio-physical kinetics, and polymer barrier science. I can assist you with:\n\n- **Permeation Modeling:** Calculating equilibrium OTR, WVTR, and GAB moisture sorption isotherms.\n- **Equilibrium MAP (EMAP):** Respiration quotient (RQ) balancing, laser micro-perforation density, and O2/CO2 transmission rates.\n- **Polymer Architecture:** Multi-layer laminate structures, mono-oriented PE/PP, AlOx/SiOx barrier depositions, and EVOH co-extrusions.\n- **Compliance & Standards:** ASTM D3985 (OTR), ASTM F1249 (WVTR), IS 9845 overall migration limits, and CPCB PWM Rules 2022.\n\nWhat packaging specification or kinetic challenge are you evaluating?`,
        followUps: [
          "How to calculate equilibrium OTR for high-respiration produce?",
          "Derive moisture sorption isotherm equations for powders",
          "Compare WVTR of 12µm AlOx-PET vs metallized BOPP",
          "Explain overall migration testing protocols under IS 9845"
        ]
      };
    } else if (mode === 'regulatory') {
      return {
        text: `Hello! I'm your **KAVACH Regulatory & Compliance Copilot**.\n\nI can help you navigate Indian and international statutory standards governing food contact packaging:\n\n- **FSSAI (Packaging) Regulations 2018:** Schedule I, II, and IV positive lists, virgin resin mandates, and ink safety requirements.\n- **Overall Migration Limits (OML):** 60 mg/kg or 10 mg/dm² testing under BIS standard IS 9845.\n- **CPCB Plastic Waste Management Rules 2022:** Category I (Rigid), Category II (Flexible mono-material), and Category III (Multi-layer) EPR liabilities.\n\nWhich compliance standard or migration limit would you like to review?`,
        followUps: [
          "What are the specific migration limits under FSSAI Schedule IV?",
          "How to achieve 100% CPCB Category II recyclable status?",
          "Can recycled plastics be used for food contact in India?",
          "What laboratory tests are mandatory before commercial retail?"
        ]
      };
    } else {
      return {
        text: `Hello! I'm your **KAVACH Packaging AI Copilot**.\n\nI'm here to answer any questions across food packaging, shelf-life extension, and materials. You can ask me about:\n\n- **Keeping Food Fresh:** How to stop chips from going soggy, prevent fresh produce from rotting, or protect milk powders from clumping.\n- **Eco-Friendly Materials:** What materials are 100% recyclable in India (like mono-PE) to avoid plastic penalties.\n- **Packaging Types:** Pouches, trays, MAP gas flushing, micro-perforations, and anti-fog films.\n- **FSSAI Food Safety:** Rules on food contact safety and migration limits.\n\nWhat food or packaging problem can I help you solve today?`,
        followUps: [
          "How do I extend shelf life without chemical preservatives?",
          "What is micro-perforated film and why is it used?",
          "Which packaging materials are 100% recyclable in India?",
          "How does storage temperature affect food shelf life?"
        ]
      };
    }
  }

  // 3. Off-Topic Guidance (Polite boundary guidance)
  const offTopicKeywords = [
    'weather in', 'who is the president', 'write python code', 'write javascript', 'react component',
    'cricket score', 'ipl match', 'football score', 'movie review', 'tell me a joke about',
    'solve this equation', 'homework', 'stock market', 'bitcoin price', 'recipe for cooking',
    'how to cook', 'capital of', 'translate this to french', 'dating advice', 'play a game',
    'write an essay on', 'who won'
  ];

  const isOffTopic = offTopicKeywords.some(k => q.includes(k));
  if (isOffTopic) {
    return {
      text: "I'd love to chat, but I'm specialized specifically in **food packaging engineering, shelf-life preservation, materials, and FSSAI/CPCB regulations**! Feel free to ask me anything about keeping food fresh, choosing recyclable pouches, moisture/oxygen barriers, or storage conditions.",
      followUps: [
        "What is micro-perforated film?",
        "How can I extend shelf life without chemicals?",
        "Which packaging materials are 100% recyclable in India?"
      ]
    };
  }

  // 4. Micro-Perforated Films / Breathability
  if (q.includes('micro-perforat') || q.includes('microperforat') || q.includes('perforat') || q.includes('breathe') || q.includes('breathable') || q.includes('laser hole')) {
    if (mode === 'technical') {
      return {
        text: `**Technical Formulation: Laser Micro-Perforated Breathable Films**\n\n- **Physical Mechanism:** Micro-perforations (typically 50-80 µm diameter drilled via CO2 laser) alter the film's gas permeability independently of base polymer solubility-diffusion kinetics. Transmission through macro-pores occurs primarily via hydrodynamic effusion (Graham's law), where flux is proportional to hole area and pressure gradient.\n- **Gas Selectivity (β = P_CO2 / P_O2):** While standard polyethylene has a selectivity ratio around 4 to 6, perforated films exhibit an effective ratio near 0.85 to 1.0. This prevents high CO2 accumulation (> 10%) while admitting sufficient O2 (> 2-3%) to avert anaerobic fermentation (lactic/alcoholic).\n- **Target Equilibrium:** Tailored for high-respiration produce (mangoes, sweet potatoes, mushrooms) where film permeability must match tissue O2 consumption (R_O2) at storage temperature.`,
        followUps: [
          "How is perforation density (holes per m²) calculated?",
          "Why is anti-fog surfactant mandatory with micro-perforated liners?",
          "How does temperature abuse shift the compensation point?"
        ]
      };
    } else {
      return {
        text: `**Micro-Perforated Breathable Packaging**\n\nMicro-perforated films have microscopic, laser-drilled pinholes that are invisible to the naked eye.\n\n- **Why it matters:** Fresh fruits and vegetables are alive and continue breathing after harvest, consuming oxygen and releasing carbon dioxide and moisture. If sealed in airtight plastic, they quickly suffocate, rot, and smell bad.\n- **How it works:** The micro-holes let in just enough fresh oxygen while venting out excess humidity and gas. This puts the food into a gentle "resting sleep" (Equilibrium MAP), extending freshness from days to weeks.\n- **Ideal foods:** Fresh mangoes, cherry tomatoes, sweet potatoes, mushrooms, and leafy greens.`,
        followUps: [
          "Why is anti-fog coating needed with micro-perforations?",
          "Can micro-perforated film be recycled in India?",
          "What happens if fresh fruit is sealed in airtight plastic?"
        ]
      };
    }
  }

  // 5. Anti-Fog Coating
  if (q.includes('anti-fog') || q.includes('antifog') || q.includes('fog') || q.includes('droplet') || q.includes('condensation') || q.includes('water inside')) {
    if (mode === 'technical') {
      return {
        text: `**Anti-Fog Surfactant Technology (Interfacial Tension Reduction)**\n\n- **Surface Energy Physics:** Untreated polymers (LDPE, BOPP, PET) have low critical surface tension (30-38 mN/m). When warm moisture encounters a cold film, high water surface tension (72 mN/m) causes a high contact angle (> 60°), forming discrete light-scattering droplets (fogging).\n- **Active Additives:** Non-ionic food-grade surfactants (sorbitan esters, glycerol monooleate) migrate to the inner surface. They lower the liquid-solid contact angle to < 10°, forcing condensed moisture into a continuous, ultra-thin transparent film.\n- **Biological Benefit:** Eliminates droplet coalescence that drizzles back onto produce surfaces, cutting free water activity (a_w) at the product skin and preventing botrytis and fungal sporulation.`,
        followUps: [
          "Difference between internal masterbatch vs external gravure anti-fog coating?",
          "How long does anti-fog effectiveness last in cold storage?",
          "Does anti-fog migration affect heat seal integrity?"
        ]
      };
    } else {
      return {
        text: `**Anti-Fog Packaging Technology**\n\nAnti-fog is a safe, food-grade treatment applied to the inside of the packaging film.\n\n- **The Problem:** When cold packaged food meets warmer air, humidity condenses into thousands of tiny droplets (like steam on a mirror). These droplets drip onto food, causing slimy rot, mold, and cloudy unappealing packs.\n- **The Solution:** Anti-fog breaks the surface tension of water, flattening droplets into an invisible, ultra-thin sheet of moisture.\n- **Result:** Crystal-clear shelf appearance so customers see fresh food, and zero water droplets dripping to cause spoilage!`,
        followUps: [
          "Is anti-fog coating safe for food contact under FSSAI?",
          "How does anti-fog work with breathable films?",
          "Does anti-fog affect plastic recyclability?"
        ]
      };
    }
  }

  // 6. Recyclability, Mono-Materials & CPCB EPR Regulations
  if (q.includes('recycl') || q.includes('mono-material') || q.includes('mono material') || q.includes('epr') || q.includes('plastic waste') || q.includes('pwm') || q.includes('eco-friendly') || q.includes('sustainable') || q.includes('cpcb')) {
    if (mode === 'technical' || mode === 'regulatory') {
      return {
        text: `**Circularity & EPR Regulations: Mono-Polymer Architecture**\n\n- **The Regulatory Mandate:** Under India's **Plastic Waste Management (PWM) Amendment Rules 2022**, brand owners face strict Extended Producer Responsibility (EPR) recycling targets. Multi-material laminates (e.g. PET/Alu/PE or BOPP/Met-PET/PE) are classified as Category III (unrecyclable multi-layered plastic), subject to mandatory phase-outs and steep environmental compensation penalties.\n- **The Engineering Solution:** Transitioning to **Mono-Material (All-PE or All-PP)** structures classified under **Category II (Flexible plastic packaging of single polymer)**.\n- **Barrier Substitution:** Machine-Direction Oriented PE (MDO-PE) or Biaxially Oriented PE (BOPE) vacuum-deposited with AlOx (Aluminum Oxide) or SiOx provides OTR < 1 cc/m²·day and WVTR < 1 g/m²·day while remaining 100% repulpable and recyclable in standard municipal polyethylene reclaim streams.`,
        followUps: [
          "Which Indian converters supply commercial MDO-PE barrier films?",
          "What is the cost delta between multi-layer laminates and mono-PE?",
          "How do CPCB EPR credit certificates work for food brands?"
        ]
      };
    } else {
      return {
        text: `**100% Recyclable Packaging (Mono-Materials & India's EPR Rules)**\n\n- **Traditional packaging problem:** Most shiny food pouches glue together aluminum foil, polyester, and plastic. Because these layers cannot be separated, they cannot be recycled and end up in landfills.\n- **The Mono-Material solution:** Using a single plastic type (like 100% Polyethylene) throughout all layers. It looks and protects just like conventional pouches, but municipal recyclers in India can easily melt and recycle it.\n- **Save money on taxes:** India's Plastic Waste Rules require brands to recycle what they produce. Using certified mono-materials frees you from heavy plastic taxes and environmental penalties!`,
        followUps: [
          "Can mono-material PE pouches protect food as well as foil?",
          "Which Indian converters supply mono-PE films?",
          "How do I register packaging under CPCB EPR?"
        ]
      };
    }
  }

  // 7. WVTR (Water Vapor Transmission Rate) & Moisture Protection
  if (q.includes('wvtr') || q.includes('water vapor') || q.includes('moisture') || q.includes('humidity') || q.includes('caking') || q.includes('clumping') || q.includes('soggy') || q.includes('crisp')) {
    if (mode === 'technical') {
      return {
        text: `**WVTR (Water Vapor Transmission Rate) & Isotherm Kinetics**\n\n- **Definition & ASTM Standard:** WVTR measures the steady-state mass rate of water vapor transmission through a film area per day (g/m²·day), standardized at 38°C and 90% RH (ASTM F1249 / ISO 15106 infrared sensor method).\n- **Fickian Diffusion:** $J = -D \\frac{dc}{dx} = \\frac{P_{WV} \\cdot \\Delta p}{L}$ where permeability coefficient $P = D \\cdot S$.\n- **Product Vulnerability Thresholds:**\n  - **Dry powders & snacks (a_w 0.15 - 0.25):** Critical moisture limit is typically 3.5 - 4.5% moisture. Requires WVTR < 0.5 - 1.0 g/m²·day.\n  - **Living produce:** High barrier causes internal water pooling and rot; requires controlled WVTR of 10 - 25 g/m²·day or vented micro-pores.`,
        followUps: [
          "How to calculate shelf life using Guggenheim-Anderson-de Boer (GAB) isotherms?",
          "Compare WVTR of 50µm LDPE vs 75µm Co-ex EVOH film",
          "What is the impact of pinholes and flex-cracking on WVTR?"
        ]
      };
    } else {
      return {
        text: `**WVTR (Water Vapor Transmission Rate) Explained**\n\nWVTR measures how easily moisture in the air can pass through your packaging film.\n\n- **For dry foods (chips, crackers, milk powder, spices):** You need an **ultra-low WVTR**. If moisture seeps in, powder turns into hard rocks and chips go soggy and stale in days.\n- **For fresh produce (fruits & vegetables):** You need a **balanced WVTR**. If the bag is 100% moisture-tight, trapped water droplets cause mold and rotting; if it's too porous, the fruit shrivels and loses weight.\n\nKAVACH calculates the exact moisture barrier so food stays fresh without overspending on thick plastic.`,
        followUps: [
          "What is a good WVTR target for spices and milk powder?",
          "How does hot Indian summer humidity affect moisture barrier?",
          "What is OTR and how does it compare to WVTR?"
        ]
      };
    }
  }

  // 8. OTR (Oxygen Transmission Rate) & Rancidity
  if (q.includes('otr') || q.includes('oxygen') || q.includes('oxidation') || q.includes('rancid') || q.includes('stale') || q.includes('flavor loss') || q.includes('color loss')) {
    if (mode === 'technical') {
      return {
        text: `**OTR (Oxygen Transmission Rate) & Lipid Autoxidation Kinetics**\n\n- **ASTM Standard:** Measured via coulometric sensor per ASTM D3985 at 23°C and 0% / 50% RH, expressed in cc/m²·day·atm.\n- **Oxidative Degradation:** Unsaturated fatty acids undergo free-radical autoxidation (initiation, propagation, hydroperoxide formation, and secondary breakdown into volatile hexanal and aldehydes that produce rancidity).\n- **Barrier Categorization:**\n  - **Ultra-High Barrier (OTR < 1 cc):** Al-foil (0.01), AlOx-PET (0.5), EVOH (0.2-1.0 dry).\n  - **Medium Barrier (OTR 10 - 50 cc):** Polyamide (Nylon-6), standard metallized BOPP.\n  - **Low Barrier / Permeable (OTR > 1000 cc):** Standard LDPE (3000-5000 cc), tailored for living produce aerobic homeostasis.`,
        followUps: [
          "How does relative humidity degrade EVOH oxygen barrier?",
          "Calculate residual headspace O2 after nitrogen flush",
          "What OTR is required to prevent hexanal development in roasted nuts?"
        ]
      };
    } else {
      return {
        text: `**OTR (Oxygen Transmission Rate) Explained**\n\nOTR measures how much oxygen can seep through your packaging film.\n\n- **The Danger of Oxygen:** Oxygen reacts with fats and oils in food, causing **rancidity**—that terrible stale, cardboard-like smell and taste in fried snacks, nuts, oils, and dairy. It also causes natural food colors to fade away.\n- **Low OTR Films:** High-barrier packaging (like metallized films or EVOH coatings) acts like a shield against oxygen, keeping flavors crisp and fresh for 6 to 12 months without adding chemical preservatives!`,
        followUps: [
          "What OTR does roasted cashews or whole milk powder need?",
          "How does nitrogen flushing work with low OTR packaging?",
          "What is the difference between OTR and WVTR?"
        ]
      };
    }
  }

  // 9. Nitrogen Flushing / Modified Atmosphere Packaging (MAP)
  if (q.includes('nitrogen') || q.includes('map') || q.includes('modified atmosphere') || q.includes('gas flush') || q.includes('gas mix') || q.includes('vacuum')) {
    return {
      text: `**Modified Atmosphere Packaging (MAP) & Gas Balance**\n\nMAP replaces normal air inside the package with a customized protective gas mixture:\n\n- **For Dry Snacks, Chips, and Powders:** Pumping in **100% food-grade Nitrogen (N2)** drives residual oxygen below 0.5%. Nitrogen is an inert gas that creates a protective cushion preventing mechanical crushing while stopping oil rancidity for up to a year.\n- **For Fresh Produce:** An equilibrium gas blend (3-5% O2 and 4-7% CO2, balance N2) slows down respiration kinetics so produce stays in a dormant resting state without suffocating.\n- **For Meats & Ready-to-Eat Foods:** Blends of 70% N2 and 30% CO2 inhibit aerobic bacteria and mold growth without chemical additives.`,
      followUps: [
        "How much does nitrogen flushing machinery cost for small food businesses?",
        "Why can't fresh produce be packed under 100% nitrogen?",
        "What residual oxygen analyzer is used on packaging lines?"
      ]
    };
  }

  // 10. FSSAI & Food Contact Compliance
  if (q.includes('fssai') || q.includes('regulation') || q.includes('standard') || q.includes('legal') || q.includes('migration') || q.includes('is 9845') || q.includes('bis')) {
    return {
      text: `**FSSAI (Packaging) Regulations 2018 & Key Requirements**\n\n1. **Overall Migration Limit (OML):** Chemical transfer from packaging into food must not exceed **60 mg/kg** (or 10 mg/dm²), verified under BIS testing method **IS 9845** using food simulants (distilled water, 3% acetic acid, 10% ethanol, and rectified olive oil/heptane).\n2. **Virgin Food-Grade Polymer Mandate:** Any plastic layer directly contacting food must be made from certified virgin resins conforming to IS standards (e.g. IS 10146 for PE, IS 10910 for PP).\n3. **Heavy Metal Safety:** Sum of Lead, Cadmium, Mercury, and Hexavalent Chromium in packaging materials or printing inks must not exceed 100 ppm.\n4. **Exterior Printing Only:** Inks must never contact the food surface directly.`,
      followUps: [
        "How is IS 9845 overall migration testing conducted?",
        "Can post-consumer recycled (PCR) plastic touch food in India?",
        "What packaging documentation is required during an FSSAI audit?"
      ]
    };
  }

  // 11. Storage Temperature & Arrhenius Shelf-Life Modeling
  if (q.includes('temperature') || q.includes('heat') || q.includes('cold') || q.includes('refrigerat') || q.includes('ambient') || q.includes('arrhenius') || q.includes('shelf life') || q.includes('expire')) {
    return {
      text: `**Storage Temperature & Kinetic Shelf-Life Prediction**\n\n- **Arrhenius Spoilage Kinetics:** Spoilage rate constant follows $k = A \\cdot e^{-E_a / (RT)}$. In practical terms, for every **10°C temperature increase, chemical breakdown rates accelerate by 2× to 2.5×** (Q10 rule).\n- **Real-World Impact:**\n  - A snack with a 180-day shelf life at 20°C drops to ~65 days when exposed to hot Indian warehouse temperatures of 38°C.\n  - Fresh produce lasting 24 days in a 10°C cold chain can break down in less than 5 days if transported in an uncooled summer truck.\n- **KAVACH Calculation:** Our physics engine models temperature-dependent gas permeation and moisture gain to predict realistic expiration dates under both ideal and worst-case transit scenarios.`,
      followUps: [
        "How does cold chain failure affect barrier film permeability?",
        "What is the Q10 value for lipid oxidation in fried snacks?",
        "Simulate shelf life of milk powder at 35°C vs 20°C"
      ]
    };
  }

  // 12. Indian Converters & Sourcing (Where to buy)
  if (q.includes('converter') || q.includes('supplier') || q.includes('where to buy') || q.includes('cosmo') || q.includes('uflex') || q.includes('huhtamaki') || q.includes('polyplex') || q.includes('moq')) {
    return {
      text: `**Indian Packaging Converters & Supply Infrastructure**\n\nHigh-barrier and recyclable barrier films can be sourced directly from established Indian converters:\n\n- **Cosmo Films Ltd (Vadodara & Aurangabad):** Pioneers in recyclable mono-PE barrier films, BOPP, and heat-sealable films.\n- **UFlex Limited (Noida, Sanand, Jammu):** Largest flexible packaging converter in India; provides full gravure/flexo printing, high-barrier laminates, and aseptic pouches.\n- **Huhtamaki India (Thane, Daman, Hyderabad):** Specialists in fresh produce trays, MAP lidding films, anti-fog coatings, and retort pouches.\n- **Polyplex Corporation (Uttarakhand):** World-class transparent high-barrier AlOx/SiOx coated films.\n\nTypical minimum order quantities (MOQs) start around 250 to 500 kg for custom slitting and unprinted barrier films, and 1,000+ kg for printed custom pouches.`,
      followUps: [
        "How to request price quotes (RFQ) from Indian packaging converters?",
        "What is the average lead time for mono-PE master rolls?",
        "What testing certifications should I ask from my converter?"
      ]
    };
  }

  // 13. Specific Commodity Inquiries
  if (q.includes('milk powder') || q.includes('dairy') || q.includes('paneer') || q.includes('cheese')) {
    return {
      text: `**Dairy Packaging Engineering (Milk Powder, Paneer, Cheese)**\n\n- **Whole Milk Powder:** Extremely vulnerable to moisture caking (aw > 0.25 triggers lactose crystallization) and oxygen rancidity. Requires an ultra-tight moisture barrier (WVTR < 0.5 g/m²·day), high oxygen barrier (OTR < 1.0 cc/m²·day), and 100% Nitrogen flushing. Multi-layer mono-PE or metallized pouches ensure 365+ days shelf life.\n- **Fresh Paneer / Cottage Cheese:** High moisture product vulnerable to yeast and mold. Requires thermoformed vacuum pouches or chilled MAP (30% CO2, 70% N2) with high seal hermeticity to prevent weeping and microbial spoilage for 21 to 28 days chilled.`,
      followUps: [
        "What is the optimal film thickness for 1kg whole milk powder pouch?",
        "How does vacuum packaging extend fresh paneer shelf life?",
        "Which barrier coating replaces aluminum foil for dairy?"
      ]
    };
  }

  if (q.includes('mango') || q.includes('potato') || q.includes('tomato') || q.includes('produce') || q.includes('fruit') || q.includes('vegetable') || q.includes('sweet potato')) {
    return {
      text: `**Fresh Produce Packaging & Respiration Kinetics**\n\nFresh fruits and vegetables are living biological tissues. Their packaging strategy relies on three pillars:\n\n1. **Equilibrium MAP (EMAP):** Matching film oxygen permeability to product respiration rate at cold storage temperatures to stabilize O2 at 3-5% and CO2 at 4-7%.\n2. **Laser Micro-Perforations:** Providing macro-pore diffusion channels so produce never drops below 2% O2 into anaerobic alcoholic decay.\n3. **Anti-Fog Surfactant:** Preventing surface condensation droplets from dripping onto produce skin, eliminating mold and fungal black rot.\n\nThis tri-combination typically extends commercial export transit life by 2.5× to 3× compared to standard open crates.`,
      followUps: [
        "What temperature is optimal for shipping fresh mangoes?",
        "Why do sweet potatoes suffer chilling injury below 12°C?",
        "How to calculate perforation hole count per square meter?"
      ]
    };
  }

  if (q.includes('cashew') || q.includes('nut') || q.includes('almond') || q.includes('fried') || q.includes('chip') || q.includes('snack') || q.includes('chakali') || q.includes('namkeen')) {
    return {
      text: `**Snacks & Nuts Packaging (Lipid Oxidation & Crispness Retention)**\n\n- **Dual Spoilage Vector:** Fried snacks and nuts have high lipid content (25% to 48% fat) and low moisture (aw < 0.30).\n- **Crispness Limit:** If moisture rises above critical aw (0.35 - 0.40), starch plasticizes and snacks lose their signature crunch.\n- **Rancidity Prevention:** Oxygen exposure triggers lipid autoxidation, creating off-flavors and stale aromas. Requires OTR < 2.0 cc/m²·day and nitrogen flushing (residual O2 < 0.8%).\n- **Recommended Structure:** High-barrier mono-material recyclable PE/PE or metallized BOPP/CPP with grease-resistant hermetic heat seal layers.`,
      followUps: [
        "How to stop oil migration and seal contamination in spiced cashews?",
        "Can recyclable mono-PE pouches keep fried chakali crispy for 6 months?",
        "What nitrogen headspace volume is needed for potato chips?"
      ]
    };
  }

  // 14. Intelligent Broad Fallback for Any Other Food Packaging Question
  return {
    text: `That is a fundamental question in food packaging science.\n\nIn food preservation, selecting the ideal packaging always balances four primary engineering boundaries:\n\n1. **Barrier Protection (OTR & WVTR):** Keeping unwanted moisture and oxygen out (or letting living produce breathe) to prevent stale textures, rancidity, and mold.\n2. **Mechanical & Seal Integrity:** Ensuring hermetic seals survive drop impacts, vibration during Indian transport, and pressure changes without pinholes.\n3. **Circularity & Compliance:** Complying with FSSAI Food Contact migration limits (IS 9845) and CPCB Plastic Waste Management EPR guidelines for 100% recyclability.\n4. **Thermal & Economic Feasibility:** Matching material thickness and converting cost per pack to your product's commercial margin.\n\nIs there a specific food product, polymer structure, barrier limit, or shelf-life goal you are looking to calculate?`,
    followUps: [
      "Which packaging materials are 100% recyclable in India?",
      "How to calculate required OTR and WVTR barrier limits?",
      "Explain FSSAI Schedule IV food contact regulations",
      "What is the difference between mono-PE and multi-layer laminates?"
    ]
  };
}
