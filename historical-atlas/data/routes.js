/**
 * Historical Atlas of India (3300 BCE – 1947 CE)
 * Global Maritime & Overland Trade/Invasion Routes:
 *   - European Sea Routes starting from Lisbon, Amsterdam, London, and Lorient
 *   - Campaigns starting from true origins: Alexander from Pella (Greece), Babur from Fergana (Uzbekistan)
 *   - Oceanic Monsoon Trade Winds across the full Afro-Eurasian basin
 *   - Strategic Mountain Passes, Sinuous River Lifelines & Ancient Trade Highways
 */

window.HISTORICAL_ROUTES = {
  // =========================================================================
  // EUROPEAN MARITIME CONQUESTS (STARTING FROM EUROPEAN DEPARTURE PORTS)
  // =========================================================================
  europeanArrivals: [
    {
      id: "portuguese-1498",
      order: 1,
      orderBadge: "① 1st: Portuguese (1498 CE)",
      nation: "Portuguese (Estado da Índia)",
      origin: "Lisbon (Belém Tower), Portugal",
      originCoords: [38.72, -9.14],
      year: 1498,
      endYear: 1961,
      color: "#10b981", // Emerald green
      badge: "① Portuguese Route (Lisbon to Calicut)",
      leader: "Vasco da Gama (1497–1498) & Afonso de Albuquerque (1509–1515)",
      initialLanding: "May 20, 1498 at Kappad Beach near Calicut (Kozhikode)",
      system: "Cartaz System (Naval Passport Monopoly) & Fortified Coastal Feitorias",
      overview: "Departing Lisbon on July 8, 1497, Vasco da Gama's fleet of four ships rounded the Cape of Good Hope, sailed up the East African coast to Malindi, and hired a master Gujarati pilot to ride the Southwest Monsoon winds across the Arabian Sea, making landfall at Calicut on May 20, 1498.",
      confidence: "medium",
      sourceIds: ["atlas-methodology", "unesco-monsoon-sailing"],
      conquests: [
        { year: 1497, title: "Embarkation at Lisbon (July 8)", desc: "Vasco da Gama sails from the Restelo chapel on the Tagus River with four ships: São Gabriel, São Rafael, Bérrio, and a supply caravel." },
        { year: 1497, title: "Rounding the Cape of Good Hope (Nov 22)", desc: "Rounds the southern tip of Africa into uncharted waters, christening it the 'Cape of Good Hope'." },
        { year: 1498, title: "Malindi & The Monsoon Pilot (April)", desc: "Hires master Gujarati pilot Ahmad Ibn Majid (or Kanha) at Malindi, who guides the fleet using the Southwest Monsoon drift." },
        { year: 1498, title: "Landfall at Calicut (May 20)", desc: "Anchors at Kappad beach near Calicut; received by the Samoothiri (Zamorin) of Calicut." },
        { year: 1503, title: "Fort Emmanuel (Cochin)", desc: "Afonso de Albuquerque builds the first European stone fortress on Indian soil." },
        { year: 1509, title: "Naval Battle of Diu (Feb 3)", desc: "Francisco de Almeida defeats a coalition including Mamluk, Gujarati and Calicut forces, strengthening Portuguese naval power in the western Indian Ocean." },
        { year: 1510, title: "Conquest of Goa (Nov 25)", desc: "Albuquerque seizes Goa from Ismail Adil Shah of Bijapur; becomes capital of Estado da Índia in 1530." },
        { year: 1534, title: "Treaty of Bassein", desc: "Sultan Bahadur Shah of Gujarat cedes Bassein (Vasai), Salsette, and the seven islands of Bombay to Portugal." },
        { year: 1535, title: "Fortress of Diu", desc: "Fortress erected at Diu island, dominating maritime traffic entering the Gulf of Khambhat." },
        { year: 1559, title: "Annexation of Daman", desc: "Acquired from the Sultan of Gujarat, consolidating Portuguese control over the Gulf of Cambay entrance." },
        { year: 1961, title: "Operation Vijay (Dec 19)", desc: "Indian Armed Forces liberate Goa, Daman, and Diu, ending 451 years of Portuguese colonial rule." }
      ],
      path: [
        [38.72, -9.14],  // Lisbon (Portugal) - STARTING POINT
        [28.29, -16.52], // Canary Islands
        [15.12, -23.60], // Cape Verde Islands
        [0.0, -20.0],    // Atlantic Equatorial Crossing
        [-20.0, -10.0],  // South Atlantic westerly loop (Volta do Mar)
        [-34.35, 18.47], // Cape of Good Hope (South Africa)
        [-25.96, 32.58], // Delagoa Bay (Maputo)
        [-15.03, 40.73], // Mozambique Island
        [-4.04, 39.66],  // Mombasa
        [-3.22, 40.12],  // Malindi (Kenya) - Pilot boarded
        [3.0, 52.0],     // Monsoon trade wind drift
        [7.0, 60.0],     // Central Arabian Sea
        [11.25, 75.77]   // Calicut (Kozhikode) Landfall
      ],
      waypoints: [
        { name: "Lisbon (Belém)", year: "July 1497", coords: [38.72, -9.14], note: "🇵🇹 DEPARTURE POINT: Vasco da Gama embarks from the Tagus River with four caravels" },
        { name: "Cape of Good Hope", year: "Nov 1497", coords: [-34.35, 18.47], note: "🇿🇦 The Cape of Storms; first rounded by Bartolomeu Dias in 1488" },
        { name: "Malindi (Kenya)", year: "April 1498", coords: [-3.22, 40.12], note: "🇰🇪 Boarded the master Gujarati navigator who navigated the Southwest Monsoon to India" },
        { name: "Calicut Landfall", year: "May 20, 1498", coords: [11.25, 75.77], note: "🇮🇳 Landfall at Kappad Beach; opened the direct European maritime spice route to Asia" }
      ],
      ports: [
        { name: "Calicut (Kozhikode)", year: 1498, coords: [11.25, 75.77], note: "First landing point; initial pepper negotiations with the Zamorin" },
        { name: "Cochin (Kochi)", year: 1500, coords: [9.93, 76.26], note: "First European fortress in India (Fort Emmanuel); Vasco da Gama buried here in 1524" },
        { name: "Goa (Velha Goa)", year: 1510, coords: [15.50, 73.91], note: "Capital of Estado da Índia; seat of the Viceroy, Inquisition, and Church of Bom Jesus" },
        { name: "Bassein (Vasai)", year: 1534, coords: [19.33, 72.81], note: "Northern military capital with massive fort; captured by Maratha Peshwa Chimaji Appa in 1739" },
        { name: "Diu", year: 1535, coords: [20.71, 70.98], note: "Sea-fortress guarding the Gulf of Khambhat against Ottoman and Gujarati naval fleets" },
        { name: "Daman", year: 1559, coords: [20.42, 72.83], note: "Twin fortresses (Moti Daman and Nani Daman) commanding coastal Konkan trade" }
      ]
    },
    {
      id: "dutch-1605",
      order: 2,
      orderBadge: "② 2nd: Dutch East India Company (1605 CE)",
      nation: "Dutch (Vereenigde Oostindische Compagnie - VOC)",
      origin: "Texel / Amsterdam, Netherlands",
      originCoords: [52.37, 4.89],
      year: 1605,
      endYear: 1825,
      color: "#f97316", // Warm Dutch Orange
      badge: "② Dutch VOC Route (Amsterdam to Coromandel)",
      leader: "Steven van der Hagen & Jan Pieterszoon Coen",
      initialLanding: "1605 at Masulipatnam and Nizampatnam on the Coromandel coast",
      system: "Brouwer Roaring Forties Route $\\to$ Malacca/Batavia $\\to$ Coromandel Calico Monopoly",
      overview: "Sailing from Amsterdam, Dutch VOC fleets followed the innovative 'Brouwer Route' eastward across the southern Indian Ocean along the Roaring Forties, turning north into the Sunda Strait (Batavia/Jakarta) before sailing across the Bay of Bengal to acquire Coromandel dyed calicoes and chintz.",
      confidence: "medium",
      sourceIds: ["atlas-methodology", "unesco-monsoon-sailing"],
      conquests: [
        { year: 1602, title: "Charter of the Dutch VOC", desc: "States-General of the Netherlands grants the VOC a 21-year monopoly on Dutch trade east of the Cape of Good Hope." },
        { year: 1605, title: "First Factory at Masulipatnam", desc: "Obtained firman from the Golconda Sultanate to export painted and dyed cotton textiles (Chintz)." },
        { year: 1610, title: "Fort Geldria (Pulicat)", desc: "Established administrative capital of Dutch Coromandel, generating vast profits trading textiles for Indonesian spices." },
        { year: 1658, title: "Capture of Nagapattinam", desc: "Seized key Tamil naval port from the Portuguese, making it their Coromandel headquarters until 1781." },
        { year: 1663, title: "Conquest of Portuguese Malabar", desc: "Captured Cochin and Cannanore from Portugal, establishing monopoly control over Malabar black pepper." },
        { year: 1741, title: "Battle of Colachel", desc: "Travancore forces defeat a Dutch expedition and capture Eustachius De Lannoy, curtailing Dutch political ambitions on the southwest coast." },
        { year: 1759, title: "Battle of Bedara / Chinsurah", desc: "East India Company forces defeat a Dutch VOC expedition in Bengal, ending the principal Dutch military challenge there." },
        { year: 1824, title: "Anglo-Dutch Treaty of 1824", desc: "Dutch cede all remaining Indian settlements to Britain in exchange for undisputed control over Sumatra." }
      ],
      path: [
        [52.37, 4.89],   // Amsterdam (Netherlands) - STARTING POINT
        [50.50, -0.50],  // English Channel
        [43.00, -10.00], // Bay of Biscay / Finisterre
        [15.00, -25.00], // Mid-Atlantic
        [-10.00, -20.00],// South Atlantic
        [-34.35, 18.47], // Cape of Good Hope
        [-38.00, 45.00], // Roaring Forties (Brouwer Route eastbound)
        [-38.00, 80.00], // Southern Indian Ocean
        [-25.00, 95.00], // Turning north toward Sunda Strait
        [-6.17, 106.82], // Batavia (Jakarta, Java)
        [2.00, 98.00],   // Malacca Strait
        [8.00, 88.00],   // Bay of Bengal crossing
        [13.42, 80.32],  // Pulicat (Fort Geldria)
        [16.18, 81.13]   // Masulipatnam landfall
      ],
      waypoints: [
        { name: "Amsterdam (Texel)", year: "1602 CE", coords: [52.37, 4.89], note: "🇳🇱 DEPARTURE POINT: Fleets of the early joint-stock Dutch VOC embark for Asia" },
        { name: "Cape of Good Hope", year: "1604 CE", coords: [-34.35, 18.47], note: "🇿🇦 Dutch founded Cape Town colony in 1652 as VOC replenishment station" },
        { name: "Batavia (Java)", year: "1619 CE", coords: [-6.17, 106.82], note: "🇮🇩 Asian headquarters of the VOC; hub linking Coromandel textiles to the Spice Islands" },
        { name: "Masulipatnam", year: "1605 CE", coords: [16.18, 81.13], note: "🇮🇳 Landfall on Golconda coast; factory for Kalamkari and Chintz" }
      ],
      ports: [
        { name: "Masulipatnam", year: 1605, coords: [16.18, 81.13], note: "First Dutch factory in India; specialized in Golconda kalamkari and chintz" },
        { name: "Pulicat (Fort Geldria)", year: 1610, coords: [13.42, 80.32], note: "Dutch Coromandel administrative capital; minted VOC gold pagodas" },
        { name: "Nagapattinam", year: 1658, coords: [10.76, 79.84], note: "Captured from Portuguese; deep-water harbor on the Kaveri delta" },
        { name: "Cochin (Dutch Fort)", year: 1663, coords: [9.96, 76.24], note: "Seized from Portuguese; dominated trade with Cochin royal house" },
        { name: "Chinsurah", year: 1635, coords: [22.90, 88.39], note: "Dutch factory on the Hooghly River in Bengal" }
      ]
    },
    {
      id: "english-1608",
      order: 3,
      orderBadge: "③ 3rd: British East India Company (1608 CE)",
      nation: "British East India Company & British Crown",
      origin: "London (River Thames), England",
      originCoords: [51.50, -0.08],
      year: 1608,
      endYear: 1947,
      color: "#ef4444", // Royal Red
      badge: "③ British EIC Route (London to Surat & Calcutta)",
      leader: "William Hawkins (1608), Robert Clive (1757) & Warren Hastings",
      initialLanding: "August 24, 1608 at Surat aboard the 'Hector'",
      system: "Three Coastal Presidencies $\\to$ Subsidiary Alliances $\\to$ Crown Raj",
      overview: "Departing London, British East India Company ships sailed past Madeira and St. Helena, rounded the Cape of Good Hope, and navigated up the Mozambique Channel into the Arabian Sea, anchoring at Surat in August 1608. Over two centuries, this private merchant fleet grew into an imperial conqueror.",
      confidence: "medium",
      sourceIds: ["atlas-methodology", "unesco-monsoon-sailing", "uk-parliament-company-raj"],
      conquests: [
        { year: 1600, title: "Royal Charter of Queen Elizabeth I (Dec 31)", desc: "Incorporates 'The Governor and Company of Merchants of London trading into the East Indies'." },
        { year: 1608, title: "Landing of William Hawkins at Surat (Aug 24)", desc: "Captain William Hawkins anchors the 'Hector' at Surat; travels to Agra to negotiate with Mughal Emperor Jahangir." },
        { year: 1612, title: "Naval Battle of Swally Hole (Nov)", desc: "Captain Thomas Best defeats a Portuguese armada off Surat, convincing Jahangir to grant an imperial farman for English factories." },
        { year: 1615, title: "Embassy of Sir Thomas Roe", desc: "King James I's royal ambassador secures comprehensive trading privileges across the Mughal Empire." },
        { year: 1639, title: "Foundation of Fort St. George (Madras)", desc: "Francis Day acquires land from Chandragiri Nayaka; builds the first fortified English settlement in India." },
        { year: 1668, title: "Acquisition of Bombay", desc: "King Charles II leases Bombay islands to the Company for £10 gold per year (dowry of Catherine of Braganza)." },
        { year: 1690, title: "Foundation of Calcutta (Fort William)", desc: "Job Charnock establishes factory at Sutanuti/Kalikata; fortified following Afghan rebellions in Bengal." },
        { year: 1757, title: "Battle of Plassey (June 23)", desc: "Robert Clive conspires with Mir Jafar to overthrow Nawab Siraj-ud-Daulah; Company acquires revenue of 24 Parganas and de facto control of Bengal." },
        { year: 1764, title: "Battle of Buxar & Diwani of Bengal", desc: "Hector Munro defeats joint armies of Mir Qasim, Shuja-ud-Daulah, and Shah Alam II. Treaty of Allahabad (1765) grants the Company the Diwani over Bengal, Bihar, and Orissa." },
        { year: 1799, title: "Fall of Seringapatam (Mysore Annexation)", desc: "Tipu Sultan slain defending his island fortress; Lord Wellesley places Wodeyar dynasty under Subsidiary Alliance." },
        { year: 1818, title: "Dismantling of Maratha Empire", desc: "Third Anglo-Maratha War ends with surrender of Peshwa Baji Rao II; British establish paramountcy over central India." },
        { year: 1849, title: "Annexation of the Sikh Empire", desc: "Following the bloody Second Anglo-Sikh War, Punjab is annexed and the Koh-i-Noor diamond seized." },
        { year: 1858, title: "Queen Victoria's Proclamation (Crown Raj)", desc: "Government of India Act 1858 dissolves the East India Company; direct sovereignty assumed by the British Crown." },
        { year: 1947, title: "Independence & Partition (August 15)", desc: "British withdrawal creates independent sovereign nations of India and Pakistan." }
      ],
      path: [
        [51.50, -0.08],  // London (England) - STARTING POINT
        [49.50, -4.50],  // Western Approaches
        [32.65, -16.90], // Madeira
        [15.00, -26.00], // Atlantic Trade Wind Curve
        [-15.96, -5.71], // Saint Helena Island
        [-34.35, 18.47], // Cape of Good Hope
        [-20.00, 38.00], // Mozambique Channel
        [-12.20, 44.25], // Comoros Islands
        [1.00, 52.00],   // Equator Crossing
        [9.00, 60.00],   // Arabian Sea Sailing Lane
        [16.00, 68.00],  // West of Goa
        [21.17, 72.83]   // Surat / Swally Hole landfall
      ],
      waypoints: [
        { name: "London (Thames)", year: "1600 CE", coords: [51.50, -0.08], note: "🇬🇧 DEPARTURE POINT: Corporate office in Leadenhall Street directs the colonization of an empire" },
        { name: "Saint Helena", year: "1659 CE", coords: [-15.96, -5.71], note: "🇬🇧 Mid-Atlantic EIC victualing port and fortress" },
        { name: "Cape of Good Hope", year: "1608 CE", coords: [-34.35, 18.47], note: "🇿🇦 Critical replenishment stop for British East Indiamen" },
        { name: "Surat (Swally)", year: "Aug 24, 1608", coords: [21.17, 72.83], note: "🇮🇳 Landfall of Captain Hawkins aboard the 'Hector'; first English footing in India" }
      ],
      ports: [
        { name: "Surat (Swally)", year: 1612, coords: [21.17, 72.83], note: "First English factory; fortified headquarters until transfer to Bombay in 1687" },
        { name: "Madras (Fort St. George)", year: 1639, coords: [13.08, 80.28], note: "Seat of Madras Presidency; center of Carnatic Wars against the French" },
        { name: "Bombay (Fort)", year: 1668, coords: [18.92, 72.83], note: "Seat of Bombay Presidency; premier industrial, textile, and naval dockyard hub" },
        { name: "Calcutta (Fort William)", year: 1690, coords: [22.57, 88.36], note: "Capital of British India (1772–1911); seat of the Governor-General" }
      ]
    },
    {
      id: "french-1668",
      order: 4,
      orderBadge: "④ 4th: French East India Company (1668 CE)",
      nation: "French (Compagnie des Indes Orientales)",
      origin: "Lorient / Port-Louis, France",
      originCoords: [47.75, -3.36],
      year: 1668,
      endYear: 1954,
      color: "#3b82f6", // French Blue
      badge: "④ French Route (Lorient to Pondicherry)",
      leader: "François Caron, François Martin & Joseph François Dupleix",
      initialLanding: "1668 at Surat under Director-General François Caron",
      system: "Princely Kingmaker Diplomacy (Carnatic) $\\to$ Five Coastal Enclaves (Comptoirs)",
      overview: "Founded by King Louis XIV's minister Jean-Baptiste Colbert, French fleets embarked from Lorient in Brittany, sailed around Africa, established an oceanic naval staging base at Isle de France (Mauritius), and crossed the Indian Ocean into Pondicherry in 1674.",
      confidence: "medium",
      sourceIds: ["atlas-methodology", "unesco-monsoon-sailing"],
      conquests: [
        { year: 1664, title: "Charter by Louis XIV & Colbert", desc: "King Louis XIV founds the Compagnie des Indes Orientales to compete with the English and Dutch." },
        { year: 1668, title: "First Factory at Surat", desc: "Founded by François Caron on Mughal firman from Aurangzeb." },
        { year: 1674, title: "Foundation of Pondicherry (Puducherry)", desc: "François Martin acquires coastal enclave from Bijapur governor; builds Fort Louis as French capital." },
        { year: 1715, title: "Naval Base at Isle de France (Mauritius)", desc: "French seize Mauritius, establishing a fortified deep-water naval base to project fleets across the Indian Ocean." },
        { year: 1746, title: "Capture of British Madras", desc: "French admiral La Bourdonnais and Dupleix capture Fort St. George from the British during the First Carnatic War." },
        { year: 1748, title: "Dupleix's Kingmaker Zenith", desc: "Dupleix installs his chosen candidates on the thrones of Hyderabad (Muzaffar Jang) and Arcot (Chanda Sahib)." },
        { year: 1760, title: "Battle of Wandiwash", desc: "Eyre Coote's forces defeat the French army under the Count de Lally; Pondicherry surrenders in 1761 and French territorial ambitions are sharply reduced." },
        { year: 1954, title: "Treaty of Cession (Decolonization)", desc: "France peacefully transfers the five comptoirs to the Republic of India." }
      ],
      path: [
        [47.75, -3.36],   // Lorient (France) - STARTING POINT
        [43.00, -9.50],   // Bay of Biscay
        [20.00, -22.00],  // Atlantic Trade Wind Loop
        [-10.00, -15.00], // South Atlantic
        [-34.35, 18.47],  // Cape of Good Hope
        [-30.00, 38.00],  // Southern Indian Ocean
        [-20.16, 57.50],  // Isle de France (Mauritius Staging Base)
        [-5.00, 68.00],   // Equatorial Crossing
        [4.00, 75.00],    // South of Sri Lanka
        [8.50, 79.50],    // Coromandel Coastal Approach
        [11.94, 79.83]    // Pondicherry Landfall
      ],
      waypoints: [
        { name: "Lorient (Brittany)", year: "1664 CE", coords: [47.75, -3.36], note: "🇫🇷 DEPARTURE POINT: Shipbuilding yards and imperial headquarters of Compagnie des Indes" },
        { name: "Cape of Good Hope", year: "1667 CE", coords: [-34.35, 18.47], note: "🇿🇦 The maritime threshold into the Indian Ocean" },
        { name: "Mauritius (Isle de France)", year: "1715 CE", coords: [-20.16, 57.50], note: "🇲🇺 French naval stronghold and governor's base under Mahé de La Bourdonnais" },
        { name: "Pondicherry", year: "1674 CE", coords: [11.94, 79.83], note: "🇮🇳 Landfall of François Martin; fortified French capital city in India" }
      ],
      ports: [
        { name: "Pondicherry (Puducherry)", year: 1674, coords: [11.94, 79.83], note: "Capital of French India; governed by François Martin and Dupleix" },
        { name: "Chandernagore", year: 1673, coords: [22.87, 88.38], note: "French enclave in Bengal on the Hooghly River; bombarded by Clive in 1757" },
        { name: "Mahe", year: 1724, coords: [11.70, 75.53], note: "Malabar pepper enclave; scene of conflict during Anglo-Mysore wars" },
        { name: "Yanam", year: 1731, coords: [16.73, 82.21], note: "Godavari delta enclave; trade center for fine Andhra muslin" },
        { name: "Karaikal", year: 1739, coords: [10.92, 79.83], note: "Rice-bowl port on the Kaveri delta acquired from Thanjavur" }
      ]
    }
  ],

  // =========================================================================
  // TOPOGRAPHICALLY CONSTRAINED HISTORICAL INVASION CAMPAIGNS (TRUE ORIGINS)
  // =========================================================================
  campaigns: [
    {
      id: "alexander-334",
      name: "Alexander the Great's Campaign (334–326 BCE)",
      leader: "Alexander III of Macedon",
      origin: "Pella / Amphipolis, Macedonia, Greece",
      originCoords: [40.76, 22.52],
      year: -326,
      startYear: -334,
      endYear: -323,
      color: "#a855f7",
      mode: "land",
      certainty: "Reconstructed from named campaign stages; mountain approaches remain approximate",
      sourceIds: ["atlas-methodology"],
      terrain: "Hellespont crossings, Iranian plateau, Hindu Kush valleys, Indus and Punjab river corridors",
      badge: "334–326 BCE: Alexander's World Conquest to India",
      description: "Setting out from Macedonia in 334 BCE, Alexander crossed into Asia and defeated the Achaemenid state. Near the Indian approaches his forces divided: Alexander campaigned through northern valleys while a major baggage column used the Khyber corridor. The army crossed the Indus, fought Porus at the Hydaspes and turned back at the Beas.",
      path: [
        [40.76, 22.52],  // Pella (Macedonia, Greece) - STARTING POINT
        [40.20, 26.40],  // Hellespont (crossing into Asia)
        [40.23, 27.24],  // Battle of the Granicus (334 BCE)
        [36.84, 36.19],  // Battle of Issus (333 BCE)
        [33.27, 35.19],  // Siege of Tyre (332 BCE)
        [31.20, 29.91],  // Alexandria (Egypt founded)
        [36.36, 43.25],  // Battle of Gaugamela (331 BCE)
        [32.54, 44.42],  // Babylon (conquered capital)
        [29.93, 52.89],  // Persepolis (Persian capital burnt)
        [34.35, 62.20],  // Alexandria in Aria (Herat)
        [36.75, 66.90],  // Bactria (Balkh)
        [34.53, 69.18],  // Kabul (Afghanistan)
        [34.43, 70.45],  // Jalalabad / Kabul River corridor
        [35.03, 71.36],  // Kunar Valley approach
        [35.20, 71.87],  // Dir / Panjkora corridor
        [34.68, 72.21],  // Swat Valley (Massaga region)
        [34.81, 72.89],  // Aornos / Pir-Sar approach (approximate)
        [34.02, 72.42],  // Hund Indus Crossing
        [33.74, 72.82],  // Taxila (Ambhi's submission)
        [32.93, 73.72],  // Battle of Hydaspes (Jhelum)
        [32.49, 74.52],  // Sangala (Sialkot)
        [31.20, 75.30],  // Beas River (Hyphasis) Mutiny Turnback
        [30.20, 71.40],  // Multan Flotilla Siege
        [24.86, 67.00],  // Pattala (Indus Delta)
        [25.10, 62.30],  // Gedrosian Desert retreat
        [32.54, 44.42]   // Babylon (Death of Alexander 323 BCE)
      ],
      branches: [
        {
          name: "Baggage column via the Khyber Pass",
          note: "Hephaestion and Perdiccas led the baggage and a substantial column through the Khyber while Alexander campaigned through the northern valleys.",
          path: [
            [34.53, 69.18], [34.43, 70.45], [34.116, 71.148],
            [34.01, 71.52], [34.02, 72.42]
          ]
        }
      ],
      stops: [
        { name: "Pella (Macedonia)", year: "334 BCE", coords: [40.76, 22.52], note: "🇬🇷 DEPARTURE POINT: Alexander sets out to conquer the Persian Empire and reach the Eastern Ocean" },
        { name: "Gaugamela (Iraq)", year: "331 BCE", coords: [36.36, 43.25], note: "Defeated Persian King Darius III, conquering the Achaemenid Empire" },
        { name: "Swat & Aornos", year: "327–326 BCE", coords: [34.81, 72.89], note: "Alexander's field force crossed the northern valleys and besieged Aornos; the baggage column used the Khyber approach." },
        { name: "Battle of Hydaspes", year: "May 326 BCE", coords: [32.93, 73.72], note: "Night river crossing in torrential monsoon; defeated Porus's 200 war elephants" },
        { name: "Beas River Mutiny", year: "July 326 BCE", coords: [31.20, 75.30], note: "Soldiers mutinied against confronting the 200,000 infantry and 3,000 elephants of the Nanda Empire" },
        { name: "Babylon", year: "June 323 BCE", coords: [32.54, 44.42], note: "Death of Alexander at age 32; empire partitioned among the Diadochi generals" }
      ]
    },
    {
      id: "babur-1526",
      name: "Babur's Conquest Journey (1494–1526 CE)",
      leader: "Zahir-ud-din Muhammad Babur",
      origin: "Andijan, Fergana Valley, Uzbekistan",
      originCoords: [40.78, 72.34],
      year: 1526,
      startYear: 1494,
      endYear: 1526,
      color: "#22c55e",
      mode: "land",
      certainty: "High for the named 1525–1526 march stages; the precise Nilab ferry point is uncertain",
      sourceIds: ["atlas-methodology"],
      terrain: "Kabul River and Khyber corridors, Punjab river crossings, then the Yamuna plain",
      badge: "1494–1526 CE: Babur's Journey from Fergana to Agra",
      description: "Born in Andijan in the lush Fergana Valley (Uzbekistan), Babur inherited the throne at age 11. Driven from Samarkand and Fergana by the Uzbeks, he captured Kabul in 1504. Over 22 years, he looked southeast toward Hindustan, crossing the Khyber Pass and Indus at Attock to defeat Ibrahim Lodi at Panipat and found the Mughal Empire.",
      path: [
        [40.78, 72.34],  // Andijan (Fergana Valley, Uzbekistan) - STARTING POINT
        [39.65, 66.97],  // Samarkand (captured & lost 3 times)
        [36.75, 66.90],  // Balkh (Northern Afghanistan)
        [34.53, 69.18],  // Kabul (conquered in 1504 - 22-year base)
        [34.43, 70.45],  // Jalalabad
        [34.116, 71.148],// KHYBER PASS (Mountain Bottleneck)
        [34.01, 71.52],  // Peshawar
        [33.88, 72.24],  // Nilab ferry below Attock (approximate)
        [32.93, 73.72],  // Jhelum corridor
        [32.49, 74.53],  // Sialkot
        [32.26, 74.67],  // Pasrur
        [32.01, 75.15],  // Kalanaur / Ravi crossing
        [31.95, 75.73],  // Milwat fortress region
        [31.63, 75.98],  // Beas crossing corridor
        [30.38, 76.78],  // Ambala
        [30.17, 76.87],  // Shahabad
        [29.69, 76.99],  // Karnal
        [29.54, 76.97],  // Gharaunda
        [29.39, 76.96],  // First Battle of Panipat (April 21, 1526)
        [28.66, 77.23],  // Delhi (Entry into Kotla)
        [27.18, 78.01]   // Agra (Imperial capital established)
      ],
      branches: [
        {
          name: "Lahore operations and return to the Ravi corridor",
          note: "Lahore was secured in the preceding Punjab operations; the final Panipat march then continued east through the river corridors.",
          path: [[32.49, 74.53], [31.52, 74.35], [32.01, 75.15]]
        }
      ],
      stops: [
        { name: "Andijan (Fergana)", year: "1494 CE", coords: [40.78, 72.34], note: "🇺🇿 DEPARTURE POINT: Babur inherits the Fergana principality at age 11 following his father's death" },
        { name: "Kabul", year: "1504 CE", coords: [34.53, 69.18], note: "🇦🇫 Conquered Kabul; established base for 22 years while gazing toward Hindustan" },
        { name: "Khyber Pass", year: "Nov 1525", coords: [34.116, 71.148], note: "Funneled 12,000 veteran Central Asian cavalry and matchlock corps into Punjab" },
        { name: "Battle of Panipat", year: "April 21, 1526", coords: [29.39, 76.96], note: "🇮🇳 Crushed Ibrahim Lodi using Ustad Ali Quli's cannons tied with rawhide ropes to 700 baggage carts" },
        { name: "Agra", year: "May 1526", coords: [27.18, 78.01], note: "🇮🇳 Humayun secured the treasury and Koh-i-Noor; Babur laid out the Ram Bagh garden" }
      ]
    },
    {
      id: "malik-kafur-1311",
      name: "Malik Kafur's Southern Deccan Campaigns (1296–1311 CE)",
      leader: "Malik Kafur (General of Alauddin Khilji)",
      origin: "Delhi (Siri Fort), India",
      originCoords: [28.61, 77.21],
      year: 1311,
      startYear: 1296,
      endYear: 1311,
      color: "#e11d48",
      mode: "land",
      certainty: "Named objectives are well attested; connecting march corridors are approximate",
      sourceIds: ["atlas-methodology"],
      terrain: "Central Indian plateau, Satpura gateways, Godavari basin and the eastern and southern Deccan",
      badge: "1296–1311 CE: Khilji Deccan Expeditions",
      description: "Malik Kafur led several distinct expeditions for Alauddin Khalji rather than one continuous march. Delhi Sultanate forces moved through central Indian and Deccan corridors toward Devagiri, later Warangal, and then through Devagiri toward Dwarasamudra and the Pandya country. The connecting alignments remain approximate.",
      path: [
        [28.61, 77.21], [26.02, 76.50], [23.18, 75.77], [22.17, 76.22],
        [21.310, 76.220], [19.94, 75.21], [17.96, 79.59]
      ],
      paths: [
        {
          name: "Devagiri expedition (1307–1308)",
          path: [
            [28.61, 77.21], [26.22, 78.18], [24.72, 78.14], [23.18, 75.77],
            [22.17, 76.22], [21.47, 76.36], [21.31, 76.22], [20.55, 75.70],
            [19.94, 75.21]
          ]
        },
        {
          name: "Warangal expedition (1309–1310)",
          path: [
            [28.61, 77.21], [23.18, 75.77], [21.31, 76.22], [19.94, 75.21],
            [19.48, 75.38], [19.14, 77.32], [18.00, 79.58]
          ]
        },
        {
          name: "Dwarasamudra and Pandya raid (1310–1311)",
          path: [
            [28.61, 77.21], [23.18, 75.77], [21.31, 76.22], [19.94, 75.21],
            [17.68, 75.92], [15.14, 76.92], [13.01, 75.99], [12.42, 75.99],
            [12.97, 77.59], [10.79, 78.70], [9.92, 78.11]
          ]
        }
      ],
      stops: [
        { name: "Delhi (Siri Fort)", year: "1296 CE", coords: [28.61, 77.21], note: "STARTING POINT: Capital of Alauddin Khilji fortified against Mongol sieges" },
        { name: "Burhanpur Gap", year: "1307 CE", coords: [21.310, 76.220], note: "The natural gate between Vindhyas and Satpuras allowing northern armies into Maharashtra" },
        { name: "Devagiri", year: "1308 CE", coords: [19.94, 75.21], note: "Forced submission of Yadavas; established logistical forward base" },
        { name: "Warangal", year: "1310 CE", coords: [17.96, 79.59], note: "Kakatiya King Prataparudra surrendered his fortress and the Koh-i-Noor diamond" },
        { name: "Dwarasamudra (Halebidu)", year: "1311 CE", coords: [13.21, 75.99], note: "Hoysala capital where Vira Ballala III submitted and paid tribute before the army moved into the Tamil country" },
        { name: "Madurai", year: "1311 CE", coords: [9.92, 78.11], note: "Southern objective of a fast-moving raid; the exact final itinerary is disputed in the chronicles" }
      ]
    },
    {
      id: "chola-naval-1025",
      name: "Rajendra Chola's Maritime Srivijaya Expedition (1025 CE)",
      leader: "Emperor Rajendra Chola I",
      origin: "Nagapattinam / Thanjavur, Tamil Nadu",
      originCoords: [10.76, 79.84],
      year: 1025,
      startYear: 1025,
      endYear: 1025,
      color: "#0284c7",
      mode: "naval",
      certainty: "Landfalls are attested, while the open-water sailing track is reconstructed",
      sourceIds: ["atlas-methodology", "unesco-monsoon-sailing"],
      badge: "1025 CE: Chola Bay of Bengal Naval Raid",
      description: "To protect Tamil merchant guilds (Manigramam and Ayyavole 500) against Srivijayan trade tolls, Rajendra Chola dispatched a massive armada across the Bay of Bengal, capturing the Srivijaya capital of Palembang in Sumatra and Kadaram in Malaysia.",
      path: [
        [10.76, 79.84], [11.66, 92.73], [5.64, 100.48], [3.14, 101.68], [-2.99, 104.76]
      ],
      stops: [
        { name: "Nagapattinam", year: "1025 CE", coords: [10.76, 79.84], note: "STARTING POINT: Headquarters of the Imperial Chola blue-water naval fleet" },
        { name: "Kadaram (Kedah)", year: "1025 CE", coords: [5.64, 100.48], note: "Captured by Cholas; Rajendra earned the title 'Kadaram-kondan'" },
        { name: "Palembang", year: "1025 CE", coords: [-2.99, 104.76], note: "Captured Emperor Sangrama Vijayatunggavarman and royal treasures" }
      ]
    }
  ],

  // =========================================================================
  // STRATEGIC MOUNTAIN PASSES (THE PHYSICAL GATEWAYS OF INDIAN HISTORY)
  // =========================================================================
  passes: [
    {
      id: "khyber-pass",
      name: "Khyber Pass",
      elevation: "1,070 m (3,510 ft)",
      range: "Safed Koh / Spin Ghar (Hindu Kush)",
      coords: [34.116, 71.148],
      type: "primary_gateway",
      importance: "The premier historic invasion and trade highway into India. Cut through sheer shale and limestone gorges between Kabul and Peshawar. Funneled Alexander the Great (326 BCE), Babur (1526 CE), Mahmud of Ghazni, Muhammad Ghori, Timur, and Nadir Shah.",
      campaigns: "Alexander (326 BCE), Babur (1526 CE), Durrani (1761 CE)",
      garrison: "Ali Masjid & Jamrud Fort"
    },
    {
      id: "bolan-pass",
      name: "Bolan Pass",
      elevation: "1,793 m (5,883 ft)",
      range: "Toba Kakar / Central Brahui Range",
      coords: [29.750, 67.583],
      type: "western_gateway",
      importance: "Strategic western gateway connecting Kandahar and Quetta to the plains of northern Sindh and the lower Indus valley. Used for millennia by nomadic pastoralists, camel caravans, and Baluch-Afghan invaders.",
      campaigns: "Ancient caravan trade, First Anglo-Afghan War (1839)",
      garrison: "Mach & Kolpur"
    },
    {
      id: "gomal-pass",
      name: "Gomal Pass",
      elevation: "2,290 m (7,513 ft)",
      range: "Sulaiman Mountains",
      coords: [32.150, 69.900],
      type: "northwest_chokepoint",
      importance: "Ancient trade and cavalry corridor carved by the Gomal River between Ghazni (Afghanistan) and Dera Ismail Khan on the middle Indus. Key route for early Ghaznavid and Ghurid cavalry raids.",
      campaigns: "Ghaznavid & Ghurid raids, Powindah caravan trade",
      garrison: "Murtaza & Wana"
    },
    {
      id: "palakkad-gap",
      name: "Palakkad (Palghat) Gap",
      elevation: "140 m (460 ft)",
      range: "Western Ghats (Sahyadri)",
      coords: [10.780, 76.650],
      type: "peninsular_gap",
      importance: "A broad, low-elevation geological break between the Nilgiri and Anaimalai hills. It was one of the most important corridors linking Kerala and the Tamil interior for migration, commerce and military movement.",
      campaigns: "Chera-Chola-Pandya conflicts, Mysore campaigns under Hyder Ali and Tipu Sultan",
      garrison: "Palakkad Fort (Tipu's Fort)"
    },
    {
      id: "burhanpur-gap",
      name: "Burhanpur Gap (Key to the Deccan)",
      elevation: "280 m (919 ft)",
      range: "Satpura / Vindhya Ranges",
      coords: [21.310, 76.220],
      type: "deccan_gateway",
      importance: "Known as a major 'Gate to the Deccan' and guarded by Asirgarh Fort. The Tapti corridor around Burhanpur was a strategically important, but not unique, route between northern India and the Deccan plateau.",
      campaigns: "Malik Kafur (1307), Akbar's Deccan conquest (1601), Maratha-Mughal wars",
      garrison: "Asirgarh Fort"
    },
    {
      id: "bhor-ghat",
      name: "Bhor Ghat (Khandala Pass)",
      elevation: "610 m (2,001 ft)",
      range: "Sahyadri (Western Ghats)",
      coords: [18.780, 73.360],
      type: "coastal_escarpment",
      importance: "Ancient rocky mountain pass cutting through the sheer basalt cliffs of the Sahyadri range. Connected the ancient Konkan ports (Sopara, Chaul, Kalyan, Mumbai) to the Deccan interior (Pune). Site of ancient rock-cut Buddhist Karla caves and the 1781 Battle of Wadgaon.",
      campaigns: "Satavahana trade, Shivaji Maharaj's Konkan campaigns, Anglo-Maratha Wars",
      garrison: "Rajmachi & Lohagad Forts"
    },
    {
      id: "thal-ghat",
      name: "Thal Ghat (Kasara Ghat)",
      elevation: "585 m (1,919 ft)",
      range: "Sahyadri (Western Ghats)",
      coords: [19.700, 73.500],
      type: "coastal_escarpment",
      importance: "Steep mountain pass on the Sahyadri escarpment connecting coastal Mumbai and the Thane creek to the holy city of Nashik and northern Maharashtra.",
      campaigns: "Peshwa trade routes, Great Indian Peninsula Railway (1865)",
      garrison: "Tringalwadi Fort"
    },
    {
      id: "nathu-la",
      name: "Nathu La",
      elevation: "4,310 m (14,140 ft)",
      range: "Eastern Himalayas (Sikkim)",
      coords: [27.386, 88.832],
      type: "himalayan_pass",
      importance: "Ancient high-altitude Himalayan Silk Road offshoot linking the fertile plains of Bengal and Bihar through Sikkim into the Chumbi Valley and Lhasa in Tibet.",
      campaigns: "Younghusband Expedition to Tibet (1903–1904), Sino-Indian trade",
      garrison: "Gangtok frontier post"
    },
    {
      id: "rohtang-pass",
      name: "Rohtang Pass",
      elevation: "3,980 m (13,058 ft)",
      range: "Pir Panjal (Western Himalayas)",
      coords: [32.370, 77.240],
      type: "himalayan_pass",
      importance: "Strategic high mountain pass connecting the lush Kullu Valley with the arid high-altitude Buddhist valleys of Lahaul, Spiti, and Ladakh on the ancient wool and salt trade network.",
      campaigns: "Ancient salt trade, trans-Himalayan Buddhist pilgrimage",
      garrison: "Manali & Keylong"
    },
    {
      id: "zoji-la",
      name: "Zoji La",
      elevation: "3,528 m (11,575 ft)",
      range: "Greater Himalayas",
      coords: [34.280, 75.500],
      type: "himalayan_pass",
      importance: "The historic high-altitude gateway between the Kashmir Valley (Srinagar) and the trans-Himalayan plateau of Ladakh (Kargil and Leh).",
      campaigns: "Operation Bison (1948 - Stuart light tanks deployed at extreme altitude)",
      garrison: "Sonamarg & Dras"
    }
  ],

  // =========================================================================
  // SACRED & STRATEGIC RIVER CONFLUENCES (SANGAMS)
  // =========================================================================
  confluences: [
    {
      name: "Triveni Sangam (Prayagraj)",
      coords: [25.428, 81.884],
      rivers: "Ganga + Yamuna (+ mythical Sarasvati)",
      importance: "Holiest river confluence in Hinduism, spiritual capital, and strategic apex of the Gangetic Doab where Akbar constructed the massive Allahabad Fort."
    },
    {
      name: "Pataliputra Confluence",
      coords: [25.610, 85.140],
      rivers: "Ganga + Son + Gandak",
      importance: "Fluvial setting associated with Pataliputra's development as a strategically protected capital and major river-transport centre."
    },
    {
      name: "Panjnad Sangam",
      coords: [29.340, 71.020],
      rivers: "Jhelum + Chenab + Ravi + Beas + Sutlej",
      importance: "Where all five historic Punjab rivers combine into a single mighty stream before emptying into the Indus."
    }
  ],

  // =========================================================================
  // HIGH-PRECISION GEOMORPHIC HYDROGRAPHY (NATURAL BENDS, GORGES & DELTAS)
  // =========================================================================
  rivers: [
    {
      name: "Indus (Sindhu) River System",
      confidence: "medium",
      sourceIds: ["atlas-methodology"],
      sanskritName: "Sindhu (सिन्धु)",
      length: "3,180 km (1,976 mi)",
      color: "#38bdf8",
      description: "Cradle of the Indus Valley Civilization and ancient Vedic Sapta Sindhu. Originates in western Tibet near Mount Kailash, cuts through towering Himalayan gorges around Nanga Parbat, breaks through the Attock gorge, and traverses the Punjab and Sindh alluvial plains into the Arabian Sea.",
      capitalsOnBanks: ["Taxila (nearby)", "Attock", "Harappa (on Ravi)", "Mohenjo-daro"],
      battlesOnShore: ["Battle of the Hydaspes (326 BCE)", "Alexander's Indus Flotilla"],
      paths: [
        [
          [31.20, 81.30], [31.85, 80.40], [32.50, 79.50], [33.20, 78.80],
          [33.80, 78.00], [34.05, 77.80], [34.15, 77.58], [34.35, 77.10],
          [34.50, 76.50], [34.60, 76.10], [34.90, 75.80], [35.30, 75.60],
          [35.60, 75.20], [35.50, 74.80], [35.25, 74.30], [34.80, 73.20],
          [34.40, 72.95], [34.20, 72.80], [33.88, 72.24], [33.45, 71.95],
          [33.10, 71.80], [32.80, 71.60], [32.50, 71.40], [32.00, 71.20],
          [31.60, 70.90], [31.00, 70.85], [30.40, 70.80], [29.80, 70.90],
          [29.34, 71.02], [28.85, 70.40], [28.40, 69.90], [28.00, 69.40],
          [27.70, 68.80], [27.33, 68.14], [26.80, 68.10], [26.10, 68.20],
          [25.40, 68.40], [24.95, 68.20], [24.75, 67.90], [24.40, 67.60], [24.10, 67.40]
        ],
        // Jhelum
        [
          [33.55, 75.30], [33.72, 75.10], [34.08, 74.80], [34.22, 74.50],
          [34.20, 74.30], [34.10, 73.70], [33.60, 73.72], [33.15, 73.75],
          [32.93, 73.72], [32.65, 73.40], [32.40, 73.10], [32.05, 72.80],
          [31.80, 72.50], [31.18, 72.15]
        ],
        // Chenab
        [
          [32.80, 76.00], [33.05, 75.60], [33.15, 75.30], [32.90, 74.80],
          [32.60, 74.40], [32.40, 74.10], [32.10, 73.50], [31.80, 72.90],
          [31.18, 72.15], [30.50, 71.80], [29.80, 71.30], [29.34, 71.02]
        ],
        // Ravi
        [
          [32.40, 76.30], [32.20, 75.80], [32.00, 75.20], [31.75, 74.80],
          [31.60, 74.60], [31.52, 74.35], [31.15, 73.80], [30.80, 73.30],
          [30.63, 72.87], [30.40, 72.10], [30.20, 71.80]
        ],
        // Beas & Sutlej
        [
          [32.30, 77.10], [32.00, 76.80], [31.80, 76.30], [31.60, 76.00],
          [31.40, 75.80], [31.20, 75.30], [31.15, 75.00]
        ],
        [
          [31.50, 78.60], [31.40, 77.80], [31.30, 77.20], [31.40, 76.40],
          [31.10, 75.50], [30.85, 75.10], [30.60, 74.80], [30.20, 73.80],
          [29.80, 72.50], [29.34, 71.02]
        ]
      ]
    },
    {
      name: "Ghaggar-Hakra / Ancient Sarasvati Basin",
      confidence: "low",
      sourceIds: ["singh-ghaggar-2017", "atlas-methodology"],
      sanskritName: "Sarasvatī (सरस्वती)",
      length: "Paleochannel system with debated flow history",
      color: "#f59e0b",
      description: "A major paleochannel and seasonal river system associated with many Harappan settlements. Its relationship to the Vedic Sarasvati, former tributaries, perennial flow and southern termination remain subjects of active research.",
      capitalsOnBanks: ["Rakhigarhi", "Kalibangan", "Banawali", "Ganweriwala"],
      battlesOnShore: ["Sacred Rigvedic fire altars"],
      paths: [
        [
          [30.85, 77.15], [30.55, 76.95], [30.30, 76.80], [29.95, 76.30],
          [29.80, 75.80], [29.55, 75.90], [29.28, 76.11], [29.47, 74.13],
          [29.20, 73.70], [28.90, 73.20], [28.50, 72.50], [28.20, 71.80],
          [27.80, 71.10], [27.40, 70.50], [26.80, 69.80], [26.20, 69.10],
          [25.50, 68.90], [24.80, 68.80], [24.20, 69.40], [23.90, 70.20]
        ]
      ]
    },
    {
      name: "Ganges (Ganga) & Yamuna Network",
      confidence: "medium",
      sourceIds: ["atlas-methodology"],
      sanskritName: "Gaṅgā (गङ्गा) & Yamunā (यमुना)",
      length: "Ganges: 2,525 km (1,569 mi) • Yamuna: 1,376 km (855 mi)",
      color: "#22d3ee",
      description: "The imperial sacred artery of Aryavarta, Hindustan, and modern India. Sustains one of the world's most fertile agricultural plains and historic imperial capitals: Pataliputra, Kannauj, Varanasi, Mathura, Delhi, and Agra.",
      capitalsOnBanks: ["Hastinapura", "Delhi", "Agra", "Kannauj", "Prayagraj", "Varanasi", "Pataliputra", "Calcutta"],
      battlesOnShore: ["Battle of Plassey (1757)", "Battle of Buxar (1764)", "Battle of Chausa (1539)"],
      paths: [
        [
          [30.98, 78.93], [30.55, 78.75], [30.15, 78.60], [29.95, 78.16],
          [29.50, 78.10], [29.00, 78.10], [28.60, 78.40], [28.20, 78.80],
          [27.80, 79.20], [27.40, 79.50], [27.05, 79.91], [26.75, 80.15],
          [26.46, 80.33], [26.10, 80.80], [25.80, 81.20], [25.50, 81.50],
          [25.43, 81.84], [25.35, 82.15], [25.28, 82.50], [25.30, 82.80],
          [25.31, 83.00], [25.45, 83.25], [25.55, 83.60], [25.56, 83.98],
          [25.65, 84.40], [25.68, 84.80], [25.61, 85.14], [25.50, 85.60],
          [25.40, 86.20], [25.35, 86.60], [25.25, 87.00], [25.15, 87.40],
          [25.05, 87.80], [24.80, 87.95], [24.50, 88.05], [24.10, 88.10],
          [23.75, 88.25], [23.40, 88.40], [22.90, 88.39], [22.57, 88.36],
          [22.20, 88.30], [21.80, 88.20]
        ],
        // Padma distributary
        [
          [24.80, 87.95], [24.55, 88.30], [24.30, 88.60], [24.10, 89.10],
          [23.80, 89.80], [23.50, 90.20], [23.20, 90.60], [22.70, 90.75], [22.20, 90.80]
        ],
        // Yamuna
        [
          [31.01, 78.45], [30.70, 78.00], [30.40, 77.60], [29.80, 77.10],
          [29.20, 77.15], [28.66, 77.23], [28.35, 77.30], [28.10, 77.40],
          [27.75, 77.55], [27.50, 77.68], [27.18, 78.01], [26.95, 78.35],
          [26.80, 78.60], [26.45, 79.10], [26.10, 79.50], [25.95, 80.00],
          [25.80, 80.50], [25.60, 81.10], [25.43, 81.84]
        ]
      ]
    },
    {
      name: "Brahmaputra (Tsangpo / Dihang)",
      confidence: "medium",
      sourceIds: ["atlas-methodology"],
      sanskritName: "Brahmaputra (ब्रह्मपुत्र / लौहित्य)",
      length: "2,900 km (1,800 mi)",
      color: "#06b6d4",
      description: "Mighty trans-Himalayan braided river. Originates in Tibet as the Yarlung Tsangpo, makes the dramatic U-turn around Namcha Barwa, surges into Assam, and fed the Ahom kingdom's riverine naval defense at Saraighat.",
      capitalsOnBanks: ["Charaideo", "Guwahati (Pragjyotishpura)", "Tezpur"],
      battlesOnShore: ["Battle of Saraighat (1671 CE: Ahom naval victory)"],
      paths: [
        [
          [28.00, 95.80], [27.80, 95.30], [27.50, 94.80], [27.10, 94.20],
          [26.80, 93.40], [26.55, 92.80], [26.18, 91.68], [26.10, 90.60],
          [25.80, 89.90], [25.10, 89.70], [24.00, 89.80], [23.20, 90.60]
        ]
      ]
    },
    {
      name: "Narmada & Tapti (The Deccan Defensive Rift)",
      confidence: "medium",
      sourceIds: ["atlas-methodology"],
      sanskritName: "Narmadā (नर्मदा / रेवा) & Tāptī (ताप्ती)",
      length: "Narmada: 1,312 km (815 mi) • Tapti: 724 km (450 mi)",
      color: "#34d399",
      description: "Flowing westward through a deep tectonic rift valley between the Vindhya and Satpura ranges. Formed the natural military barrier that halted northern conquerors (such as Emperor Harsha in 618 CE).",
      capitalsOnBanks: ["Maheshwar (Mahishmati)", "Burhanpur", "Bharuch (Barygaza)", "Surat"],
      battlesOnShore: ["Battle of the Narmada (618 CE: Pulakeshin II vs. Harsha)"],
      paths: [
        [
          [22.67, 81.75], [22.75, 81.20], [22.80, 80.80], [23.18, 79.95],
          [23.05, 79.40], [22.90, 78.80], [22.75, 77.70], [22.45, 76.80],
          [22.17, 76.22], [22.05, 75.40], [21.90, 74.80], [21.80, 74.20],
          [21.75, 73.80], [21.70, 72.99]
        ],
        [
          [21.78, 78.20], [21.55, 77.20], [21.31, 76.22], [21.20, 75.95],
          [21.15, 75.80], [21.05, 75.20], [21.00, 74.50], [21.10, 73.80], [21.17, 72.83]
        ]
      ]
    },
    {
      name: "Godavari, Krishna & Tungabhadra (Heart of the Deccan)",
      confidence: "medium",
      sourceIds: ["atlas-methodology"],
      sanskritName: "Godāvarī (गोदावरी) & Kṛṣṇā (कृष्णा)",
      length: "Godavari: 1,465 km (910 mi) • Krishna: 1,400 km (870 mi)",
      color: "#818cf8",
      description: "The primary drainage basins of peninsular India. Provided strategic defensive moats and agricultural surplus for the Satavahanas, Chalukyas, Rashtrakutas, and the Vijayanagara Empire.",
      capitalsOnBanks: ["Paithan (Pratishthana)", "Hampi (Vijayanagara)", "Warangal", "Amaravati"],
      battlesOnShore: ["Battle of Talikota (1565 CE)", "Battle of Raichur (1520 CE)"],
      paths: [
        // Godavari
        [
          [19.92, 73.53], [19.98, 73.80], [19.75, 74.50], [19.48, 75.38],
          [19.30, 76.20], [19.15, 77.30], [18.95, 78.10], [18.80, 78.90],
          [18.60, 79.50], [18.40, 80.20], [17.90, 80.80], [17.50, 81.30],
          [17.00, 81.78], [16.60, 82.20]
        ],
        // Krishna
        [
          [17.92, 73.65], [17.60, 73.90], [17.30, 74.20], [16.85, 74.80],
          [16.50, 75.80], [16.35, 76.50], [16.20, 77.30], [16.15, 78.20],
          [16.40, 79.50], [16.51, 80.51], [16.10, 80.90], [15.80, 80.85]
        ],
        // Tungabhadra
        [
          [14.00, 75.50], [14.40, 75.70], [14.80, 75.90], [15.10, 76.15],
          [15.33, 76.46], [15.60, 77.20], [15.90, 78.10]
        ]
      ]
    },
    {
      name: "Kaveri (Cauvery - The Southern Granary)",
      confidence: "medium",
      sourceIds: ["atlas-methodology"],
      sanskritName: "Kāverī (कावेरी)",
      length: "805 km (500 mi)",
      color: "#f472b6",
      description: "The 'Ganga of the South'. Fed the ancient Grand Anicut (Kallanai dam), the island fortress of Srirangapatna, and the fertile Chola delta at Thanjavur.",
      capitalsOnBanks: ["Srirangapatna", "Thanjavur", "Gangaikonda Cholapuram", "Poompuhar"],
      battlesOnShore: ["Siege of Seringapatam (1799 CE)"],
      paths: [
        [
          [12.38, 75.48], [12.40, 75.90], [12.42, 76.69], [12.20, 77.10],
          [12.05, 77.40], [11.80, 77.80], [11.55, 77.90], [11.30, 78.00],
          [11.00, 78.35], [10.85, 78.70], [10.78, 79.13], [10.95, 79.50], [11.15, 79.85]
        ]
      ]
    }
  ],

  // =========================================================================
  // ANCIENT TRADE HIGHWAYS
  // =========================================================================
  tradeRoutes: [
    {
      id: "uttarapatha",
      name: "Uttarapatha (Grand Trunk Highway)",
      period: "c. 500 BCE – Present",
      validFrom: -500,
      validTo: 1947,
      color: "#eab308",
      routeType: "Evolving overland road network",
      certainty: "Major cities are documented; individual alignments changed across two millennia",
      sourceIds: ["unesco-silk-road-india", "atlas-methodology"],
      terrain: "Khyber and Indus gateways, Punjab plains, Yamuna–Ganga doab and lower Ganga basin",
      description: "The northern highway was an evolving network rather than a single fixed road. It connected Gandhara and Taxila to the great cities of the Gangetic plain and the Bengal port of Tamralipti; later states repaired and redirected parts of the corridor.",
      path: [
        [34.01, 71.52], [33.74, 72.82], [32.57, 74.08], [31.52, 74.35],
        [30.91, 75.85], [29.97, 76.88], [28.66, 77.23], [27.49, 77.67],
        [27.05, 79.91], [26.80, 82.20], [25.31, 83.00], [25.61, 85.14],
        [23.68, 86.99], [22.30, 87.92]
      ],
      paths: [
        {
          name: "Gandhara–Gangetic trunk corridor",
          path: [
            [34.01, 71.52], [33.74, 72.82], [32.57, 74.08], [31.52, 74.35],
            [30.91, 75.85], [29.97, 76.88], [28.66, 77.23], [27.49, 77.67],
            [27.05, 79.91], [26.80, 82.20], [25.31, 83.00], [25.61, 85.14],
            [23.68, 86.99], [22.30, 87.92]
          ]
        },
        {
          name: "Central Ganga urban branch",
          path: [
            [27.49, 77.67], [28.37, 79.42], [27.51, 82.05], [26.80, 82.20],
            [25.45, 81.84], [25.31, 83.00]
          ]
        },
        {
          name: "Buddhist eastern branch",
          path: [
            [25.31, 83.00], [26.74, 83.89], [25.99, 85.13], [25.61, 85.14],
            [25.02, 85.42], [24.70, 84.99]
          ]
        }
      ],
      hubs: [
        { name: "Purushapura (Peshawar)", coords: [34.01, 71.52] },
        { name: "Taxila", coords: [33.74, 72.82] },
        { name: "Mathura", coords: [27.49, 77.67] },
        { name: "Shravasti", coords: [27.51, 82.05] },
        { name: "Saketa (Ayodhya)", coords: [26.80, 82.20] },
        { name: "Kausambi / Prayaga", coords: [25.45, 81.84] },
        { name: "Kasi (Varanasi)", coords: [25.31, 83.00] },
        { name: "Pataliputra", coords: [25.61, 85.14] },
        { name: "Tamralipti", coords: [22.30, 87.92] }
      ]
    },
    {
      id: "dakshinapatha",
      name: "Dakshinapatha (Great Southern Highway)",
      period: "c. 400 BCE – 1200 CE",
      validFrom: -400,
      validTo: 1200,
      color: "#06b6d4",
      routeType: "Interlinked southern caravan corridors",
      certainty: "The principal hubs are known; the road varied by dynasty, season and commodity",
      sourceIds: ["atlas-methodology"],
      terrain: "Malwa plateau, Narmada and Tapti gateways, Deccan uplands, eastern passes and Tamil plains",
      description: "Dakshinapatha described a family of southern roads. Caravan traffic linked the Ganga basin and Ujjain to the Narmada gateways, Pratishthana and the Deccan, with branches toward the east coast and Tamil country.",
      path: [
        [25.31, 83.00], [24.58, 80.83], [23.18, 75.77], [22.17, 76.22],
        [21.31, 76.22], [20.00, 73.78], [19.48, 75.38], [18.32, 76.07],
        [17.68, 75.92], [17.38, 78.48], [16.51, 80.51], [14.68, 77.60],
        [12.83, 79.70], [10.79, 78.70], [9.92, 78.11]
      ],
      paths: [
        {
          name: "Malwa–Deccan caravan spine",
          path: [
            [25.31, 83.00], [24.58, 80.83], [23.18, 75.77], [22.17, 76.22],
            [21.31, 76.22], [20.00, 73.78], [19.48, 75.38], [18.32, 76.07],
            [17.68, 75.92], [16.83, 75.71], [14.85, 74.13]
          ]
        },
        {
          name: "Eastern Deccan and Coromandel branch",
          path: [
            [19.48, 75.38], [18.32, 76.07], [17.38, 78.48], [16.51, 80.51],
            [15.50, 80.05], [14.68, 77.60], [12.83, 79.70], [10.79, 78.70],
            [9.92, 78.11]
          ]
        },
        {
          name: "Western ports branch",
          path: [
            [21.31, 76.22], [20.55, 74.53], [19.99, 73.79], [19.18, 73.88],
            [18.52, 73.86]
          ]
        }
      ],
      hubs: [
        { name: "Kasi (Varanasi)", coords: [25.31, 83.00] },
        { name: "Ujjain", coords: [23.18, 75.77] },
        { name: "Mahishmati / Maheshwar", coords: [22.17, 76.22] },
        { name: "Burhanpur gateway", coords: [21.31, 76.22] },
        { name: "Pratishthana (Paithan)", coords: [19.48, 75.38] },
        { name: "Tagara (Ter)", coords: [18.32, 76.07] },
        { name: "Kanchi", coords: [12.83, 79.70] },
        { name: "Madurai", coords: [9.92, 78.11] }
      ]
    },
    {
      id: "maritime-spice-route",
      name: "Maritime Spice & Periplus Route",
      period: "c. 100 BCE – 1500 CE",
      validFrom: -100,
      validTo: 1500,
      color: "#ec4899",
      mode: "maritime",
      certainty: "Documented exchange network; the displayed coastal itinerary is a schematic reconstruction",
      sourceIds: ["atlas-methodology", "unesco-monsoon-sailing"],
      description: "The ancient Indian Ocean maritime highway documented in the 'Periplus of the Erythraean Sea'. Carried black pepper, pearls, fine muslin, and Roman gold between Red Sea ports, Malabar, and Coromandel.",
      path: [
        [21.70, 72.99], [19.38, 72.82], [10.15, 76.20], [8.50, 77.00],
        [8.65, 78.13], [11.90, 79.82], [22.30, 87.92]
      ]
    }
  ],

  // =========================================================================
  // SEASONAL INDIAN OCEAN MONSOON SAILING WINDOWS
  // =========================================================================
  monsoonWinds: [
    {
      id: "southwest-monsoon",
      name: "Southwest Monsoon",
      season: "approximately April–October",
      direction: "Southwest to northeast across the Arabian Sea and Bay of Bengal",
      color: "#22d3ee",
      confidence: "high",
      sourceIds: ["unesco-monsoon-sailing"],
      description: "The summer monsoon carried sailing vessels from East Africa and Arabia toward western India and supported eastward passages from India toward Sri Lanka and Southeast Asia. Exact departure windows varied by port, vessel and year.",
      vectors: [
        [[-5.0, 48.0], [1.0, 54.0], [7.0, 60.0], [13.0, 67.0], [18.5, 72.5]],
        [[4.0, 56.0], [8.0, 61.0], [12.0, 66.0], [16.0, 72.0], [20.0, 75.0]],
        [[5.0, 79.0], [8.0, 84.0], [11.0, 90.0], [9.0, 96.0], [6.0, 101.0]]
      ]
    },
    {
      id: "northeast-monsoon",
      name: "Northeast Monsoon",
      season: "approximately October–April",
      direction: "Northeast to southwest across the northern Indian Ocean",
      color: "#a78bfa",
      confidence: "high",
      sourceIds: ["unesco-monsoon-sailing"],
      description: "The winter reversal enabled return voyages from India toward Arabia and East Africa and westward or southwestward movement from the Bay of Bengal. These are broad prevailing patterns, not daily wind forecasts.",
      vectors: [
        [[21.0, 73.0], [17.0, 68.0], [12.0, 62.0], [7.0, 56.0], [2.0, 50.0]],
        [[13.0, 80.0], [10.0, 76.0], [7.0, 71.0], [3.0, 65.0], [-1.0, 59.0]],
        [[18.0, 89.0], [14.0, 85.0], [10.0, 81.0], [7.0, 78.0], [5.0, 76.0]]
      ]
    }
  ],

  // =========================================================================
  // MODERN BORDER REFERENCE OVERLAY
  // =========================================================================
  modernIndiaBorder: [
    [37.0, 74.5], [36.5, 77.0], [34.5, 79.0], [32.5, 79.0],
    [31.0, 78.5], [30.5, 81.0], [28.0, 82.0], [27.0, 88.0],
    [28.0, 88.5], [27.5, 89.0], [27.0, 92.5], [28.2, 94.5],
    [28.0, 97.0], [26.5, 96.5], [24.0, 94.5], [22.0, 93.0],
    [21.5, 89.0], [22.0, 88.0], [19.0, 85.0], [16.0, 81.0],
    [13.0, 80.2], [10.0, 79.8], [8.08, 77.55], [8.5, 76.9],
    [11.5, 75.8], [15.5, 73.8], [19.0, 72.8], [21.0, 72.6],
    [21.0, 69.5], [22.5, 68.8], [24.5, 68.2], [24.0, 71.0],
    [27.0, 70.5], [28.5, 70.0], [30.0, 71.5], [31.5, 74.5],
    [32.5, 75.0], [34.5, 74.0], [37.0, 74.5]
  ]
};
