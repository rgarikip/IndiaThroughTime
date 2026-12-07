/**
 * Source registry for the historical atlas.
 *
 * Feature records refer to these entries through `sourceIds`. A source does
 * not make a reconstruction certain; confidence and editorial notes remain
 * separate so competing interpretations can be represented honestly.
 */
window.HISTORICAL_SOURCES = [
  {
    id: "atlas-methodology",
    title: "Historical Atlas Editorial Methodology",
    author: "Project documentation",
    type: "methodology",
    scope: "All hand-authored boundaries and reconstructed routes",
    note: "Existing polygons are interpretive teaching aids, not cadastral or survey-grade borders."
  },
  {
    id: "india-culture-indus-script-2025",
    title: "Harappan Script — Rajya Sabha Unstarred Question 1623",
    author: "Government of India, Ministry of Culture",
    year: 2025,
    type: "official record",
    url: "https://sansad.in/getFile/annex/267/AU1623_1fxNbP.pdf?source=pqars",
    scope: "Status of the undeciphered Indus script"
  },
  {
    id: "singh-ghaggar-2017",
    title: "Counter-intuitive influence of Himalayan river morphodynamics on Indus Civilisation urban settlements",
    author: "Ajit Singh et al., Nature Communications",
    year: 2017,
    type: "peer-reviewed research",
    url: "https://www.nature.com/articles/s41467-017-01643-9",
    scope: "Ghaggar-Hakra paleochannel and Harappan settlement geography"
  },
  {
    id: "ignca-lothal-review",
    title: "Lothal: A Harappan Port Town Revisited",
    author: "Archaeological literature hosted by IGNCA",
    type: "archaeological review",
    url: "https://ignca.gov.in/Asi_data/87930.pdf#page=13",
    scope: "Lothal basin and the debated dock interpretation"
  },
  {
    id: "unesco-silk-road-india",
    title: "Silk Road Sites in India",
    author: "UNESCO World Heritage Centre",
    type: "heritage record",
    url: "https://whc.unesco.org/en/tentativelists/5492/",
    scope: "Uttarapatha cities and Indian Silk Road connections"
  },
  {
    id: "unesco-monsoon-sailing",
    title: "Sailing East to West",
    author: "UNESCO Silk Roads Programme",
    type: "historical synthesis",
    url: "https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/sailing%20east%20to%20west.pdf#page=3",
    scope: "Seasonal monsoon winds and Indian Ocean sailing windows"
  },
  {
    id: "uk-parliament-company-raj",
    title: "East India Company and Raj, 1785–1858",
    author: "UK Parliament",
    type: "institutional history",
    url: "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/east-india-company-and-raj-1785-1858/",
    scope: "Distinction between Company government and Crown rule from 1858"
  },
  {
    id: "met-south-asia-chronology",
    title: "Heilbrunn Timeline of Art History — South Asia chronologies",
    author: "The Metropolitan Museum of Art",
    type: "museum historical synthesis",
    url: "https://www.metmuseum.org/toah/ht/09/ssa.html",
    scope: "Regional states, Delhi Sultanate, Vijayanagara, Chola, and Mughal chronology, with linked period surveys",
    note: "Used as a broad chronological cross-check; causal interpretations are separately marked as editorial synthesis."
  },
  {
    id: "whg",
    title: "World Historical Gazetteer",
    author: "University of Pittsburgh and contributors",
    type: "historical gazetteer",
    url: "https://whgazetteer.org/",
    scope: "Historical place names, temporal attestations and linked authorities"
  },
  {
    id: "hydrosheds",
    title: "HydroSHEDS / HydroRIVERS",
    author: "WWF and HydroSHEDS contributors",
    type: "geospatial dataset",
    url: "https://www.hydrosheds.org/products/hydrorivers",
    scope: "Modern reference river networks; not itself a paleohydrology source"
  },
  {
    id: "natural-earth",
    title: "Natural Earth",
    author: "Natural Earth contributors",
    type: "geospatial dataset",
    url: "https://www.naturalearthdata.com/",
    scope: "Modern physical reference geography and disputed-boundary metadata"
  },
  {
    id: "copernicus-dem",
    title: "Copernicus DEM GLO-30",
    author: "European Union Copernicus Programme",
    type: "digital surface model",
    url: "https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM",
    scope: "Future high-resolution 3D terrain upgrade"
  },
  {
    id: "singh-ancient-india",
    title: "A History of Ancient and Early Medieval India",
    author: "Upinder Singh",
    year: 2008,
    type: "scholarly survey",
    scope: "Archaeology, texts, states, society, and political change from the Stone Age to the twelfth century",
    note: "Use the relevant chapter bibliography and primary-source boxes when expanding individual claims."
  },
  {
    id: "thapar-early-india",
    title: "Early India: From the Origins to AD 1300",
    author: "Romila Thapar",
    year: 2002,
    type: "scholarly synthesis",
    scope: "Ancient and early medieval social, economic, and political transformations"
  },
  {
    id: "eaton-persianate-age",
    title: "India in the Persianate Age, 1000–1765",
    author: "Richard M. Eaton",
    year: 2019,
    type: "scholarly synthesis",
    scope: "Political culture, state formation, society, and exchange from the eleventh through eighteenth centuries"
  },
  {
    id: "richards-mughal-empire",
    title: "The Mughal Empire",
    author: "John F. Richards",
    year: 1993,
    type: "scholarly monograph",
    scope: "Mughal institutions, expansion, political economy, and eighteenth-century transformation"
  },
  {
    id: "gordon-marathas",
    title: "The Marathas 1600–1818",
    author: "Stewart Gordon",
    year: 1993,
    type: "scholarly monograph",
    scope: "Maratha state formation, confederate expansion, and conflict with the Company"
  },
  {
    id: "bayly-british-empire",
    title: "Indian Society and the Making of the British Empire",
    author: "C. A. Bayly",
    year: 1988,
    type: "scholarly monograph",
    scope: "Indian social and political networks in the construction of Company power"
  },
  {
    id: "bandyopadhyay-plassey-partition",
    title: "From Plassey to Partition and After",
    author: "Sekhar Bandyopadhyay",
    year: 2015,
    type: "scholarly synthesis",
    scope: "Colonial rule, nationalism, independence, and partition"
  },
  {
    id: "openstax-vedic-maurya",
    title: "World History, Volume 1 — Vedic India to the Fall of the Maurya Empire",
    author: "OpenStax",
    year: 2022,
    type: "open educational survey",
    url: "https://openstax.org/books/world-history-volume-1/pages/5-4-vedic-india-to-the-fall-of-the-maurya-empire",
    scope: "Accessible introductory context for ancient India",
    note: "Useful for orientation; contested formulations should be checked against specialist scholarship."
  },
  {
    id: "ashoka-edicts-fordham",
    title: "Ashoka: The Rock Edicts",
    author: "Internet History Sourcebooks Project, Fordham University",
    type: "translated primary source",
    url: "https://sourcebooks.fordham.edu/india/ashoka-edicts.asp",
    scope: "English translations of selected Ashokan edicts",
    note: "Older translation; compare wording with a modern epigraphic edition for close scholarly use."
  },
  {
    id: "bernier-mughal-account",
    title: "François Bernier: An Account of India and the Great Moghul, 1655 CE",
    author: "Internet History Sourcebooks Project, Fordham University",
    type: "translated primary source",
    url: "https://sourcebooks.fordham.edu/india/1655bernier.asp",
    scope: "A European traveller's description of the Mughal court and empire",
    note: "An interested outsider's account, not a neutral statistical description."
  },
  {
    id: "rigveda-purusha",
    title: "Rig Veda 10.90 — Purusha Sukta",
    author: "Rig Veda; English translation by Ralph T. H. Griffith",
    type: "translated primary source",
    url: "https://sacred-texts.com/hin/rigveda/rv10090.htm",
    scope: "A Vedic hymn later used in discussions of cosmic and social order",
    note: "A late nineteenth-century translation of a layered ritual text; it is not a census or simple description of everyday society."
  },
  {
    id: "queen-proclamation-1858",
    title: "Proclamation by the Queen in Council to the Princes, Chiefs and People of India",
    author: "British Crown",
    year: 1858,
    type: "official primary source",
    scope: "Public justification and declared policy at the transfer from Company to Crown rule",
    note: "A statement of intent and legitimacy; declared policy must be compared with later practice."
  }
];
