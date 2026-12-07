/**
 * Causal history layer.
 *
 * These records explain why a mapped change occurred. They deliberately
 * separate conditions (causes), the process of change (mechanisms), and the
 * effects visible afterward (consequences). Causation is interpretive, so
 * confidence and sources travel with every record.
 */
window.HISTORICAL_CAUSAL_EVENTS = [
  // Indus Valley Civilization
  {
    id: "indus-regional-foundations", eraId: "indus-valley", year: -3300,
    title: "Regional communities create an urban foundation", direction: "rise", category: "economy",
    summary: "Farming villages, craft traditions, and exchange networks became increasingly connected long before the mature cities appeared.",
    causes: ["Productive river plains supported larger permanent settlements", "Craft and exchange networks linked several ecological zones"],
    mechanisms: ["Settlements specialized and shared material conventions", "Regional interaction gradually increased coordination"],
    consequences: ["A connected Early Harappan cultural zone emerged", "The institutional base for later urbanization was created"],
    confidence: "medium", sourceIds: ["atlas-methodology", "singh-ghaggar-2017"]
  },
  {
    id: "indus-urban-integration", eraId: "indus-valley", year: -2600,
    title: "Shared standards support large cities", direction: "consolidation", category: "administration",
    summary: "Urban growth was sustained by shared weights, brick proportions, seals, drainage practices, and wide exchange, although no single imperial government is known.",
    causes: ["Dense settlement and surplus made urban coordination useful", "Long-distance trade rewarded predictable measures and production"],
    mechanisms: ["Major centres adopted interoperable standards", "Craft, storage, water, and street systems were organized at city scale"],
    consequences: ["Harappa, Mohenjo-daro, Dholavira, and other centres expanded", "A broad cultural system operated without a demonstrated capital"],
    confidence: "medium", sourceIds: ["atlas-methodology", "ignca-lothal-review"]
  },
  {
    id: "indus-system-pressure", eraId: "indus-valley", year: -2200,
    title: "Environmental and commercial pressures accumulate", direction: "pressure", category: "environment",
    summary: "Changing river behaviour and climate interacted with shifts in external exchange; no single-cause collapse explains the entire civilization.",
    causes: ["River channels and water reliability changed unevenly", "West Asian exchange networks also changed"],
    mechanisms: ["Some settlements lost logistical advantages", "Households and production adapted differently by region"],
    consequences: ["Growth became less uniform across the cultural sphere", "Vulnerability increased in some large urban centres"],
    confidence: "medium", sourceIds: ["singh-ghaggar-2017", "atlas-methodology"]
  },
  {
    id: "indus-deurbanization", eraId: "indus-valley", year: -1900,
    title: "Urban networks decentralize", direction: "decline", category: "environment",
    summary: "The mature urban system contracted gradually and regionally rather than ending in one invasion or disaster.",
    causes: ["Hydroclimatic and river changes disrupted some settlement systems", "Long-distance exchange and urban specialization weakened"],
    mechanisms: ["Population shifted toward smaller settlements and new regions", "Standardized urban practices became less common"],
    consequences: ["Large cities declined or changed function", "Regional Late Harappan cultures continued and transformed older practices"],
    confidence: "medium", sourceIds: ["singh-ghaggar-2017", "atlas-methodology"]
  },
  {
    id: "indus-regional-transition", eraId: "indus-valley", year: -1300,
    title: "Regional cultures replace the mature urban system", direction: "transition", category: "economy",
    summary: "Settlement and material traditions persisted in altered local forms; the map therefore fades a cultural zone rather than depicting a vanished population.",
    causes: ["Centuries of decentralization weakened system-wide uniformity", "New regional settlement and exchange patterns took precedence"],
    mechanisms: ["Local traditions recombined inherited practices", "Political and cultural identities became more regionally distinct"],
    consequences: ["The mature Harappan cultural envelope no longer describes the evidence", "Later societies occupied many connected landscapes"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },

  // Vedic period
  {
    id: "vedic-pastoral-networks", eraId: "vedic-period", year: -1500,
    title: "Pastoral and agrarian communities form new networks", direction: "rise", category: "economy",
    summary: "Mobile pastoral groups and established farming populations interacted across the northwest; the period is a cultural transition, not a single invasion line.",
    causes: ["Pastoral mobility connected river and grazing zones", "Local agrarian communities supplied durable settlement bases"],
    mechanisms: ["Kinship, ritual, exchange, and conflict organized communities", "Languages and practices changed through prolonged interaction"],
    consequences: ["Early Vedic cultural networks became visible in texts and archaeology", "Authority remained distributed among clans and chiefs"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "vedic-kuru-panchala", eraId: "vedic-period", year: -1000,
    title: "Larger chiefdoms consolidate in the upper Ganges region", direction: "consolidation", category: "administration",
    summary: "More settled agriculture and ritual institutions supported larger territorial communities such as Kuru-Panchala.",
    causes: ["Settlement expanded eastward into cultivable plains", "Elites used shared ritual traditions to stabilize authority"],
    mechanisms: ["Chiefly lineages combined smaller communities", "Permanent settlements increased surplus and military capacity"],
    consequences: ["Political organization became more territorial", "Upper Ganges centres gained cultural influence"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "vedic-agrarian-shift", eraId: "vedic-period", year: -800,
    title: "Agrarian expansion changes the balance of power", direction: "pressure", category: "economy",
    summary: "Denser cultivation, growing towns, and new social institutions made older clan-based forms less sufficient.",
    causes: ["Agriculture and settlement intensified in the Ganges basin", "Trade and craft production connected emerging towns"],
    mechanisms: ["Revenue and land became more important to rulers", "Assemblies, monarchies, and oligarchies competed as political forms"],
    consequences: ["Population and power shifted eastward", "Conditions formed for larger states and new religious debates"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "vedic-state-transition", eraId: "vedic-period", year: -600,
    title: "Lineage polities give way to territorial states", direction: "transition", category: "administration",
    summary: "By the mid-first millennium BCE, the useful map unit is no longer a broad Vedic cultural zone but competing mahajanapadas.",
    causes: ["Urbanization and surplus supported standing institutions", "Competition rewarded larger territorial organization"],
    mechanisms: ["Monarchies and oligarchic republics formalized control", "Taxation, armies, and fortified centres expanded"],
    consequences: ["Sixteen major-state traditions dominate later accounts", "Magadha entered a contest for northern supremacy"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },

  // Mahajanapadas
  {
    id: "mahajanapada-state-system", eraId: "mahajanapadas", year: -600,
    title: "Cities and revenue sustain a competitive state system", direction: "rise", category: "economy",
    summary: "Urban markets, agricultural surplus, coin use, and fortified centres supported numerous monarchies and republics.",
    causes: ["Ganges-basin cultivation produced taxable surplus", "Trade routes encouraged urban and craft growth"],
    mechanisms: ["States fortified capitals and regularized extraction", "Armies and officials extended control beyond kinship groups"],
    consequences: ["A multi-state political system emerged", "Competition increasingly favoured resource-rich eastern kingdoms"],
    confidence: "medium", sourceIds: ["atlas-methodology", "unesco-silk-road-india"]
  },
  {
    id: "magadha-advantage", eraId: "mahajanapadas", year: -544,
    title: "Magadha converts geography into political advantage", direction: "consolidation", category: "economy",
    summary: "Access to fertile land, rivers, timber, elephants, and eastern trade helped Magadha support sustained expansion.",
    causes: ["The lower Ganges plains offered a large agrarian base", "River connections eased movement and supply"],
    mechanisms: ["Rulers absorbed neighbours through war and diplomacy", "A fortified capital and revenue base sustained larger forces"],
    consequences: ["Magadha outlasted several western rivals", "The political centre of gravity moved toward the middle Ganges"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "mahajanapada-imperial-competition", eraId: "mahajanapadas", year: -430,
    title: "Conquest narrows the field of rival states", direction: "pressure", category: "military",
    summary: "Successive Magadhan dynasties absorbed or subordinated major rivals, making smaller-state independence harder to sustain.",
    causes: ["Rival states competed for routes, river crossings, and farmland", "Larger treasuries could maintain stronger armies"],
    mechanisms: ["Siege, alliance, marriage, and annexation reduced competitors", "Administrative centres linked newly acquired territory"],
    consequences: ["Magadha became the dominant northern power", "A subcontinental empire became institutionally possible"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "nanda-maurya-transition", eraId: "mahajanapadas", year: -322,
    title: "A dynastic overthrow creates the Mauryan state", direction: "transition", category: "succession",
    summary: "The Nanda regime's resources passed to Chandragupta Maurya after a political and military takeover in Magadha.",
    causes: ["Magadha already possessed exceptional fiscal and military capacity", "Elite opposition and frontier warfare created an opening"],
    mechanisms: ["Chandragupta and allies displaced the Nandas", "Existing Magadhan institutions were redirected into expansion"],
    consequences: ["The multi-state era gave way to Mauryan predominance", "Expansion toward the northwest accelerated"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },

  // Mauryan empire
  {
    id: "maurya-foundation", eraId: "maurya-empire", year: -322,
    title: "Chandragupta builds on Magadha's military-fiscal base", direction: "rise", category: "administration",
    summary: "Mauryan expansion combined inherited Magadhan resources with a new ruling house and opportunities created by post-Alexander fragmentation.",
    causes: ["Magadha supplied revenue, manpower, and an established capital", "Northwestern successor politics created room for expansion"],
    mechanisms: ["The new dynasty secured the Gangetic core", "Campaigns and negotiated settlements extended authority northwest"],
    consequences: ["A large territorial empire formed", "Pataliputra became the centre of an interregional state"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "maurya-northwest", eraId: "maurya-empire", year: -305,
    title: "War and diplomacy secure the northwestern frontier", direction: "consolidation", category: "alliance",
    summary: "Conflict with Seleucus ended in a settlement that recognized Mauryan control over extensive northwestern territories.",
    causes: ["Both empires claimed parts of Alexander's former frontier", "Distance made permanent Seleucid control difficult"],
    mechanisms: ["Military pressure was followed by a negotiated agreement", "Diplomatic exchange stabilized the frontier"],
    consequences: ["Mauryan reach expanded toward Afghanistan", "The empire could redirect attention to internal consolidation"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "ashoka-kalinga", eraId: "maurya-empire", year: -261,
    title: "Kalinga changes the language of imperial rule", direction: "pressure", category: "military",
    summary: "A costly conquest was followed by Ashoka's public emphasis on dhamma, welfare, restraint, and moral authority.",
    causes: ["Kalinga remained strategically independent on the eastern coast", "Mauryan expansion sought a more continuous imperial sphere"],
    mechanisms: ["Conquest produced mass suffering acknowledged in inscriptions", "Edicts reframed kingship and communicated policy across regions"],
    consequences: ["Territorial expansion slowed in the surviving record", "Imperial legitimacy was expressed through ethical as well as coercive claims"],
    confidence: "high", sourceIds: ["atlas-methodology", "ashoka-edicts-fordham"]
  },
  {
    id: "maurya-post-ashoka", eraId: "maurya-empire", year: -232,
    title: "Succession and scale weaken central command", direction: "decline", category: "succession",
    summary: "After Ashoka, shorter reigns and regional pressures made a very large empire harder to coordinate; the exact mix of causes remains debated.",
    causes: ["Repeated succession reduced continuity at the centre", "Distance and diverse provincial interests strained coordination"],
    mechanisms: ["Provincial elites gained autonomy", "The central court lost fiscal and military leverage"],
    consequences: ["Northwestern and southern regions slipped from control", "The imperial core contracted toward Magadha"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "maurya-sunga-transition", eraId: "maurya-empire", year: -185,
    title: "A court overthrow ends the Mauryan dynasty", direction: "transition", category: "succession",
    summary: "The last Mauryan ruler was killed in a coup by Pushyamitra, while regional powers already controlled much of the former empire.",
    causes: ["Central authority had contracted over several reigns", "Military commanders and regional elites held growing power"],
    mechanisms: ["A commander seized the Magadhan court", "Regional polities retained or asserted independence"],
    consequences: ["The Mauryan imperial framework ended", "Shunga, Indo-Greek, Satavahana, and other powers shaped a plural political landscape"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },

  // Classical age
  {
    id: "classical-regional-networks", eraId: "classical-age", year: -185,
    title: "Regional states flourish after Mauryan contraction", direction: "rise", category: "economy",
    summary: "Multiple courts connected inland agriculture, caravan routes, and Indian Ocean exchange rather than recreating one empire immediately.",
    causes: ["Mauryan provinces and frontier zones became autonomous", "Trade connected regional production to wider markets"],
    mechanisms: ["Shunga, Satavahana, Indo-Greek, and later Kushan rulers built regional bases", "Courts patronized routes, towns, and religious institutions"],
    consequences: ["Political pluralism replaced Mauryan unity", "Artistic and religious forms circulated across long distances"],
    confidence: "medium", sourceIds: ["atlas-methodology", "unesco-silk-road-india", "unesco-monsoon-sailing"]
  },
  {
    id: "kushan-corridor", eraId: "classical-age", year: 78,
    title: "The Kushans connect Central and South Asian corridors", direction: "consolidation", category: "economy",
    summary: "Control of northwestern routes linked Central Asian, Gangetic, and Indian Ocean exchange under a powerful frontier empire.",
    causes: ["Northwestern India sat astride valuable interregional routes", "Mobile Central Asian elites consolidated former successor territories"],
    mechanisms: ["Kushan rulers secured cities and caravan corridors", "Coinage and patronage supported exchange and legitimacy"],
    consequences: ["Gandhara and Mathura became major cultural centres", "Goods, people, and religious ideas moved across a wider imperial network"],
    confidence: "medium", sourceIds: ["unesco-silk-road-india", "atlas-methodology"]
  },
  {
    id: "gupta-rise", eraId: "classical-age", year: 320,
    title: "The Guptas unite a wealthy Gangetic core", direction: "rise", category: "alliance",
    summary: "A strategic marriage, control of the middle Ganges, conquest, and tributary relationships allowed a regional dynasty to become imperial.",
    causes: ["The Ganges heartland offered population and revenue", "Fragmented regional politics created openings for alliance and conquest"],
    mechanisms: ["Marriage alliances strengthened early legitimacy", "Campaigns established direct rule in the core and looser supremacy elsewhere"],
    consequences: ["Northern India gained a durable imperial centre", "Court patronage encouraged major cultural and scientific production"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "gupta-frontier-pressure", eraId: "classical-age", year: 450,
    title: "Frontier wars and fiscal strain erode Gupta power", direction: "decline", category: "external",
    summary: "Huna incursions, succession problems, and increasingly autonomous subordinates weakened the imperial centre over decades.",
    causes: ["Repeated frontier warfare consumed resources", "Provincial and feudatory power increased as central control weakened"],
    mechanisms: ["Revenue and military capacity fragmented", "Regional rulers asserted independent titles and territories"],
    consequences: ["Gupta authority contracted in northern India", "New regional kingdoms replaced the imperial map"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "classical-regionalization", eraId: "classical-age", year: 550,
    title: "Imperial unity yields to regional courts", direction: "transition", category: "administration",
    summary: "No single event ended the classical age; political authority redistributed among successor kingdoms with distinct regional bases.",
    causes: ["The Gupta centre could no longer command former subordinates", "Trade, land grants, and military power became more regional"],
    mechanisms: ["Successor houses occupied former imperial spaces", "Local courts built their own alliances and cultural centres"],
    consequences: ["The map becomes multipolar", "Regional languages, temples, and political forms grew in importance"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },

  // Early medieval
  {
    id: "harsha-reunification", eraId: "early-medieval", year: 606,
    title: "Harsha briefly rebuilds a northern coalition", direction: "rise", category: "alliance",
    summary: "Dynastic crisis, campaigning, and alliances allowed Harsha to create a large but personally centred northern realm.",
    causes: ["Post-Gupta northern India remained politically divided", "A succession crisis propelled Harsha into leadership"],
    mechanisms: ["Campaigns and tributary alliances extended influence", "Court and religious patronage supported legitimacy"],
    consequences: ["Much of the north acknowledged Harsha's supremacy", "The realm fragmented after his death without a durable successor structure"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "tripartite-system", eraId: "early-medieval", year: 750,
    title: "Regional empires compete for the Gangetic centre", direction: "pressure", category: "military",
    summary: "Gurjara-Pratiharas, Palas, and Rashtrakutas contested Kannauj while retaining separate regional power bases.",
    causes: ["Kannauj carried strategic and symbolic value", "Powerful regional agrarian states could project armies beyond their cores"],
    mechanisms: ["Alternating campaigns prevented stable monopoly", "Feudatories and alliances shifted with military fortune"],
    consequences: ["No empire permanently unified the north", "Regional political cultures deepened despite long-range warfare"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "chola-imperial-system", eraId: "early-medieval", year: 985,
    title: "The Cholas combine agrarian revenue and naval reach", direction: "consolidation", category: "economy",
    summary: "Control of the Kaveri delta, temple-centred institutions, a capable army, and maritime power supported rapid Chola expansion.",
    causes: ["The Kaveri delta provided a rich agrarian base", "Bay of Bengal commerce rewarded control of ports and sea lanes"],
    mechanisms: ["Rajaraja and Rajendra used campaigns, garrisons, and naval expeditions", "Local institutions and temples helped organize resources"],
    consequences: ["Chola influence extended across southern India and Sri Lanka", "Maritime connections reached Southeast Asian trading networks"],
    confidence: "medium", sourceIds: ["atlas-methodology", "unesco-monsoon-sailing", "met-south-asia-chronology"]
  },
  {
    id: "early-medieval-fragmentation", eraId: "early-medieval", year: 1100,
    title: "Regional competition limits lasting imperial control", direction: "decline", category: "military",
    summary: "Chola-Chalukya rivalry, resurgent neighbours, and empowered local elites made distant territories difficult to retain.",
    causes: ["Long wars strained royal resources", "Pandya, Hoysala, and other regional powers strengthened"],
    mechanisms: ["Vassals and provinces shifted allegiance", "Military setbacks reduced access to tribute and strategic corridors"],
    consequences: ["Chola territory contracted", "A dense field of regional states confronted new northern military powers"],
    confidence: "medium", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "ghurid-transition", eraId: "early-medieval", year: 1192,
    title: "Ghurid victory opens a new north Indian state system", direction: "transition", category: "military",
    summary: "Victory at Tarain did not instantly conquer India, but it enabled Ghurid commanders to build enduring bases in the northern plains.",
    causes: ["North Indian kingdoms remained divided among competing houses", "Ghurid forces brought experienced mounted armies and frontier resources"],
    mechanisms: ["Battlefield victory broke a major defensive coalition", "Commanders captured and administered strategic cities incrementally"],
    consequences: ["Delhi became a base for successor sultans", "Regional kingdoms continued alongside a new expanding power"],
    confidence: "medium", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },

  // Delhi Sultanate and Vijayanagara
  {
    id: "sultanate-foundation", eraId: "sultanate-vijayanagara", year: 1206,
    title: "A military governorship becomes an independent sultanate", direction: "rise", category: "succession",
    summary: "After Ghurid authority fractured, Qutb al-Din Aibak and successors converted conquered bases into a Delhi-centred state.",
    causes: ["Ghurid commanders already controlled key northern cities", "The death of Muhammad of Ghor loosened imperial supervision"],
    mechanisms: ["Military elites established a new ruling succession", "Iqta assignments linked revenue to cavalry and administration"],
    consequences: ["Delhi became a durable imperial capital", "Expansion proceeded through conquest and negotiated subordination"],
    confidence: "medium", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "khalji-consolidation", eraId: "sultanate-vijayanagara", year: 1296,
    title: "Fiscal and military reforms support rapid expansion", direction: "consolidation", category: "administration",
    summary: "Alauddin Khalji tightened revenue collection, maintained a large army, defended the northwest, and projected power into the Deccan.",
    causes: ["Mongol pressure required a dependable standing force", "The Deccan offered tribute and strategic opportunities"],
    mechanisms: ["Market, revenue, and military controls supplied cavalry", "Commanders raided and subordinated distant kingdoms"],
    consequences: ["Sultanate power reached an exceptional extent", "Heavy extraction and personal command made succession fragile"],
    confidence: "medium", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "tughlaq-overextension", eraId: "sultanate-vijayanagara", year: 1327,
    title: "Ambitious centralization produces overextension", direction: "pressure", category: "administration",
    summary: "Tughlaq efforts to command the Deccan and rapidly reshape fiscal and monetary systems exceeded reliable administrative capacity.",
    causes: ["The sultanate inherited vast but unevenly controlled territory", "The court sought revenue and faster integration of distant provinces"],
    mechanisms: ["Capital transfer, taxation, and campaigns imposed high social costs", "Rebellions multiplied when policies failed or enforcement weakened"],
    consequences: ["The Deccan broke away", "Delhi's practical authority contracted despite grand imperial claims"],
    confidence: "medium", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "deccan-counterstates", eraId: "sultanate-vijayanagara", year: 1336,
    title: "Vijayanagara and the Bahmani state anchor a Deccan balance", direction: "rise", category: "military",
    summary: "Revolt against distant rule and competition for fertile, fortified corridors produced durable southern imperial centres.",
    causes: ["Delhi's hold over the Deccan weakened after repeated rebellions", "Regional elites sought control of revenue and strategic zones"],
    mechanisms: ["New capitals mobilized local warrior and agrarian networks", "Fortresses, alliances, and warfare stabilized competing blocs"],
    consequences: ["The Deccan became politically autonomous from Delhi", "Long rivalry shaped the Raichur corridor and southern state formation"],
    confidence: "medium", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "timur-fracture", eraId: "sultanate-vijayanagara", year: 1398,
    title: "Timur's invasion accelerates northern fragmentation", direction: "decline", category: "external",
    summary: "The sack of Delhi devastated the capital and exposed a sultanate already weakened by provincial independence.",
    causes: ["Tughlaq authority had contracted before the invasion", "Timur sought wealth and strategic prestige rather than permanent Indian rule"],
    mechanisms: ["A destructive campaign defeated the Delhi army and looted the capital", "Provincial rulers operated with still greater autonomy afterward"],
    consequences: ["Delhi ceased to command most former provinces", "Sayyid, Lodi, and regional successor states occupied the political field"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "panipat-transition", eraId: "sultanate-vijayanagara", year: 1526,
    title: "Lodi division and field artillery enable a Mughal victory", direction: "transition", category: "military",
    summary: "Babur defeated Ibrahim Lodi at Panipat by combining mobile tactics and gunpowder weapons with dissension inside the Lodi polity.",
    causes: ["Afghan nobles contested Ibrahim Lodi's centralizing rule", "Babur possessed a seasoned army and a Timurid claim to conquest"],
    mechanisms: ["Field fortifications, cavalry manoeuvre, and artillery disrupted a larger force", "Victory transferred Delhi and Agra to Babur"],
    consequences: ["The Delhi Sultanate's Lodi dynasty ended", "A fragile but consequential Mughal foothold began"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },

  // Mughal empire
  {
    id: "mughal-panipat-foundation", eraId: "mughal-empire", year: 1526,
    title: "A battlefield victory creates a vulnerable Mughal foothold", direction: "rise", category: "military",
    summary: "Panipat gave Babur the Delhi-Agra core, but victory over one army did not yet produce a stable empire.",
    causes: ["Lodi elite divisions weakened coordinated resistance", "Babur combined cavalry experience with effective field artillery"],
    mechanisms: ["Victory removed Ibrahim Lodi and opened the treasury centres", "Further campaigns defeated Rajput and Afghan coalitions"],
    consequences: ["Timurid rule began in north India", "The dynasty still depended heavily on its founder and campaigning army"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "mughal-restoration", eraId: "mughal-empire", year: 1556,
    title: "Restoration survives because Akbar builds institutions", direction: "consolidation", category: "administration",
    summary: "After Humayun recovered Delhi, Akbar and his regents defeated rivals and transformed a restored dynasty into a more durable state.",
    causes: ["Sur succession struggles fragmented north Indian authority", "Mughal exiles returned with Persian support and military experience"],
    mechanisms: ["The second Panipat victory secured the core", "Akbar expanded mansabdari service and integrated diverse elites"],
    consequences: ["The dynasty escaped its earlier cycle of exile", "A multi-ethnic imperial ruling class and scalable army developed"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "mughal-akbar-system", eraId: "mughal-empire", year: 1580,
    title: "Revenue reform and alliance turn conquest into empire", direction: "consolidation", category: "alliance",
    summary: "Akbar joined calibrated conquest to Rajput alliances, ranked service, and assessed land revenue, giving distant elites a stake in imperial expansion.",
    causes: ["Conquest required cooperation from powerful regional lineages", "A large cavalry state needed predictable revenue and assignments"],
    mechanisms: ["Mansabdars received rank and transferable revenue assignments", "Marriage, honour, negotiation, and selective force incorporated rulers"],
    consequences: ["Imperial capacity and territorial reach grew together", "Local autonomy persisted inside a shared court and service system"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "mughal-commercial-zenith", eraId: "mughal-empire", year: 1650,
    title: "Agrarian revenue and commerce sustain an imperial zenith", direction: "rise", category: "economy",
    summary: "A large agrarian tax base, productive cities, and expanding Indian Ocean trade supported the army, court, and monumental building.",
    causes: ["Dense cultivation generated very large land revenue", "Textile and other commercial networks connected inland producers to ports"],
    mechanisms: ["Officials and bankers transferred resources across the empire", "Court demand and provincial administration stimulated urban centres"],
    consequences: ["The empire reached high fiscal and cultural capacity", "Competition for offices and revenue assignments also intensified"],
    confidence: "medium", sourceIds: ["atlas-methodology", "unesco-monsoon-sailing", "met-south-asia-chronology"]
  },
  {
    id: "mughal-deccan-overextension", eraId: "mughal-empire", year: 1686,
    title: "Deccan conquest expands the map but strains the state", direction: "pressure", category: "military",
    summary: "Aurangzeb removed Bijapur and Golconda, yet decades of campaigning stretched supply, finance, and the mansabdari-jagir system.",
    causes: ["The court sought to eliminate independent Deccan sultanates", "Maratha resistance challenged imperial authority and communications"],
    mechanisms: ["A large field court and armies remained in the Deccan for decades", "Fort warfare and mobile resistance raised costs without final pacification"],
    consequences: ["Territory reached its maximum formal extent", "Fiscal stress, assignment shortages, and regional militarization deepened"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "mughal-1707-succession", eraId: "mughal-empire", year: 1707,
    title: "Succession war exposes structural weakness", direction: "decline", category: "succession",
    summary: "Aurangzeb's death triggered another succession contest just as war costs and competition for revenue assignments constrained the centre.",
    causes: ["No fixed primogeniture made armed succession contests recurrent", "Deccan warfare had strained treasury, army, and jagir distribution"],
    mechanisms: ["Princes and noble factions diverted armies into civil conflict", "Governors and regional powers bargained for greater autonomy"],
    consequences: ["Emperors changed rapidly and court factions strengthened", "Maratha, Sikh, Jat, and provincial states expanded their leverage"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "mughal-provincial-autonomy", eraId: "mughal-empire", year: 1724,
    title: "Provinces retain Mughal forms while escaping control", direction: "decline", category: "administration",
    summary: "Hyderabad, Bengal, and Awadh became effectively autonomous: they often preserved imperial titles and procedures while withholding practical obedience.",
    causes: ["The court could not reliably reward or discipline major governors", "Provincial revenue systems gave governors independent resources"],
    mechanisms: ["Governors made offices hereditary and built local armies", "Formal allegiance masked fiscal and military independence"],
    consequences: ["The empire became a layered successor system", "European companies could bargain and fight within provincial politics"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "mughal-nadir-shah", eraId: "mughal-empire", year: 1739,
    title: "Nadir Shah destroys the centre's remaining deterrence", direction: "decline", category: "external",
    summary: "The defeat at Karnal and sack of Delhi revealed military weakness, removed wealth, and badly damaged imperial prestige.",
    causes: ["Frontier defence and command coordination had deteriorated", "Nadir Shah commanded a battle-tested expansionist army"],
    mechanisms: ["A short campaign defeated a larger but divided Mughal force", "Delhi was occupied and enormous treasure carried away"],
    consequences: ["The treasury and prestige suffered a severe shock", "Regional powers pursued autonomy more openly"],
    confidence: "high", sourceIds: ["atlas-methodology"]
  },
  {
    id: "mughal-company-subordination", eraId: "mughal-empire", year: 1803,
    title: "The emperor becomes a protected symbol", direction: "transition", category: "external",
    summary: "Company victory over Maratha forces at Delhi placed the Mughal emperor under British protection while his name retained political value.",
    causes: ["Imperial territorial power had already collapsed", "Company and Maratha forces competed for control of north India"],
    mechanisms: ["Company troops occupied Delhi", "Colonial authority used imperial legitimacy while controlling policy and revenue"],
    consequences: ["Mughal sovereignty became principally symbolic", "The dynasty survived until the uprising of 1857"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },
  {
    id: "mughal-abolition", eraId: "mughal-empire", year: 1857,
    title: "The uprising ends the Mughal dynasty", direction: "transition", category: "military",
    summary: "Rebels made Bahadur Shah Zafar a symbolic sovereign; British recapture of Delhi led to his exile and the formal end of the dynasty.",
    causes: ["Company military and political grievances produced a broad but uneven uprising", "The Mughal name still offered a language of legitimate sovereignty"],
    mechanisms: ["Rebel forces assembled around Delhi", "British siege and recapture destroyed the revived court"],
    consequences: ["The emperor was exiled and the dynasty abolished", "Company rule was replaced by direct Crown government"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },

  // Maratha confederacy
  {
    id: "maratha-fort-state", eraId: "maratha-confederacy", year: 1674,
    title: "Forts, local networks, and mobile war sustain a new state", direction: "rise", category: "military",
    summary: "Shivaji combined hill forts, coastal strongholds, local revenue, intelligence, and fast cavalry into an independent kingship.",
    causes: ["Deccan sultanates and Mughals competed across difficult terrain", "Local warrior and landed networks could be mobilized outside imperial command"],
    mechanisms: ["Fort capture and mobile raids offset stronger conventional armies", "Coronation and administration converted a war band into sovereign rule"],
    consequences: ["A durable Maratha state emerged in the western Deccan", "Mughal campaigns faced resilient decentralized resistance"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "maratha-post-1707-expansion", eraId: "maratha-confederacy", year: 1707,
    title: "Mughal weakness opens space for Maratha expansion", direction: "consolidation", category: "economy",
    summary: "After prolonged resistance, Maratha leaders secured rights to collect revenue and projected mounted forces far beyond Maharashtra.",
    causes: ["Aurangzeb's death divided Mughal command", "Maratha networks had survived decades of war"],
    mechanisms: ["Chauth and sardeshmukhi claims financed expansion", "Peshwas coordinated mobile armies and negotiated with regional elites"],
    consequences: ["Maratha influence spread across central and northern India", "Authority became increasingly confederate rather than centrally royal"],
    confidence: "high", sourceIds: ["atlas-methodology", "met-south-asia-chronology"]
  },
  {
    id: "maratha-confederate-system", eraId: "maratha-confederacy", year: 1740,
    title: "A confederate network trades unity for reach", direction: "pressure", category: "administration",
    summary: "Pune coordinated powerful houses such as the Scindias, Holkars, Gaekwads, and Bhonsles, but their independent resources complicated common strategy.",
    causes: ["Expansion outran direct administration from a single centre", "Successful commanders acquired regional revenue bases"],
    mechanisms: ["Leading houses governed and campaigned semi-autonomously", "The peshwa relied on negotiation, kinship, and shared fiscal interests"],
    consequences: ["The confederacy could operate across enormous distances", "Internal rivalry made unified responses harder"],
    confidence: "medium", sourceIds: ["atlas-methodology"]
  },
  {
    id: "maratha-panipat", eraId: "maratha-confederacy", year: 1761,
    title: "Panipat breaks northern momentum, not Maratha power", direction: "decline", category: "military",
    summary: "A long, exposed supply line and a hostile coalition contributed to defeat by Ahmad Shah Durrani; Maratha power later recovered regionally.",
    causes: ["Northern expansion exceeded secure logistical support", "Potential allies were alienated or remained neutral"],
    mechanisms: ["The army became isolated and supply-starved near Panipat", "A decisive battle destroyed much of the field leadership"],
    consequences: ["Immediate northern expansion collapsed", "Confederate houses rebuilt power but with less central cohesion"],
    confidence: "high", sourceIds: ["atlas-methodology"]
  },
  {
    id: "maratha-company-rivalry", eraId: "maratha-confederacy", year: 1802,
    title: "Internal conflict invites Company intervention", direction: "decline", category: "alliance",
    summary: "The Treaty of Bassein made the peshwa dependent on Company troops and was rejected by other Maratha houses, widening civil conflict into imperial war.",
    causes: ["Confederate houses competed over Pune and regional supremacy", "The Company sought strategic clients and territorial security"],
    mechanisms: ["The peshwa accepted a subsidiary alliance for restoration", "Other houses fought the Company separately rather than as one coalition"],
    consequences: ["Maratha diplomatic autonomy sharply narrowed", "Company victories dismantled much of the confederacy's military balance"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },
  {
    id: "maratha-defeat-1818", eraId: "maratha-confederacy", year: 1818,
    title: "The final Anglo-Maratha war ends confederate sovereignty", direction: "transition", category: "military",
    summary: "Superior Company finance, coordination, and separate settlements defeated the peshwa and subordinated the surviving houses.",
    causes: ["Maratha leadership remained divided", "Company revenue and military systems supported sustained multi-front war"],
    mechanisms: ["Campaigns defeated the peshwa and isolated allies", "Annexation and subsidiary treaties reorganized successor territories"],
    consequences: ["The peshwa's office was abolished", "Company paramountcy became the dominant subcontinental system"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },

  // Company rule and British Crown
  {
    id: "company-plassey", eraId: "british-raj", year: 1757,
    title: "A trading company becomes a political kingmaker", direction: "rise", category: "alliance",
    summary: "At Plassey, conspiracy within the Nawab's court and Company military force installed a dependent ruler in Bengal.",
    causes: ["The Company and Nawab disputed fortification, trade privileges, and authority", "Bengali court factions sought to replace Siraj ud-Daulah"],
    mechanisms: ["Company agents formed a covert elite alliance", "A small battle was decided partly by non-participation and defection"],
    consequences: ["The Company gained decisive influence over Bengal's court", "Private trade power began converting into territorial power"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },
  {
    id: "company-diwani", eraId: "british-raj", year: 1765,
    title: "Bengal revenue finances a military-fiscal state", direction: "consolidation", category: "economy",
    summary: "The grant of diwani rights gave the Company access to Bengal's land revenue, allowing Indian income to fund armies and further conquest.",
    causes: ["Victory at Buxar defeated a coalition opposing Company influence", "The Mughal emperor needed a negotiated settlement"],
    mechanisms: ["The Company acquired revenue-collection authority", "Revenue, credit, and sepoy armies reinforced one another"],
    consequences: ["A commercial corporation became a territorial government", "Bengal resources underwrote expansion elsewhere"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },
  {
    id: "company-subsidiary-system", eraId: "british-raj", year: 1798,
    title: "Subsidiary alliances expand control without uniform annexation", direction: "consolidation", category: "alliance",
    summary: "Indian rulers retained courts and titles while accepting Company troops, costs, and restrictions on external policy.",
    causes: ["The Company sought security against Indian rivals and French influence", "Some rulers sought Company help in succession or regional wars"],
    mechanisms: ["Treaties stationed forces and residents inside allied states", "Debt and diplomatic limits reduced sovereign choice"],
    consequences: ["Company paramountcy spread beyond directly ruled districts", "Allied states survived inside an unequal imperial system"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },
  {
    id: "company-paramountcy", eraId: "british-raj", year: 1818,
    title: "Victory over the Marathas makes Company power paramount", direction: "rise", category: "military",
    summary: "After the Anglo-Maratha wars, no remaining Indian power could match the Company's combined fiscal and military resources across the subcontinent.",
    causes: ["Bengal revenue and credit sustained large armies", "Major opponents fought with divided commands and interests"],
    mechanisms: ["Coordinated campaigns were followed by annexations and treaties", "Residents and indirect rule managed princely allies"],
    consequences: ["Most of the subcontinent fell under direct or indirect Company supremacy", "Expansion increasingly became an issue for British parliamentary oversight"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },
  {
    id: "company-1857", eraId: "british-raj", year: 1857,
    title: "Military mutiny becomes a broad but uneven uprising", direction: "pressure", category: "military",
    summary: "Sepoy grievances ignited revolt, while annexation, dispossession, and political fears drew in rulers, soldiers, peasants, and townspeople in some regions.",
    causes: ["Service grievances and cartridge rumours triggered immediate revolt", "Annexation, land policy, and social-religious anxieties widened opposition"],
    mechanisms: ["Mutinies spread through garrisons and linked with local rebellions", "Rebels invoked varied regional aims and Mughal legitimacy"],
    consequences: ["Company forces and allies suppressed the uprising with great violence", "British policymakers abolished Company government"],
    confidence: "high", sourceIds: ["atlas-methodology", "uk-parliament-company-raj"]
  },
  {
    id: "crown-transfer", eraId: "british-raj", year: 1858,
    title: "The Crown replaces Company government", direction: "transition", category: "administration",
    summary: "The British state assumed direct responsibility, promised princely states greater security, and reorganized the army and administration.",
    causes: ["The uprising exposed the risks of corporate sovereignty", "Parliament demanded clearer political accountability"],
    mechanisms: ["Legislation transferred Company territories to the Crown", "Army recruitment and the relationship with princes were recalibrated"],
    consequences: ["The British Raj formally began", "Indirect rule and racialized imperial hierarchy became more explicit"],
    confidence: "high", sourceIds: ["uk-parliament-company-raj", "atlas-methodology"]
  },
  {
    id: "national-mass-politics", eraId: "british-raj", year: 1919,
    title: "War, reform, and repression turn nationalism into mass politics", direction: "pressure", category: "administration",
    summary: "Wartime extraction, limited constitutional reform, repressive legislation, and the Amritsar massacre broadened distrust of colonial rule.",
    causes: ["Indian wartime contribution raised expectations of self-government", "Postwar economic hardship and coercive laws deepened anger"],
    mechanisms: ["Political organizations mobilized beyond elite petition", "Mass protest, non-cooperation, and state repression reshaped public life"],
    consequences: ["Congress became a wider popular movement", "Colonial legitimacy weakened even as constitutional concessions expanded"],
    confidence: "high", sourceIds: ["atlas-methodology"]
  },
  {
    id: "raj-war-strain", eraId: "british-raj", year: 1939,
    title: "World war makes imperial rule harder to sustain", direction: "decline", category: "external",
    summary: "Britain committed India to war without Indian political consent; wartime mobilization, famine, protest, and military change transformed the balance of power.",
    causes: ["Global war strained British finance and military capacity", "Indian parties disagreed over cooperation, sovereignty, and minority safeguards"],
    mechanisms: ["Mass mobilization and repression accompanied rapid military expansion", "Negotiations repeatedly failed while postwar British capacity diminished"],
    consequences: ["Immediate independence became difficult to avoid", "Communal and constitutional conflict sharpened around the form of transfer"],
    confidence: "high", sourceIds: ["atlas-methodology"]
  },
  {
    id: "independence-partition", eraId: "british-raj", year: 1947,
    title: "Decolonization arrives with partition", direction: "transition", category: "succession",
    summary: "British withdrawal, Congress-League deadlock, and escalating communal violence produced two dominions rather than one successor state.",
    causes: ["British power and willingness to rule had sharply declined", "Competing national claims could not agree on a federal settlement"],
    mechanisms: ["A compressed transfer timetable accompanied boundary partition", "Administrations, armies, assets, and provinces were divided"],
    consequences: ["India and Pakistan became independent", "Mass displacement and violence accompanied the new borders"],
    confidence: "high", sourceIds: ["atlas-methodology"]
  }
];

// Every causal claim receives a broad scholarly anchor in addition to any
// feature-specific evidence above. These surveys are starting points, not a
// substitute for page-level citations as the research catalogue deepens.
const CAUSAL_ERA_SOURCES = {
  "indus-valley": ["singh-ancient-india"],
  "vedic-period": ["singh-ancient-india", "thapar-early-india"],
  "mahajanapadas": ["singh-ancient-india", "thapar-early-india"],
  "maurya-empire": ["singh-ancient-india", "thapar-early-india"],
  "classical-age": ["singh-ancient-india", "thapar-early-india"],
  "early-medieval": ["singh-ancient-india", "thapar-early-india"],
  "sultanate-vijayanagara": ["eaton-persianate-age"],
  "mughal-empire": ["richards-mughal-empire", "eaton-persianate-age"],
  "maratha-confederacy": ["gordon-marathas"],
  "british-raj": ["bayly-british-empire", "bandyopadhyay-plassey-partition"]
};

window.HISTORICAL_CAUSAL_EVENTS.forEach((event) => {
  event.claimId = `claim-${event.id}`;
  event.evidenceType = "historical synthesis";
  event.sourceIds = [...new Set([...(event.sourceIds || []), ...(CAUSAL_ERA_SOURCES[event.eraId] || [])])];
});
