/**
 * Historical Atlas of India (3300 BCE – 1947 CE)
 * Comprehensive Geographic & Historical Dataset
 * Coordinates formatted as [Latitude, Longitude] for Leaflet.js
 */

window.HISTORICAL_ERAS = [
  {
    "id": "indus-valley",
    "name": "Indus Valley Civilization",
    "period": "Bronze Age Urbanization",
    "startYear": -3300,
    "endYear": -1300,
    "displayYear": "c. 2600 BCE (Mature Phase)",
    "type": "cultural_zone",
    "confidence": "medium",
    "sourceIds": ["india-culture-indus-script-2025", "singh-ghaggar-2017", "ignca-lothal-review"],
    "reconstructionNote": "Archaeological cultural zone. Political unity, capital status and spoken language remain unknown.",
    "capital": {
      "name": "Harappa (reference centre)",
      "role": "Major urban centre; no imperial capital is known",
      "coords": [
        30.63,
        72.87
      ]
    },
    "summary": "A large archaeological cultural sphere spanning the Indus system and neighbouring regions. Its cities shared planning traditions, brick proportions, weights and long-distance exchange, but the form of political authority and relationship between major centres remain uncertain.",
    "keyEvents": [
      "c. 2600 BCE: Mature Harappan phase marked by planned twin citadels, standardized kiln-baked brick ratios (4:2:1), and Great Baths.",
      "c. 2400 BCE: Construction of Lothal's large brick basin, commonly interpreted as a dock but also debated as a reservoir or irrigation structure.",
      "c. 1900 BCE: Gradual and regionally varied de-urbanization associated with changing settlement, exchange and hydroclimatic conditions."
    ],
    "legacy": "Major achievements include hydraulic engineering, bronze metallurgy, wheel-turned pottery, standardized measures, extensive drainage and an inscription system that remains undeciphered; its underlying language is unknown.",
    "territories": [
      {
        "name": "Indus Cultural Sphere",
        "style": "cultural",
        "boundaryType": "archaeological cultural extent",
        "confidence": "medium",
        "sourceIds": ["atlas-methodology"],
        "reconstructionNote": "Generalized envelope of major settlement regions, not a political frontier.",
        "color": "#d97706",
        "polygon": [
          [
            35,
            71.5
          ],
          [
            34.2,
            74
          ],
          [
            31.5,
            76.5
          ],
          [
            29.8,
            77.2
          ],
          [
            28.5,
            76
          ],
          [
            26,
            73
          ],
          [
            23.5,
            72.8
          ],
          [
            21.5,
            72.2
          ],
          [
            21.2,
            69.5
          ],
          [
            23,
            68.5
          ],
          [
            25,
            62
          ],
          [
            26.5,
            61.5
          ],
          [
            28,
            64
          ],
          [
            31,
            66.5
          ],
          [
            33.5,
            69
          ],
          [
            35,
            71.5
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Harappa",
        "coords": [
          30.63,
          72.87
        ],
        "desc": "Major northern metropolis with granaries, working floors, and worker quarters on the Ravi River."
      },
      {
        "name": "Mohenjo-daro",
        "coords": [
          27.33,
          68.14
        ],
        "desc": "Largest southern urban center featuring the Great Bath, College of Priests, and bronze 'Dancing Girl'."
      },
      {
        "name": "Dholavira",
        "coords": [
          23.89,
          70.22
        ],
        "desc": "Island city in the Rann of Kutch featuring monumental stone masonry, 16 massive water reservoirs, and a 10-character signboard."
      },
      {
        "name": "Lothal",
        "coords": [
          22.52,
          72.25
        ],
        "desc": "Harappan settlement with a bead industry, Persian Gulf connections and a large brick basin whose interpretation as a tidal dock remains debated.",
        "confidence": "medium",
        "sourceIds": ["ignca-lothal-review"]
      },
      {
        "name": "Rakhigarhi",
        "coords": [
          29.28,
          76.11
        ],
        "desc": "Largest IVC site spanning 350 hectares in Haryana's Ghaggar-Hakra basin."
      },
      {
        "name": "Kalibangan",
        "coords": [
          29.47,
          74.13
        ],
        "desc": "Northern Rajasthan site with earliest ploughed agricultural field and ritual fire altars."
      }
    ],
    "rulers": [
      {
        "name": "Early Harappan Phase",
        "years": "3300–2600 BCE",
        "note": "Regional farming villages and fortification"
      },
      {
        "name": "Mature Harappan Zenith",
        "years": "2600–1900 BCE",
        "note": "Peak urban planning, uniform metrology, and maritime trade"
      },
      {
        "name": "Late Harappan De-urbanization",
        "years": "1900–1300 BCE",
        "note": "Ruralization and eastward demographic migration into Gangetic plain"
      }
    ],
    "collapseAndSuccession": {
      "year": -1900,
      "cataclysmName": "Desiccation of the Sarasvati & Urban Abandonment (c. 1900 BCE)",
      "coords": [
        29.47,
        74.13
      ],
      "fatalBlowDesc": "Urban decline unfolded unevenly over centuries. Changing river behaviour, weakening monsoons, altered exchange systems and regional settlement shifts are all discussed; no single-cause collapse model is secure.",
      "successorRebirth": "Populations reorganized into smaller and regionally varied settlements, with cultural continuities and migrations that cannot be reduced to one direct successor population.",
      "successorEraId": "vedic-period",
      "successorEraName": "Vedic Period & Janapadas (1500–600 BCE)",
      "fracturedTerritories": [
        {
          "name": "Cemetery H & Late Harappan Pockets",
          "style": "cultural",
          "color": "#b45309",
          "polygon": [
            [
              31.5,
              71
            ],
            [
              30.5,
              74
            ],
            [
              29,
              75.5
            ],
            [
              28,
              72
            ],
            [
              31.5,
              71
            ]
          ]
        },
        {
          "name": "Emerging Gangetic Agrarian Settlements",
          "style": "cultural",
          "color": "#f59e0b",
          "polygon": [
            [
              29.8,
              77
            ],
            [
              28.5,
              80
            ],
            [
              26.5,
              81.5
            ],
            [
              27,
              78
            ],
            [
              29.8,
              77
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "vedic-period",
    "name": "Vedic Period",
    "period": "Iron Age & Epic Era",
    "startYear": -1500,
    "endYear": -600,
    "displayYear": "c. 1000 BCE",
    "type": "cultural_zone",
    "capital": {
      "name": "Asandivat / Hastinapura",
      "coords": [
        29.17,
        78.02
      ]
    },
    "summary": "Transformation from pastoral semi-nomadic tribes in the northwestern 'Sapta Sindhu' (Seven Rivers) into settled agrarian kingdoms (Janapadas) across the Gangetic Doab. Witnessed the composition of the Rigveda, Samaveda, Yajurveda, and Atharvaveda.",
    "keyEvents": [
      "c. 1400 BCE: Battle of the Ten Kings (Dasarajna) on the Parushni (Ravi) River; King Sudas establishes Bharata hegemony.",
      "c. 1000 BCE: Painted Grey Ware (PGW) culture marks the adoption of iron tools for clearing Gangetic subtropical forests.",
      "c. 800 BCE: Emergence of the Kuru-Panchala confederacy centered at Hastinapura, Kaushambi, and Kampilya."
    ],
    "legacy": "Birth of Sanskrit literature, Vedic philosophy, the Upanishads, early astronomy, and foundational social structures.",
    "territories": [
      {
        "name": "Early Vedic (Sapta Sindhu)",
        "style": "cultural",
        "color": "#f59e0b",
        "polygon": [
          [
            35,
            71
          ],
          [
            34.5,
            75
          ],
          [
            31,
            77
          ],
          [
            28.5,
            74.5
          ],
          [
            28,
            71
          ],
          [
            30.5,
            68.5
          ],
          [
            33.5,
            69.5
          ],
          [
            35,
            71
          ]
        ]
      },
      {
        "name": "Later Vedic Realm (Aryavarta / Kuru-Panchala)",
        "style": "cultural",
        "color": "#eab308",
        "polygon": [
          [
            31.5,
            75.5
          ],
          [
            30,
            81
          ],
          [
            27,
            84.5
          ],
          [
            24.5,
            83
          ],
          [
            24,
            78.5
          ],
          [
            26,
            75.5
          ],
          [
            29,
            74.5
          ],
          [
            31.5,
            75.5
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Hastinapura",
        "coords": [
          29.17,
          78.02
        ],
        "desc": "Legendary capital of the Kuru clan; excavated PGW layers corroborate early iron-age urban transition."
      },
      {
        "name": "Kampilya",
        "coords": [
          27.61,
          79.28
        ],
        "desc": "Capital of the Panchala kingdom and center of Vedic philosophical syncretism."
      },
      {
        "name": "Taxila (Takshashila)",
        "coords": [
          33.74,
          72.82
        ],
        "desc": "Ancient northwestern academic center bridging Indic and Persian spheres."
      }
    ],
    "rulers": [
      {
        "name": "Rigvedic Chieftains (Sudas)",
        "years": "1500–1000 BCE",
        "note": "Pastoral tribes along the Sarasvati and Punjab river valleys"
      },
      {
        "name": "Kuru-Panchala Kingdom",
        "years": "1000–800 BCE",
        "note": "Codification of Vedic rituals and emergence of political statehood"
      },
      {
        "name": "Late Vedic Janapadas",
        "years": "800–600 BCE",
        "note": "Second urbanization and philosophical rise of the early Upanishads"
      }
    ],
    "collapseAndSuccession": {
      "year": -600,
      "cataclysmName": "Fracture of Tribal Janapadas into 16 Warring Mahajanapadas (c. 600 BCE)",
      "coords": [
        28.66,
        77.23
      ],
      "fatalBlowDesc": "The pastoral Kuru-Panchala tribal confederacies fractured under deforestation, population pressure, and warfare, dissolving into 16 fiercely competitive urban monarchies and republics across Aryavarta.",
      "successorRebirth": "Spurred the Second Urbanization, the rise of professional standing armies, and intellectual revolutions led by Gautama Buddha and Mahavira.",
      "successorEraId": "mahajanapadas",
      "successorEraName": "16 Mahajanapadas & Pre-Mauryan Magadha (600–322 BCE)",
      "fracturedTerritories": [
        {
          "name": "Kuru-Panchala Remnants",
          "style": "vassal",
          "color": "#eab308",
          "polygon": [
            [
              29.5,
              77
            ],
            [
              28.5,
              79.5
            ],
            [
              27,
              79
            ],
            [
              28,
              76.8
            ],
            [
              29.5,
              77
            ]
          ]
        },
        {
          "name": "Kosala Kingdom (Shravasti)",
          "style": "vassal",
          "color": "#f97316",
          "polygon": [
            [
              28,
              81
            ],
            [
              27.5,
              83.5
            ],
            [
              26,
              83
            ],
            [
              26.5,
              81
            ],
            [
              28,
              81
            ]
          ]
        },
        {
          "name": "Rising Magadha Kingdom (Rajagriha)",
          "style": "imperial",
          "color": "#a855f7",
          "polygon": [
            [
              25.8,
              84.5
            ],
            [
              25.5,
              86.5
            ],
            [
              24.5,
              86
            ],
            [
              24.8,
              84.2
            ],
            [
              25.8,
              84.5
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "mahajanapadas",
    "name": "16 Mahajanapadas & Pre-Mauryan Magadha",
    "period": "Second Urbanization & Rise of Magadha",
    "startYear": -600,
    "endYear": -322,
    "displayYear": "c. 400 BCE",
    "type": "empire",
    "capital": {
      "name": "Rajagriha / Pataliputra",
      "coords": [
        25.61,
        85.14
      ]
    },
    "summary": "Era of the 'Great Kingdoms' (Mahajanapadas) and aristocratic republics (Gana-Sanghas). Rise of Buddhism (Gautama Buddha) and Jainism (Mahavira). Magadha emerged supreme through iron-mine dominance, war elephants, and strategic riverine capitals.",
    "keyEvents": [
      "c. 530 BCE: Bimbisara of the Haryanka dynasty fortifies Rajagriha and annexes Anga (Champa port).",
      "c. 490 BCE: Ajatashatru invades the Vajji Republic; invents the Rathamusala (scythed chariot) and Mahashilakantaka (catapult).",
      "326 BCE: Alexander the Great invades northwestern Punjab, fights King Porus at Hydaspes, but troops mutiny at Beas River against Nanda military power."
    ],
    "legacy": "Birth of ethical non-violence (Ahimsa), republican governance models in Vajji/Licchavi, and the founding of Pataliputra.",
    "territories": [
      {
        "name": "Nanda Empire of Magadha",
        "style": "imperial",
        "color": "#ef4444",
        "polygon": [
          [
            28.5,
            78
          ],
          [
            27,
            84
          ],
          [
            26,
            88
          ],
          [
            22,
            88.5
          ],
          [
            20,
            85.5
          ],
          [
            21,
            81
          ],
          [
            23.5,
            77
          ],
          [
            26.5,
            76.5
          ],
          [
            28.5,
            78
          ]
        ]
      },
      {
        "name": "Kosala Kingdom",
        "style": "vassal",
        "color": "#f97316",
        "polygon": [
          [
            28,
            80.5
          ],
          [
            27.5,
            83.5
          ],
          [
            25.5,
            83
          ],
          [
            26,
            81
          ],
          [
            28,
            80.5
          ]
        ]
      },
      {
        "name": "Avanti Kingdom (Ujjain)",
        "style": "vassal",
        "color": "#84cc16",
        "polygon": [
          [
            24.5,
            74.5
          ],
          [
            24,
            77.5
          ],
          [
            21.5,
            77
          ],
          [
            22,
            74
          ],
          [
            24.5,
            74.5
          ]
        ]
      },
      {
        "name": "Gandhara (Northwest)",
        "style": "vassal",
        "color": "#06b6d4",
        "polygon": [
          [
            34.5,
            71
          ],
          [
            34,
            73.5
          ],
          [
            32,
            72
          ],
          [
            32.5,
            70
          ],
          [
            34.5,
            71
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Pataliputra",
        "coords": [
          25.61,
          85.14
        ],
        "desc": "Strategic river-fortress capital founded by Udayin at the confluence of the Ganges and Son."
      },
      {
        "name": "Rajagriha (Rajgir)",
        "coords": [
          25.02,
          85.42
        ],
        "desc": "Impregnable natural hill-encircled capital of early Magadha; host of the First Buddhist Council."
      },
      {
        "name": "Ujjayini (Ujjain)",
        "coords": [
          23.18,
          75.77
        ],
        "desc": "Capital of Avanti; premier trading hub on the Dakshinapatha and prime meridian of ancient Indian astronomy."
      },
      {
        "name": "Vaishali",
        "coords": [
          25.99,
          85.12
        ],
        "desc": "World's earliest recorded democratic republic, capital of the Licchavi and Vajji confederacy."
      },
      {
        "name": "Kasi (Varanasi)",
        "coords": [
          25.31,
          83
        ],
        "desc": "Venerated holy city and center of silk textile production and Vedic learning."
      }
    ],
    "rulers": [
      {
        "name": "Bimbisara (Haryanka)",
        "years": "544–492 BCE",
        "note": "Diplomatic marriages, administrative consolidation, contemporary of Buddha"
      },
      {
        "name": "Ajatashatru",
        "years": "492–460 BCE",
        "note": "Conquest of Kosala & Vaishali; constructed initial fort at Pataliputra"
      },
      {
        "name": "Shishunaga & Kalashoka",
        "years": "413–345 BCE",
        "note": "Defeated rival Avanti; associated with the Second Buddhist Council"
      },
      {
        "name": "Mahapadma Nanda",
        "years": "345–329 BCE",
        "note": "Created first pan-North Indian empire with vast standing army"
      }
    ],
    "collapseAndSuccession": {
      "year": -322,
      "cataclysmName": "Chanakya's Revolution & The Overthrow of the Nanda Dynasty (322 BCE)",
      "coords": [
        25.61,
        85.14
      ],
      "fatalBlowDesc": "Despised for tyrannical taxation and arrogance, Emperor Dhanananda was overthrown in a bloody coup orchestrated by master strategist Chanakya (Kautilya) and young warrior Chandragupta.",
      "successorRebirth": "United all fragmented Gangetic kingdoms and northwest Greek satrapies into India's first continental superpower: the Maurya Empire.",
      "successorEraId": "maurya-empire",
      "successorEraName": "Maurya Empire (322–185 BCE)",
      "fracturedTerritories": [
        {
          "name": "Liberated Punjab & Gandhara",
          "style": "imperial",
          "color": "#3b82f6",
          "polygon": [
            [
              34,
              71
            ],
            [
              33,
              75
            ],
            [
              30.5,
              74
            ],
            [
              31.5,
              70.5
            ],
            [
              34,
              71
            ]
          ]
        },
        {
          "name": "Consolidated Mauryan Magadha Heartland",
          "style": "imperial",
          "color": "#2563eb",
          "polygon": [
            [
              27,
              80
            ],
            [
              26.5,
              88
            ],
            [
              23,
              87
            ],
            [
              24,
              80
            ],
            [
              27,
              80
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "maurya-empire",
    "name": "Maurya Empire",
    "period": "First Pan-Indian Empire",
    "startYear": -322,
    "endYear": -185,
    "displayYear": "c. 250 BCE (Ashoka's Peak)",
    "type": "empire",
    "capital": {
      "name": "Pataliputra",
      "coords": [
        25.61,
        85.14
      ]
    },
    "summary": "Founded by Chandragupta Maurya and guided by Chanakya (Kautilya), the Maurya Empire unified nearly the entire subcontinent from the Hindu Kush in Afghanistan down to northern Karnataka, coexisting with the Sangam Tamil dynasties in the deep south.",
    "keyEvents": [
      "305 BCE: Chandragupta defeats Seleucus I Nicator; secures Arachosia, Gedrosia, and Gandhara in exchange for 500 war elephants.",
      "261 BCE: Ashoka conquers Kalinga in a catastrophic war (100,000+ casualties); renounces conquest by war (Digvijaya) for conquest by righteousness (Dharmavijaya).",
      "250 BCE: Third Buddhist Council held at Pataliputra; Buddhist diplomatic missions dispatched to Sri Lanka, Greece, and Southeast Asia."
    ],
    "legacy": "Ashoka's Lion Capital (India's national emblem), rock and pillar edicts in Brahmi/Kharosthi, Kautilya's Arthashastra, and early rock-cut architecture at Barabar caves.",
    "territories": [
      {
        "name": "Maurya Imperial Realm (Ashoka's Zenith)",
        "style": "imperial",
        "color": "#3b82f6",
        "polygon": [
          [
            36.5,
            68
          ],
          [
            36,
            74
          ],
          [
            32,
            77
          ],
          [
            28.5,
            84
          ],
          [
            27,
            89
          ],
          [
            24,
            92
          ],
          [
            21.5,
            88
          ],
          [
            19,
            85
          ],
          [
            14.5,
            80
          ],
          [
            12,
            78
          ],
          [
            13,
            75
          ],
          [
            16,
            73.5
          ],
          [
            21,
            72.5
          ],
          [
            24.5,
            68
          ],
          [
            25.5,
            62
          ],
          [
            30,
            62
          ],
          [
            34,
            64
          ],
          [
            36.5,
            68
          ]
        ]
      },
      {
        "name": "Tamilakam (Chera, Chola, Pandya)",
        "style": "independent",
        "color": "#10b981",
        "polygon": [
          [
            13,
            75
          ],
          [
            13.5,
            80
          ],
          [
            9.5,
            79.5
          ],
          [
            8,
            77.5
          ],
          [
            9.5,
            76
          ],
          [
            12,
            75
          ],
          [
            13,
            75
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Pataliputra",
        "coords": [
          25.61,
          85.14
        ],
        "desc": "Megasthenes described it as surrounded by a wooden palisade with 570 towers and 64 gates."
      },
      {
        "name": "Sanchi",
        "coords": [
          23.48,
          77.74
        ],
        "desc": "Commissioned by Ashoka; location of the Great Stupa and monolithic sandstone pillar."
      },
      {
        "name": "Tosali (Dhauli / Kalinga)",
        "coords": [
          20.19,
          85.84
        ],
        "desc": "Site of the bloody Kalinga War; Ashoka's Major Rock Edicts carved into natural rock face."
      },
      {
        "name": "Girnar (Junagadh)",
        "coords": [
          21.52,
          70.47
        ],
        "desc": "Rock inscriptions of Ashoka, Rudradaman, and Skandagupta near ancient Sudarshana lake dam."
      },
      {
        "name": "Taxila",
        "coords": [
          33.74,
          72.82
        ],
        "desc": "Northwestern viceregal headquarters where Ashoka served as governor during his youth."
      }
    ],
    "rulers": [
      {
        "name": "Chandragupta Maurya",
        "years": "322–297 BCE",
        "note": "Overthrew the Nandas with Chanakya; liberated Punjab from Seleucid Greeks; unified from Kabul to Pataliputra",
        "capital": {
          "name": "Pataliputra",
          "coords": [
            25.61,
            85.14
          ]
        },
        "territories": [
          {
            "name": "Mauryan Realm under Chandragupta",
            "style": "imperial",
            "color": "#3b82f6",
            "polygon": [
              [
                35,
                68
              ],
              [
                34.5,
                74
              ],
              [
                31.5,
                77
              ],
              [
                28,
                84
              ],
              [
                26,
                89
              ],
              [
                23,
                90
              ],
              [
                21.5,
                87
              ],
              [
                21,
                82
              ],
              [
                22,
                75
              ],
              [
                23,
                71
              ],
              [
                25,
                64
              ],
              [
                30,
                62
              ],
              [
                34,
                64
              ],
              [
                35,
                68
              ]
            ]
          }
        ]
      },
      {
        "name": "Bindusara (Amitraghata)",
        "years": "297–273 BCE",
        "note": "Slayer of foes; extended Mauryan suzerainty south across the Deccan down to Karnataka, leaving Kalinga unconquered",
        "capital": {
          "name": "Pataliputra",
          "coords": [
            25.61,
            85.14
          ]
        },
        "territories": [
          {
            "name": "Mauryan Realm under Bindusara (Excluding Kalinga)",
            "style": "imperial",
            "color": "#3b82f6",
            "polygon": [
              [
                36,
                68
              ],
              [
                35.5,
                74
              ],
              [
                32,
                77
              ],
              [
                28.5,
                84
              ],
              [
                26.5,
                89
              ],
              [
                23.5,
                91
              ],
              [
                21.5,
                87.5
              ],
              [
                18,
                82
              ],
              [
                14,
                78.5
              ],
              [
                13,
                75
              ],
              [
                16,
                73.5
              ],
              [
                21,
                72.5
              ],
              [
                24.5,
                68
              ],
              [
                28,
                62
              ],
              [
                34,
                64
              ],
              [
                36,
                68
              ]
            ]
          }
        ]
      },
      {
        "name": "Ashoka the Great",
        "years": "268–232 BCE",
        "note": "Conquered Kalinga in 261 BCE, reaching peak pan-Indian extent; carved rock edicts from Kandahar to Karnataka",
        "capital": {
          "name": "Pataliputra",
          "coords": [
            25.61,
            85.14
          ]
        },
        "territories": [
          {
            "name": "Ashoka's Maurya Empire at Peak (Including Kalinga)",
            "style": "imperial",
            "color": "#3b82f6",
            "polygon": [
              [
                36.5,
                68
              ],
              [
                36,
                74
              ],
              [
                32,
                77
              ],
              [
                28.5,
                84
              ],
              [
                27,
                89
              ],
              [
                24,
                92
              ],
              [
                21.5,
                88
              ],
              [
                19,
                85
              ],
              [
                14.5,
                80
              ],
              [
                12,
                78
              ],
              [
                13,
                75
              ],
              [
                16,
                73.5
              ],
              [
                21,
                72.5
              ],
              [
                24.5,
                68
              ],
              [
                25.5,
                62
              ],
              [
                30,
                62
              ],
              [
                34,
                64
              ],
              [
                36.5,
                68
              ]
            ]
          },
          {
            "name": "Tamilakam (Chera, Chola, Pandya Allies)",
            "style": "independent",
            "color": "#10b981",
            "polygon": [
              [
                13,
                75
              ],
              [
                13.5,
                80
              ],
              [
                9.5,
                79.5
              ],
              [
                8,
                77.5
              ],
              [
                9.5,
                76
              ],
              [
                12,
                75
              ],
              [
                13,
                75
              ]
            ]
          }
        ]
      },
      {
        "name": "Brihadratha",
        "years": "187–185 BCE",
        "note": "Last Mauryan emperor; realm reduced to Magadha; assassinated by general Pushyamitra Shunga",
        "capital": {
          "name": "Pataliputra",
          "coords": [
            25.61,
            85.14
          ]
        }
      }
    ],
    "collapseAndSuccession": {
      "year": -185,
      "cataclysmName": "Pushyamitra Shunga's Military Coup & Fall of the Mauryas (185 BCE)",
      "coords": [
        25.61,
        85.14
      ],
      "fatalBlowDesc": "During an army review in Pataliputra, General Pushyamitra Shunga assassinated the last Maurya emperor Brihadratha. The pan-Indian empire shattered overnight into regional kingdoms.",
      "successorRebirth": "The subcontinent fractured into regional dynasties: Shungas in Magadha, Satavahanas in the Deccan, and Demetrius's Indo-Greeks invading Punjab.",
      "successorEraId": "classical-age",
      "successorEraName": "Post-Mauryan & Classical Gupta Age (185 BCE – 550 CE)",
      "fracturedTerritories": [
        {
          "name": "Shunga Kingdom (Magadha & Vidisha)",
          "style": "vassal",
          "color": "#f59e0b",
          "polygon": [
            [
              26.5,
              77
            ],
            [
              26,
              86
            ],
            [
              23.5,
              85
            ],
            [
              23.2,
              77.5
            ],
            [
              26.5,
              77
            ]
          ]
        },
        {
          "name": "Satavahana Dynasty (Deccan Awakening)",
          "style": "imperial",
          "color": "#10b981",
          "polygon": [
            [
              20.5,
              73
            ],
            [
              20,
              81
            ],
            [
              15.5,
              80
            ],
            [
              16,
              74
            ],
            [
              20.5,
              73
            ]
          ]
        },
        {
          "name": "Indo-Greek Realm (Gandhara & Punjab)",
          "style": "independent",
          "color": "#a855f7",
          "polygon": [
            [
              34.5,
              69.5
            ],
            [
              33,
              75
            ],
            [
              30.5,
              73.5
            ],
            [
              32,
              69
            ],
            [
              34.5,
              69.5
            ]
          ]
        }
      ]
    },
    "granularMilestones": [
      {
        "year": -322,
        "title": "Overthrow of the Nanda Dynasty by Chandragupta & Chanakya",
        "area": "2.5M km²",
        "population": "~30 Million",
        "revenue": "Monopolies on iron mines, salt, and trade tolls (Kautilya's Arthashastra)",
        "quote": "\"In the happiness of his subjects lies his happiness; in their welfare his welfare.\" — Chanakya, Arthashastra",
        "territories": [
          {
            "name": "Mauryan Realm under Chandragupta (Indus to Pataliputra)",
            "style": "imperial",
            "color": "#3b82f6",
            "polygon": [
              [
                35,
                68
              ],
              [
                34.5,
                74
              ],
              [
                31.5,
                77
              ],
              [
                28,
                84
              ],
              [
                26,
                89
              ],
              [
                23,
                90
              ],
              [
                21.5,
                87
              ],
              [
                21,
                82
              ],
              [
                22,
                75
              ],
              [
                23,
                71
              ],
              [
                25,
                64
              ],
              [
                30,
                62
              ],
              [
                34,
                64
              ],
              [
                35,
                68
              ]
            ]
          }
        ]
      },
      {
        "year": -305,
        "title": "Seleucid Treaty & Annexation of Arachosia / Gedrosia (Afghanistan)",
        "area": "3.8M km²",
        "population": "~42 Million",
        "revenue": "Silk Road tolls & Gandhara silver",
        "quote": "\"The Indians are free, none of them being in bondage... they are divided into seven castes.\" — Megasthenes, Indika",
        "territories": [
          {
            "name": "Expanded Mauryan Northwestern Frontier (Afghanistan to Bengal)",
            "style": "imperial",
            "color": "#3b82f6",
            "polygon": [
              [
                36.5,
                66
              ],
              [
                35.5,
                74
              ],
              [
                32,
                77
              ],
              [
                28.5,
                84
              ],
              [
                26.5,
                89
              ],
              [
                23.5,
                91
              ],
              [
                21.5,
                87.5
              ],
              [
                21,
                81
              ],
              [
                22,
                73
              ],
              [
                25,
                62
              ],
              [
                32,
                62
              ],
              [
                36.5,
                66
              ]
            ]
          }
        ]
      },
      {
        "year": -273,
        "title": "Bindusara's Southern Deccan Conquest (To Karnataka)",
        "area": "4.5M km²",
        "population": "~48 Million",
        "revenue": "Gold from Hatti/Kolar mines & Dakshinapatha tolls",
        "quote": "\"King Bindusara, known to the Greeks as Amitrochates (Slayer of Foes), pushed imperial suzerainty south between the two seas.\" — Taranatha",
        "territories": [
          {
            "name": "Mauryan Realm under Bindusara (Excluding Kalinga)",
            "style": "imperial",
            "color": "#3b82f6",
            "polygon": [
              [
                36,
                68
              ],
              [
                35.5,
                74
              ],
              [
                32,
                77
              ],
              [
                28.5,
                84
              ],
              [
                26.5,
                89
              ],
              [
                23.5,
                91
              ],
              [
                21.5,
                87.5
              ],
              [
                18,
                82
              ],
              [
                14,
                78.5
              ],
              [
                13,
                75
              ],
              [
                16,
                73.5
              ],
              [
                21,
                72.5
              ],
              [
                24.5,
                68
              ],
              [
                28,
                62
              ],
              [
                34,
                64
              ],
              [
                36,
                68
              ]
            ]
          }
        ]
      },
      {
        "year": -261,
        "title": "The Kalinga War & Ashoka's Moral Conversion to Dhamma (Zenith)",
        "area": "5.0M km²",
        "population": "~52 Million (30% of World Population)",
        "revenue": "Imperial Treasury of Pataliputra",
        "quote": "\"One hundred and fifty thousand were deported, one hundred thousand were killed, and many times that number perished... Now the Beloved of the Gods considers Dhamma conquest to be the greatest.\" — Ashoka, Major Rock Edict XIII",
        "territories": [
          {
            "name": "Ashoka's Maurya Empire at Peak Continental Extent",
            "style": "imperial",
            "color": "#3b82f6",
            "polygon": [
              [
                36.5,
                68
              ],
              [
                36,
                74
              ],
              [
                32,
                77
              ],
              [
                28.5,
                84
              ],
              [
                27,
                89
              ],
              [
                24,
                92
              ],
              [
                21.5,
                88
              ],
              [
                19,
                85
              ],
              [
                14.5,
                80
              ],
              [
                12,
                78
              ],
              [
                13,
                75
              ],
              [
                16,
                73.5
              ],
              [
                21,
                72.5
              ],
              [
                24.5,
                68
              ],
              [
                25.5,
                62
              ],
              [
                30,
                62
              ],
              [
                34,
                64
              ],
              [
                36.5,
                68
              ]
            ]
          },
          {
            "name": "Tamilakam Allies (Chera, Chola, Pandya)",
            "style": "independent",
            "color": "#10b981",
            "polygon": [
              [
                13,
                75
              ],
              [
                13.5,
                80
              ],
              [
                9.5,
                79.5
              ],
              [
                8,
                77.5
              ],
              [
                9.5,
                76
              ],
              [
                12,
                75
              ],
              [
                13,
                75
              ]
            ]
          }
        ]
      },
      {
        "year": -185,
        "title": "Coup of Pushyamitra Shunga & Fall of the Mauryas",
        "area": "Fractured",
        "population": "Dispersed",
        "revenue": "Divided among Shungas, Satavahanas & Greeks",
        "quote": "\"General Pushyamitra Shunga, having gathered the army on the pretext of an inspection, struck down King Brihadratha.\" — Bana Bhatta, Harshacharita",
        "territories": [
          {
            "name": "Shunga Kingdom (Magadha & Vidisha)",
            "style": "vassal",
            "color": "#f59e0b",
            "polygon": [
              [
                26.5,
                77
              ],
              [
                26,
                86
              ],
              [
                23.5,
                85
              ],
              [
                23.2,
                77.5
              ],
              [
                26.5,
                77
              ]
            ]
          },
          {
            "name": "Satavahana Dynasty (Deccan)",
            "style": "imperial",
            "color": "#10b981",
            "polygon": [
              [
                20.5,
                73
              ],
              [
                20,
                81
              ],
              [
                15.5,
                80
              ],
              [
                16,
                74
              ],
              [
                20.5,
                73
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "classical-age",
    "name": "Post-Mauryan & Classical Gupta Age",
    "period": "Golden Age of Indian Science & Art",
    "startYear": -185,
    "endYear": 550,
    "displayYear": "c. 400 CE (Chandragupta II)",
    "type": "empire",
    "capital": {
      "name": "Pataliputra / Ujjain",
      "coords": [
        25.61,
        85.14
      ]
    },
    "summary": "The Classical Golden Age witnessed magnificent flowering in mathematics (Aryabhata's zero & trigonometry), Sanskrit literature (Kalidasa), metallurgy (Delhi Iron Pillar), and rock-cut Buddhist/Hindu art (Ajanta caves). Coexisted with the Vakatakas, Satavahanas, and Kushans.",
    "keyEvents": [
      "c. 127 CE: Kushan Emperor Kanishka I convenes the Fourth Buddhist Council in Kashmir; patrons Gandhara Greco-Buddhist art.",
      "c. 375 CE: Samudragupta completes his Allahabad Pillar 'Digvijaya' campaign, defeating 9 northern kings and 12 southern monarchs.",
      "c. 395 CE: Chandragupta II 'Vikramaditya' overthrows Western Kshatrapas; secures Gujarat ports and maritime Arabian Sea trade."
    ],
    "legacy": "Invention of the decimal numeral system, calculation of Pi to 4 places, Navaratna scholars, and classical Gupta temple architecture.",
    "territories": [
      {
        "name": "Gupta Empire (Direct Rule)",
        "style": "imperial",
        "color": "#eab308",
        "polygon": [
          [
            31,
            74
          ],
          [
            30,
            78
          ],
          [
            28,
            84
          ],
          [
            26.5,
            90
          ],
          [
            23,
            91
          ],
          [
            21.5,
            87
          ],
          [
            20.5,
            84
          ],
          [
            21,
            78
          ],
          [
            21.5,
            72
          ],
          [
            23.5,
            70
          ],
          [
            26,
            71.5
          ],
          [
            29,
            72.5
          ],
          [
            31,
            74
          ]
        ]
      },
      {
        "name": "Vakataka Dynasty (Deccan Allies)",
        "style": "vassal",
        "color": "#a855f7",
        "polygon": [
          [
            21.5,
            74
          ],
          [
            21.5,
            80
          ],
          [
            17.5,
            80
          ],
          [
            16.5,
            75
          ],
          [
            19,
            73.5
          ],
          [
            21.5,
            74
          ]
        ]
      },
      {
        "name": "Pallavas of Kanchi",
        "style": "independent",
        "color": "#06b6d4",
        "polygon": [
          [
            14.5,
            78
          ],
          [
            14,
            80.5
          ],
          [
            11,
            79.8
          ],
          [
            11.5,
            78
          ],
          [
            14.5,
            78
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Nalanda Mahavihara",
        "coords": [
          25.13,
          85.44
        ],
        "desc": "World-renowned residential Buddhist university founded by Kumaragupta I; hosted 10,000 scholars."
      },
      {
        "name": "Ajanta Caves",
        "coords": [
          20.55,
          75.7
        ],
        "desc": "Masterpieces of Buddhist religious art and expressive murals patronized under Vakataka King Harishena."
      },
      {
        "name": "Ujjain",
        "coords": [
          23.18,
          75.77
        ],
        "desc": "Secondary imperial capital under Chandragupta II; seat of poet Kalidasa and astronomer Varahamihira."
      },
      {
        "name": "Prayagraj (Allahabad)",
        "coords": [
          25.43,
          81.84
        ],
        "desc": "Site of Samudragupta's Eran and Allahabad stone pillar inscription composed by court poet Harishena."
      },
      {
        "name": "Purushapura (Peshawar)",
        "coords": [
          34.01,
          71.52
        ],
        "desc": "Kushan winter capital famous for Kanishka's Great Stupa, praised by Chinese pilgrim Faxian."
      }
    ],
    "rulers": [
      {
        "name": "Chandragupta I",
        "years": "320–335 CE",
        "note": "Founded Gupta Era, struck gold dinar coins with Licchavi Queen Kumaradevi"
      },
      {
        "name": "Samudragupta",
        "years": "335–375 CE",
        "note": "'Napoleon of India'; military conqueror, patron of poets and musician"
      },
      {
        "name": "Chandragupta II (Vikramaditya)",
        "years": "375–415 CE",
        "note": "Defeated Western Sakas; visited by Chinese monk Faxian"
      },
      {
        "name": "Skandagupta",
        "years": "455–467 CE",
        "note": "Heroic defense of North India against invading Alchon Huns (Hunas)"
      }
    ],
    "collapseAndSuccession": {
      "year": 480,
      "cataclysmName": "White Huna (Hephthalite) Invasions & Gupta Collapse (c. 480–550 CE)",
      "coords": [
        32,
        71
      ],
      "fatalBlowDesc": "Forces associated with Toramana and Mihirakula expanded into Gandhara and northern India during a period of weakening Gupta authority. Warfare, regional fragmentation and fiscal strain contributed to the empire's decline.",
      "successorRebirth": "The classical golden age fractured into warring regional kingdoms: King Harsha of Kannauj in the north, and the Chalukyas and Pallavas in the south.",
      "successorEraId": "early-medieval",
      "successorEraName": "Early Medieval & Tripartite Struggle (550–1200 CE)",
      "fracturedTerritories": [
        {
          "name": "Huna Conquest Zone (Mihirakula)",
          "style": "independent",
          "color": "#ef4444",
          "polygon": [
            [
              34.5,
              71
            ],
            [
              32.5,
              76
            ],
            [
              29.5,
              74
            ],
            [
              31,
              70
            ],
            [
              34.5,
              71
            ]
          ]
        },
        {
          "name": "Maukharis of Kannauj & Vardhanas of Thanesar",
          "style": "imperial",
          "color": "#eab308",
          "polygon": [
            [
              30,
              76.5
            ],
            [
              28,
              82
            ],
            [
              25.5,
              81
            ],
            [
              27.5,
              76
            ],
            [
              30,
              76.5
            ]
          ]
        },
        {
          "name": "Early Chalukyas of Vatapi (Deccan)",
          "style": "imperial",
          "color": "#06b6d4",
          "polygon": [
            [
              18.5,
              73.5
            ],
            [
              17.5,
              78.5
            ],
            [
              14,
              77
            ],
            [
              15,
              73.5
            ],
            [
              18.5,
              73.5
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "early-medieval",
    "name": "Early Medieval & Tripartite Struggle",
    "period": "Regional Dynasties & Chola Maritime Empire",
    "startYear": 550,
    "endYear": 1200,
    "displayYear": "c. 1025 CE (Rajendra Chola I)",
    "type": "empire",
    "capital": {
      "name": "Thanjavur / Gangaikonda Cholapuram",
      "coords": [
        10.78,
        79.13
      ]
    },
    "summary": "Marked by intense geopolitical rivalry in the north for Kannauj (Gurjara-Pratiharas, Palas, Rashtrakutas) and the maritime rise of the Imperial Cholas in the south, who projected naval power across the Bay of Bengal into Sri Lanka and Srivijaya (Indonesia/Malaysia).",
    "keyEvents": [
      "618 CE: Pulakeshin II of the Badami Chalukyas halts Harsha's southward advance on the banks of the Narmada River.",
      "1010 CE: Rajaraja Chola I consecrates the monumental Brihadisvara Temple at Thanjavur.",
      "1025 CE: Rajendra Chola I launches a historic trans-oceanic naval raid against the Srivijaya Empire in Sumatra and Malaya."
    ],
    "legacy": "Pioneering granite Dravidian temple architecture, lost-wax Chola bronze Natarajas, local self-governing village assemblies (Uttaramerur), and Indianized Southeast Asia.",
    "territories": [
      {
        "name": "Imperial Chola Realm (Direct Rule)",
        "style": "imperial",
        "color": "#c026d3",
        "polygon": [
          [
            16,
            80.5
          ],
          [
            14,
            78.5
          ],
          [
            12,
            76
          ],
          [
            8,
            77.5
          ],
          [
            9.5,
            79.5
          ],
          [
            13,
            80.5
          ],
          [
            16,
            80.5
          ]
        ]
      },
      {
        "name": "Chola Vassals & Sphere of Influence (Kalinga, Sri Lanka)",
        "style": "vassal",
        "color": "#e879f9",
        "polygon": [
          [
            20.5,
            86.5
          ],
          [
            18.5,
            83.5
          ],
          [
            16,
            80.5
          ],
          [
            18,
            84
          ],
          [
            20.5,
            86.5
          ]
        ]
      },
      {
        "name": "Pala Empire of Bengal",
        "style": "independent",
        "color": "#f59e0b",
        "polygon": [
          [
            27,
            83
          ],
          [
            27,
            89
          ],
          [
            24,
            91.5
          ],
          [
            21.5,
            88
          ],
          [
            22.5,
            85
          ],
          [
            24.5,
            83.5
          ],
          [
            27,
            83
          ]
        ]
      },
      {
        "name": "Western Chalukyas of Kalyani",
        "style": "independent",
        "color": "#14b8a6",
        "polygon": [
          [
            19,
            73
          ],
          [
            18.5,
            78
          ],
          [
            14.5,
            77
          ],
          [
            13.5,
            74
          ],
          [
            16,
            73.5
          ],
          [
            19,
            73
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Thanjavur",
        "coords": [
          10.78,
          79.13
        ],
        "desc": "Capital of Rajaraja I; home of the Brihadisvara Temple with its 80-tonne monolithic granite cupola."
      },
      {
        "name": "Gangaikonda Cholapuram",
        "coords": [
          11.2,
          79.45
        ],
        "desc": "Built by Rajendra I to commemorate his victorious military march to the River Ganges."
      },
      {
        "name": "Kannauj",
        "coords": [
          27.05,
          79.91
        ],
        "desc": "Imperial prize of North India contested for over two centuries during the Tripartite Struggle."
      },
      {
        "name": "Ellora (Verul)",
        "coords": [
          20.02,
          75.17
        ],
        "desc": "Kailash Temple (Cave 16), world's largest monolithic rock-cut structure, carved under Rashtrakuta Krishna I."
      },
      {
        "name": "Puri",
        "coords": [
          19.81,
          85.83
        ],
        "desc": "Spiritual center of Odisha; sacred Jagannath Temple constructed by Eastern Ganga dynasty."
      }
    ],
    "rulers": [
      {
        "name": "Harshavardhana",
        "years": "606–647 CE",
        "note": "Last great Buddhist ruler of North India; chronicled by Xuanzang"
      },
      {
        "name": "Dharmapala (Pala)",
        "years": "770–810 CE",
        "note": "Revived Mahayana Buddhism; founded Vikramashila University"
      },
      {
        "name": "Rajaraja Chola I",
        "years": "985–1014 CE",
        "note": "Reorganized revenue administration, navy, built Thanjavur temple"
      },
      {
        "name": "Rajendra Chola I",
        "years": "1014–1044 CE",
        "note": "Marched to Ganges, invaded Srivijaya navy, annexed Sri Lanka"
      }
    ],
    "collapseAndSuccession": {
      "year": 1192,
      "cataclysmName": "Second Battle of Tarain & Ghurid Conquest of Aryavarta (1192 CE)",
      "coords": [
        29.8,
        76.9
      ],
      "fatalBlowDesc": "Muhammad Ghori's forces defeated the Chahamana coalition led by Prithviraj III at Tarain. Ghurid expansion and the campaigns of commanders including Bakhtiyar Khalji transformed political power across parts of northern and eastern India; accounts of Nalanda's destruction require careful source comparison.",
      "successorRebirth": "Qutb ud-Din Aibak founded the Mamluk (Slave) Dynasty at Delhi in 1206, inaugurating over three centuries of Delhi Sultanate rule.",
      "successorEraId": "sultanate-vijayanagara",
      "successorEraName": "Delhi Sultanate & Vijayanagara Era (1206–1526 CE)",
      "fracturedTerritories": [
        {
          "name": "Incipient Delhi Sultanate (Ghurid Mamluks)",
          "style": "imperial",
          "color": "#059669",
          "polygon": [
            [
              31,
              74
            ],
            [
              29,
              78
            ],
            [
              26.5,
              82
            ],
            [
              27,
              76
            ],
            [
              31,
              74
            ]
          ]
        },
        {
          "name": "Defiant Rajput Kingdoms (Mewar & Chauhan remnants)",
          "style": "independent",
          "color": "#f59e0b",
          "polygon": [
            [
              27,
              72
            ],
            [
              26.5,
              76
            ],
            [
              24,
              75
            ],
            [
              24.5,
              72
            ],
            [
              27,
              72
            ]
          ]
        },
        {
          "name": "Kakatiya Kingdom of Warangal",
          "style": "vassal",
          "color": "#8b5cf6",
          "polygon": [
            [
              19,
              78
            ],
            [
              18.5,
              81.5
            ],
            [
              16,
              80.5
            ],
            [
              16.5,
              77.5
            ],
            [
              19,
              78
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "sultanate-vijayanagara",
    "name": "Delhi Sultanate & Vijayanagara Empire",
    "period": "Turkic Invasions & Southern Renaissance",
    "startYear": 1206,
    "endYear": 1526,
    "displayYear": "c. 1335 CE / 1520 CE",
    "type": "empire",
    "capital": {
      "name": "Delhi / Vijayanagara (Hampi)",
      "coords": [
        28.61,
        77.21
      ]
    },
    "summary": "In North India, five successive Turco-Afghan sultanates (Mamluk, Khilji, Tughlaq, Sayyid, Lodi) ruled from Delhi. In the South, the Vijayanagara Empire rose as a magnificent bastion of Hindu art, culture, and military strength, coexisting with the Bahmani Sultanate and the independent Ahom kingdom in Assam.",
    "keyEvents": [
      "1296–1311 CE: Alauddin Khilji repels Mongol sieges of Delhi; Malik Kafur leads lightning cavalry campaigns deep into South India.",
      "1336 CE: Brothers Harihara I and Bukka Raya I establish the Vijayanagara Empire on the banks of the Tungabhadra River.",
      "1520 CE: Krishnadevaraya achieves decisive victory over Ismail Adil Shah of Bijapur at the Battle of Raichur."
    ],
    "legacy": "Indo-Islamic architectural synthesis (Qutb Minar, Alai Darwaza, domes), Persian administrative records, and Vijayanagara's grand temple complexes at Hampi.",
    "territories": [
      {
        "name": "Tughlaq Delhi Sultanate (Peak 1335)",
        "style": "imperial",
        "color": "#16a34a",
        "polygon": [
          [
            34,
            71.5
          ],
          [
            32,
            76.5
          ],
          [
            29,
            81
          ],
          [
            26,
            88
          ],
          [
            22.5,
            88
          ],
          [
            17,
            81.5
          ],
          [
            13,
            79.5
          ],
          [
            10,
            78
          ],
          [
            10.5,
            76.5
          ],
          [
            14,
            74.5
          ],
          [
            18.5,
            73
          ],
          [
            23,
            69
          ],
          [
            26.5,
            67.5
          ],
          [
            31.5,
            69.5
          ],
          [
            34,
            71.5
          ]
        ]
      },
      {
        "name": "Vijayanagara Empire (Southern Bastion)",
        "style": "imperial",
        "color": "#ea580c",
        "polygon": [
          [
            16.5,
            74
          ],
          [
            16.8,
            77.5
          ],
          [
            15.5,
            80.5
          ],
          [
            11,
            79.5
          ],
          [
            8.2,
            77.5
          ],
          [
            10,
            76
          ],
          [
            14,
            74.5
          ],
          [
            16.5,
            74
          ]
        ]
      },
      {
        "name": "Ahom Kingdom (Assam)",
        "style": "independent",
        "color": "#0284c7",
        "polygon": [
          [
            27.5,
            91.5
          ],
          [
            28,
            95.5
          ],
          [
            26,
            95
          ],
          [
            25.5,
            92
          ],
          [
            27.5,
            91.5
          ]
        ]
      },
      {
        "name": "Mewar (Rajput Confederacy)",
        "style": "independent",
        "color": "#dc2626",
        "polygon": [
          [
            26,
            73.5
          ],
          [
            26.5,
            76
          ],
          [
            24,
            76
          ],
          [
            23.5,
            73.5
          ],
          [
            26,
            73.5
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Hampi (Vijayanagara)",
        "coords": [
          15.33,
          76.46
        ],
        "desc": "Sprawling stone capital with Vitthala Temple, musical pillars, Stone Chariot, and Mahanavami Dibba."
      },
      {
        "name": "Delhi (Qutb / Siri / Tughlaqabad)",
        "coords": [
          28.61,
          77.21
        ],
        "desc": "Fortified seat of the Delhi Sultans; fortified against Mongol invasions with massive stone walls."
      },
      {
        "name": "Chittorgarh",
        "coords": [
          24.88,
          74.62
        ],
        "desc": "Impregnable bastion of Mewar Rajputs; besieged by Alauddin Khilji in 1303 CE and Bahadur Shah in 1535."
      },
      {
        "name": "Gulbarga (Kalaburagi)",
        "coords": [
          17.33,
          76.83
        ],
        "desc": "First capital of the Bahmani Sultanate, boasting the massive Jamia Masjid inside Gulbarga Fort."
      },
      {
        "name": "Charaideo (Assam)",
        "coords": [
          26.92,
          94.87
        ],
        "desc": "Sacred burial mounds (Maidams) and ancestral capital of the founder of the Ahom kingdom, Sukaphaa."
      }
    ],
    "rulers": [
      {
        "name": "Alauddin Khilji",
        "years": "1296–1316 CE",
        "note": "Market price control regulations, repelled Mongols, conquest of Gujarat and Deccan"
      },
      {
        "name": "Muhammad bin Tughlaq",
        "years": "1325–1351 CE",
        "note": "Vast territorial peak; controversial capital transfer to Daulatabad and token brass currency"
      },
      {
        "name": "Krishnadevaraya (Vijayanagara)",
        "years": "1509–1529 CE",
        "note": "Golden age of Kannada and Telugu literature, patron of Tirupati, victorious at Raichur"
      },
      {
        "name": "Ibrahim Lodi",
        "years": "1517–1526 CE",
        "note": "Last Delhi Sultan; defeated and slain by Babur at the First Battle of Panipat"
      }
    ],
    "collapseAndSuccession": {
      "year": 1526,
      "cataclysmName": "First Battle of Panipat (1526) & Battle of Talikota (1565)",
      "coords": [
        29.39,
        76.96
      ],
      "fatalBlowDesc": "In the North, Babur crushed Ibrahim Lodi at Panipat (1526), killing the last sultan. In the South, an alliance of 4 Deccan Sultanates defeated Vijayanagara at Talikota (1565), systematically sacking and burning the great metropolis of Hampi for six months.",
      "successorRebirth": "Babur established the Mughal Empire at Agra, while Vijayanagara survivors retreated south into the Nayaka kingdoms of Madurai, Thanjavur, and Mysore.",
      "successorEraId": "mughal-empire",
      "successorEraName": "Mughal Empire (1526–1857 CE)",
      "fracturedTerritories": [
        {
          "name": "Babur's Initial Mughal Realm (Kabul-Delhi-Agra)",
          "style": "imperial",
          "color": "#15803d",
          "polygon": [
            [
              34.5,
              69
            ],
            [
              32,
              75
            ],
            [
              29.5,
              77.5
            ],
            [
              27,
              78.5
            ],
            [
              28,
              74
            ],
            [
              31.5,
              70
            ],
            [
              34.5,
              69
            ]
          ]
        },
        {
          "name": "Deccan Sultanates (Bijapur, Golconda, Ahmadnagar)",
          "style": "independent",
          "color": "#0284c7",
          "polygon": [
            [
              19.5,
              74
            ],
            [
              18.5,
              80
            ],
            [
              15,
              78.5
            ],
            [
              15.5,
              73.5
            ],
            [
              19.5,
              74
            ]
          ]
        },
        {
          "name": "Southern Nayaka Successor Kingdoms (Madurai, Thanjavur, Mysore)",
          "style": "vassal",
          "color": "#f59e0b",
          "polygon": [
            [
              13,
              75
            ],
            [
              12.5,
              79.5
            ],
            [
              9,
              78.5
            ],
            [
              9.5,
              76.5
            ],
            [
              13,
              75
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "mughal-empire",
    "name": "Mughal Empire",
    "period": "Early Modern Gunpowder Empire",
    "startYear": 1526,
    "endYear": 1857,
    "displayYear": "c. 1700 CE (Aurangzeb's Peak)",
    "type": "empire",
    "capital": {
      "name": "Agra / Shahjahanabad (Delhi) / Lahore",
      "coords": [
        27.18,
        78.01
      ]
    },
    "summary": "Founded by Babur after Panipat I, the Mughal Empire became one of the world's greatest early modern empires. Reached peak economic and territorial zenith under Akbar, Shah Jahan, and Aurangzeb, accounting for ~25% of global GDP, before fracturing under Maratha and regional resurgence.",
    "keyEvents": [
      "1526 CE: Babur deploys Ottoman field cannons and matchlocks to defeat Ibrahim Lodi at the First Battle of Panipat.",
      "1556–1605 CE: Akbar consolidates empire; abolishes Jizya, institutes Mansabdari administrative system and Sulh-i-Kul (universal peace).",
      "1648–1653 CE: Shah Jahan builds the Taj Mahal at Agra and the Red Fort and Jama Masjid at Shahjahanabad (Delhi).",
      "1682–1707 CE: Aurangzeb wages 25-year Deccan campaign, annexing Bijapur (1686) and Golconda (1687), reaching peak empire boundaries."
    ],
    "legacy": "Taj Mahal, Red Fort, Humayun's Tomb, Shalimar Gardens, miniature painting schools, Urdu language, and land revenue systems (Zabt).",
    "territories": [
      {
        "name": "Mughal Empire at Peak (Aurangzeb c. 1700)",
        "style": "imperial",
        "color": "#15803d",
        "polygon": [
          [
            35,
            68
          ],
          [
            35.5,
            74.5
          ],
          [
            32,
            77
          ],
          [
            28,
            84.5
          ],
          [
            26.5,
            90
          ],
          [
            23.5,
            92.5
          ],
          [
            21.5,
            88
          ],
          [
            17.5,
            82.5
          ],
          [
            13,
            80
          ],
          [
            11,
            79
          ],
          [
            12,
            76
          ],
          [
            15.5,
            74
          ],
          [
            19,
            73
          ],
          [
            23,
            69
          ],
          [
            26,
            64
          ],
          [
            30.5,
            62
          ],
          [
            34.5,
            64.5
          ],
          [
            35,
            68
          ]
        ]
      },
      {
        "name": "Rajput States (Vassal Alliances)",
        "style": "vassal",
        "color": "#f59e0b",
        "polygon": [
          [
            27,
            71
          ],
          [
            28,
            75
          ],
          [
            25,
            76.5
          ],
          [
            24,
            72.5
          ],
          [
            27,
            71
          ]
        ]
      },
      {
        "name": "Maratha Swarajya (Shivaji's Heartland)",
        "style": "independent",
        "color": "#ea580c",
        "polygon": [
          [
            19.5,
            72.8
          ],
          [
            19,
            74.5
          ],
          [
            16,
            74.5
          ],
          [
            15.5,
            73.5
          ],
          [
            19.5,
            72.8
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Agra (Taj Mahal / Fort)",
        "coords": [
          27.18,
          78.01
        ],
        "desc": "Mughal imperial capital; site of the white marble Taj Mahal, Agra Fort, and nearby Fatehpur Sikri."
      },
      {
        "name": "Delhi (Shahjahanabad)",
        "coords": [
          28.66,
          77.23
        ],
        "desc": "Walled city built by Shah Jahan featuring the Red Fort, Jama Masjid, and Chandni Chowk."
      },
      {
        "name": "Fatehpur Sikri",
        "coords": [
          27.09,
          77.66
        ],
        "desc": "Akbar's ceremonial red sandstone capital with Buland Darwaza and the tomb of Salim Chishti."
      },
      {
        "name": "Lahore",
        "coords": [
          31.52,
          74.35
        ],
        "desc": "Key western Mughal capital boasting the Lahore Fort, Badshahi Mosque, and Shalimar Gardens."
      },
      {
        "name": "Aurangabad",
        "coords": [
          19.87,
          75.34
        ],
        "desc": "Military headquarters of Aurangzeb during the 25-year Deccan wars; site of the Bibi Ka Maqbara."
      }
    ],
    "rulers": [
      {
        "name": "Babur",
        "years": "1526–1530",
        "note": "Founder; victor of Panipat I and Khanwa; established dominion from Kabul through Punjab to Delhi, Agra, and Awadh",
        "capital": {
          "name": "Agra (Aram Bagh)",
          "coords": [
            27.18,
            78.01
          ]
        },
        "territories": [
          {
            "name": "Babur's Initial Conquest Realm (1526–1530)",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                35,
                68
              ],
              [
                34.5,
                72
              ],
              [
                32,
                75
              ],
              [
                29.5,
                77.5
              ],
              [
                27.5,
                83
              ],
              [
                25.5,
                84.5
              ],
              [
                25,
                81
              ],
              [
                26,
                77.5
              ],
              [
                28,
                74
              ],
              [
                31.5,
                70
              ],
              [
                34,
                68
              ],
              [
                35,
                68
              ]
            ]
          }
        ]
      },
      {
        "name": "Humayun & Sher Shah Suri",
        "years": "1530–1556",
        "note": "Sher Shah Suri (1540–1545) established Sur Empire; revolutionized Grand Trunk Road and introduced the Silver Rupee",
        "capital": {
          "name": "Sasaram / Delhi (Purana Qila)",
          "coords": [
            24.95,
            84.02
          ]
        },
        "territories": [
          {
            "name": "Sur Empire of Sher Shah Suri",
            "style": "imperial",
            "color": "#16a34a",
            "polygon": [
              [
                34,
                71
              ],
              [
                32,
                75
              ],
              [
                28.5,
                80
              ],
              [
                26,
                88
              ],
              [
                22.5,
                88.5
              ],
              [
                23.5,
                84
              ],
              [
                24,
                76.5
              ],
              [
                26.5,
                72
              ],
              [
                31,
                71
              ],
              [
                34,
                71
              ]
            ]
          }
        ]
      },
      {
        "name": "Akbar the Great",
        "years": "1556–1605",
        "note": "Vast imperial consolidation: conquered Gujarat (1573), Bengal (1576), Kashmir (1586), Sindh, and northern Deccan",
        "capital": {
          "name": "Fatehpur Sikri / Agra",
          "coords": [
            27.09,
            77.66
          ]
        },
        "territories": [
          {
            "name": "Akbar's Mughal Empire at Zenith (1605)",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                35,
                68
              ],
              [
                35.5,
                74.5
              ],
              [
                32,
                77
              ],
              [
                28,
                84
              ],
              [
                26,
                90
              ],
              [
                22.5,
                91.5
              ],
              [
                21.5,
                87.5
              ],
              [
                20.5,
                80
              ],
              [
                20,
                73.5
              ],
              [
                22,
                69.5
              ],
              [
                25,
                64
              ],
              [
                30.5,
                62
              ],
              [
                34.5,
                64.5
              ],
              [
                35,
                68
              ]
            ]
          },
          {
            "name": "Rajput Alliance States (Amber, Bikaner, Marwar)",
            "style": "vassal",
            "color": "#f59e0b",
            "polygon": [
              [
                27,
                71
              ],
              [
                28,
                75
              ],
              [
                25,
                76.5
              ],
              [
                24,
                72.5
              ],
              [
                27,
                71
              ]
            ]
          }
        ]
      },
      {
        "name": "Jahangir",
        "years": "1605–1627",
        "note": "Patron of arts and gardens; annexed Kangra Fort; received first English ambassador Sir Thomas Roe",
        "capital": {
          "name": "Lahore / Agra",
          "coords": [
            31.52,
            74.35
          ]
        }
      },
      {
        "name": "Shah Jahan",
        "years": "1628–1658",
        "note": "Architectural zenith: Taj Mahal, Red Fort, Peacock Throne; pushed imperial frontiers into Deccan Ahmadnagar",
        "capital": {
          "name": "Shahjahanabad (Delhi)",
          "coords": [
            28.66,
            77.23
          ]
        }
      },
      {
        "name": "Aurangzeb Alamgir",
        "years": "1658–1707",
        "note": "Peak territorial expansion: annexed Bijapur (1686) and Golconda (1687), pushing all the way south to Jinji and Thanjavur",
        "capital": {
          "name": "Aurangabad / Delhi",
          "coords": [
            19.87,
            75.34
          ]
        },
        "territories": [
          {
            "name": "Mughal Empire at Peak (Aurangzeb c. 1700)",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                35,
                68
              ],
              [
                35.5,
                74.5
              ],
              [
                32,
                77
              ],
              [
                28,
                84.5
              ],
              [
                26.5,
                90
              ],
              [
                23.5,
                92.5
              ],
              [
                21.5,
                88
              ],
              [
                17.5,
                82.5
              ],
              [
                13,
                80
              ],
              [
                11,
                79
              ],
              [
                12,
                76
              ],
              [
                15.5,
                74
              ],
              [
                19,
                73
              ],
              [
                23,
                69
              ],
              [
                26,
                64
              ],
              [
                30.5,
                62
              ],
              [
                34.5,
                64.5
              ],
              [
                35,
                68
              ]
            ]
          },
          {
            "name": "Maratha Swarajya (Shivaji's Heartland)",
            "style": "independent",
            "color": "#ea580c",
            "polygon": [
              [
                19.5,
                72.8
              ],
              [
                19,
                74.5
              ],
              [
                16,
                74.5
              ],
              [
                15.5,
                73.5
              ],
              [
                19.5,
                72.8
              ]
            ]
          }
        ]
      },
      {
        "name": "Later Mughals & Bahadur Shah II",
        "years": "1707–1857",
        "note": "Fragmentation into regional successor states (Nawabs, Nizams); realm reduced to walled Delhi until 1857 exile",
        "capital": {
          "name": "Shahjahanabad (Red Fort)",
          "coords": [
            28.66,
            77.23
          ]
        },
        "territories": [
          {
            "name": "Diminished Mughal Realm (Delhi-Agra Corridor)",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                29.2,
                76.8
              ],
              [
                28.8,
                77.8
              ],
              [
                27.2,
                78.2
              ],
              [
                26.8,
                77.4
              ],
              [
                28.2,
                76.5
              ],
              [
                29.2,
                76.8
              ]
            ]
          }
        ]
      }
    ],
    "collapseAndSuccession": {
      "year": 1739,
      "cataclysmName": "Nadir Shah's Massacre of Delhi & Peacock Throne Plunder (1739 CE)",
      "coords": [
        28.66,
        77.23
      ],
      "fatalBlowDesc": "Nadir Shah defeated the Mughal army at Karnal, occupied Delhi and ordered a massacre whose death toll is uncertain. His forces removed enormous wealth, including the Peacock Throne and Koh-i-Noor, severely weakening the imperial centre.",
      "successorRebirth": "The empire dissolved into independent successor states: the Marathas dominated North India, the Nawabs of Bengal and Awadh became autonomous, creating the void seized by the British East India Company at Plassey (1757).",
      "successorEraId": "maratha-confederacy",
      "successorEraName": "Maratha Confederacy & Regional Powers (1674–1818 CE)",
      "fracturedTerritories": [
        {
          "name": "Maratha Imperial Expansion (Peshwa Baji Rao I)",
          "style": "imperial",
          "color": "#ea580c",
          "polygon": [
            [
              27,
              74
            ],
            [
              26,
              81
            ],
            [
              21,
              82
            ],
            [
              17,
              74
            ],
            [
              22,
              72
            ],
            [
              27,
              74
            ]
          ]
        },
        {
          "name": "Nawabs of Bengal & Bihar (Murshidabad)",
          "style": "vassal",
          "color": "#10b981",
          "polygon": [
            [
              26.5,
              84.5
            ],
            [
              26,
              89.5
            ],
            [
              21.5,
              88.5
            ],
            [
              22.5,
              84
            ],
            [
              26.5,
              84.5
            ]
          ]
        },
        {
          "name": "Nizam of Hyderabad (Asaf Jahi Dynasty)",
          "style": "vassal",
          "color": "#3b82f6",
          "polygon": [
            [
              19.5,
              76.5
            ],
            [
              19,
              81
            ],
            [
              15.5,
              80.5
            ],
            [
              16,
              76
            ],
            [
              19.5,
              76.5
            ]
          ]
        },
        {
          "name": "Walled Mughal Remnant (Delhi Corridor)",
          "style": "vassal",
          "color": "#15803d",
          "polygon": [
            [
              29,
              76.8
            ],
            [
              28.8,
              77.8
            ],
            [
              27.5,
              78
            ],
            [
              28,
              76.5
            ],
            [
              29,
              76.8
            ]
          ]
        }
      ]
    },
    "granularMilestones": [
      {
        "year": 1526,
        "title": "First Battle of Panipat & Fall of Ibrahim Lodi",
        "area": "0.8M km²",
        "population": "~25 Million",
        "revenue": "₹1.5 Crore Silver Rupees",
        "quote": "\"Hindustan is of the first rank of countries in the world... but when we reached Agra, the heat was ferocious and its people fled before us.\" — Baburnama",
        "territories": [
          {
            "name": "Babur's Initial Conquest Realm (Kabul-Punjab-Delhi-Agra)",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                34.5,
                69
              ],
              [
                32,
                75
              ],
              [
                29.5,
                77.5
              ],
              [
                27,
                78.5
              ],
              [
                28,
                74
              ],
              [
                31.5,
                70
              ],
              [
                34.5,
                69
              ]
            ]
          }
        ]
      },
      {
        "year": 1540,
        "title": "Sur Interregnum: Sher Shah Suri's Administrative Revolution",
        "area": "1.8M km²",
        "population": "~48 Million",
        "revenue": "₹4.0 Crore (Rupiya standard introduced)",
        "quote": "\"If fortune favors me, I will drive the Mughals back into Central Asia.\" — Sultan Sher Shah Suri",
        "territories": [
          {
            "name": "Sur Empire of Sher Shah Suri (Bengal to Punjab)",
            "style": "imperial",
            "color": "#16a34a",
            "polygon": [
              [
                34,
                71
              ],
              [
                32,
                75
              ],
              [
                28.5,
                80
              ],
              [
                26,
                88
              ],
              [
                22.5,
                88.5
              ],
              [
                23.5,
                84
              ],
              [
                24,
                76.5
              ],
              [
                26.5,
                72
              ],
              [
                31,
                71
              ],
              [
                34,
                71
              ]
            ]
          }
        ]
      },
      {
        "year": 1556,
        "title": "Second Battle of Panipat & Akbar's Restoration",
        "area": "1.1M km²",
        "population": "~32 Million",
        "revenue": "₹2.8 Crore Silver Rupees",
        "quote": "\"A monarch should be ever intent on conquest, lest his neighbors rise in arms against him.\" — Akbar the Great",
        "territories": [
          {
            "name": "Akbar's Restored Northern Core",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                34,
                71
              ],
              [
                31.5,
                76.5
              ],
              [
                28.5,
                78.5
              ],
              [
                26.8,
                78
              ],
              [
                27.5,
                73.5
              ],
              [
                31,
                71
              ],
              [
                34,
                71
              ]
            ]
          }
        ]
      },
      {
        "year": 1573,
        "title": "Conquest of Gujarat Subah & Maritime Sea Access",
        "area": "2.1M km²",
        "population": "~62 Million",
        "revenue": "₹5.8 Crore Silver Rupees",
        "quote": "\"To celebrate the annexation of wealthy coastal Gujarat, Akbar constructed the towering Buland Darwaza at Fatehpur Sikri.\" — Abu'l-Fazl, Akbarnama",
        "territories": [
          {
            "name": "Mughal Realm with Annexed Gujarat & Ports",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                34,
                71
              ],
              [
                32,
                76
              ],
              [
                28.5,
                82
              ],
              [
                25,
                81
              ],
              [
                23,
                73.5
              ],
              [
                21,
                72
              ],
              [
                21.5,
                69.5
              ],
              [
                24,
                68.5
              ],
              [
                28,
                71
              ],
              [
                34,
                71
              ]
            ]
          }
        ]
      },
      {
        "year": 1576,
        "title": "Annexation of Bengal Subah (Agricultural Goldmine)",
        "area": "2.8M km²",
        "population": "~85 Million",
        "revenue": "₹9.2 Crore Silver Rupees (3.96 Billion Dams)",
        "quote": "\"Bengal was renowned across Asia as the 'Jannat al-Bilas' (Paradise of Nations) for its inexhaustible grain and fine muslin silk.\" — Ain-i-Akbari",
        "territories": [
          {
            "name": "Mughal Empire encompassing Gangetic Basin & Bengal",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                34.5,
                70
              ],
              [
                33,
                76
              ],
              [
                28.5,
                84
              ],
              [
                26,
                90
              ],
              [
                22.5,
                91.5
              ],
              [
                21.5,
                87.5
              ],
              [
                22,
                72
              ],
              [
                24,
                68.5
              ],
              [
                28,
                71
              ],
              [
                34.5,
                70
              ]
            ]
          }
        ]
      },
      {
        "year": 1601,
        "title": "Fall of Asirgarh & Deccan Subahs (Khandesh/Berar)",
        "area": "3.6M km²",
        "population": "~112 Million",
        "revenue": "₹12.5 Crore Silver Rupees",
        "quote": "\"By seizing Asirgarh Fort—the Key to the Deccan—Akbar forced the Satpura gateway and established the Subahs of Khandesh and Berar.\" — Bada'uni",
        "territories": [
          {
            "name": "Mughal Empire at Akbar's Death (1605)",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                35,
                68
              ],
              [
                35.5,
                74.5
              ],
              [
                32,
                77
              ],
              [
                28,
                84
              ],
              [
                26,
                90
              ],
              [
                22.5,
                91.5
              ],
              [
                21.5,
                87.5
              ],
              [
                20.5,
                80
              ],
              [
                20,
                73.5
              ],
              [
                22,
                69.5
              ],
              [
                25,
                64
              ],
              [
                30.5,
                62
              ],
              [
                34.5,
                64.5
              ],
              [
                35,
                68
              ]
            ]
          }
        ]
      },
      {
        "year": 1686,
        "title": "Annexation of Bijapur & Golconda (Territorial Zenith)",
        "area": "4.0M km²",
        "population": "~158 Million (24% of World)",
        "revenue": "₹38.6 Crore Silver Rupees",
        "quote": "\"The Great Mughal now rules from Kabul to Jinji, commanding the greatest land army and taxation revenue on the globe.\" — François Bernier",
        "territories": [
          {
            "name": "Mughal Empire at Absolute Zenith (c. 1690)",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                35,
                68
              ],
              [
                35.5,
                74.5
              ],
              [
                32,
                77
              ],
              [
                28,
                84.5
              ],
              [
                26.5,
                90
              ],
              [
                23.5,
                92.5
              ],
              [
                21.5,
                88
              ],
              [
                17.5,
                82.5
              ],
              [
                13,
                80
              ],
              [
                11,
                79
              ],
              [
                12,
                76
              ],
              [
                15.5,
                74
              ],
              [
                19,
                73
              ],
              [
                23,
                69
              ],
              [
                26,
                64
              ],
              [
                30.5,
                62
              ],
              [
                34.5,
                64.5
              ],
              [
                35,
                68
              ]
            ]
          },
          {
            "name": "Maratha Swarajya Resistance Belt",
            "style": "independent",
            "color": "#ea580c",
            "polygon": [
              [
                19.5,
                72.8
              ],
              [
                19,
                74.5
              ],
              [
                16,
                74.5
              ],
              [
                15.5,
                73.5
              ],
              [
                19.5,
                72.8
              ]
            ]
          }
        ]
      },
      {
        "year": 1724,
        "title": "Secession of Hyderabad Subah & Rise of Autonomous Nawabs",
        "area": "1.8M km²",
        "population": "~75 Million",
        "revenue": "Collapsed; imperial center starved of provincial remittances",
        "quote": "\"Nizam-ul-Mulk left Delhi in disgust, establishing autonomous rule at Hyderabad; the empire's fiscal spine was broken.\" — Khafi Khan",
        "territories": [
          {
            "name": "Diminished Mughal North Core",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                32,
                73
              ],
              [
                29.5,
                78
              ],
              [
                26,
                82
              ],
              [
                25.5,
                76
              ],
              [
                28,
                73
              ],
              [
                32,
                73
              ]
            ]
          },
          {
            "name": "Autonomous Nizam of Hyderabad",
            "style": "vassal",
            "color": "#3b82f6",
            "polygon": [
              [
                19.5,
                76.5
              ],
              [
                19,
                81
              ],
              [
                15.5,
                80.5
              ],
              [
                16,
                76
              ],
              [
                19.5,
                76.5
              ]
            ]
          }
        ]
      },
      {
        "year": 1739,
        "title": "Nadir Shah's Sack of Delhi & Peacock Throne Plunder",
        "area": "0.5M km²",
        "population": "~22 Million",
        "revenue": "Exhausted; ₹70 Crore indemnity carried to Persia",
        "quote": "\"Nadir Shah sat in the Sunehri Masjid in Chandni Chowk with drawn sword while his Persian troops slaughtered 30,000 citizens.\" — Anand Ram Mukhlis",
        "territories": [
          {
            "name": "Walled Delhi-Agra Mughal Enclave",
            "style": "imperial",
            "color": "#15803d",
            "polygon": [
              [
                29,
                76.8
              ],
              [
                28.8,
                77.8
              ],
              [
                27.2,
                78.2
              ],
              [
                26.8,
                77.4
              ],
              [
                28.2,
                76.5
              ],
              [
                29,
                76.8
              ]
            ]
          }
        ]
      },
      {
        "year": 1857,
        "title": "Siege of Delhi & Formal Dissolution of the Mughal Empire",
        "area": "Walled City of Delhi Only",
        "population": "~150,000 (Red Fort precinct)",
        "revenue": "Nil (British pensionary)",
        "quote": "\"How unfortunate is Zafar! For his burial, not even two yards of land were granted in the lane of his beloved.\" — Bahadur Shah Zafar, Rangoon exile",
        "territories": [
          {
            "name": "Red Fort & Shahjahanabad Precinct",
            "style": "vassal",
            "color": "#15803d",
            "polygon": [
              [
                28.7,
                77.2
              ],
              [
                28.68,
                77.25
              ],
              [
                28.63,
                77.24
              ],
              [
                28.64,
                77.2
              ],
              [
                28.7,
                77.2
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "maratha-confederacy",
    "name": "Maratha Confederacy & 18th-Century Powers",
    "period": "Maratha Expansion & Regional Resurgence",
    "startYear": 1674,
    "endYear": 1818,
    "displayYear": "c. 1758 CE (Peshwa Zenith)",
    "type": "empire",
    "capital": {
      "name": "Raigad / Pune (Shaniwar Wada)",
      "coords": [
        18.52,
        73.85
      ]
    },
    "summary": "Founded by Chhatrapati Shivaji Maharaj through revolutionary guerrilla warfare (Ganimi Kawa) and hill-fort defense. Under the Peshwas (especially Baji Rao I), the Marathas expanded across central and northern India, reaching the gates of Delhi and the Indus at Attock.",
    "keyEvents": [
      "1674 CE: Chhatrapati Shivaji Maharaj coronated at Raigad Fort as independent Hindu sovereign (Chhatrapati).",
      "1737 CE: Peshwa Baji Rao I leads rapid Maratha cavalry strike to the outskirts of Delhi; defeats Mughals and Nizam.",
      "1761 CE: Bloodiest 18th-century battle: Third Battle of Panipat against Ahmad Shah Durrani of Afghanistan halts northern advance."
    ],
    "legacy": "Modernized light cavalry warfare, maritime naval fleet under Kanhoji Angre, revival of indigenous Sanskrit and Marathi statecraft.",
    "territories": [
      {
        "name": "Maratha Confederacy & Chauth Sphere",
        "style": "imperial",
        "color": "#ea580c",
        "polygon": [
          [
            31.5,
            73
          ],
          [
            29.5,
            78
          ],
          [
            26,
            84
          ],
          [
            22,
            87.5
          ],
          [
            19,
            85
          ],
          [
            15.5,
            79.5
          ],
          [
            13,
            78.5
          ],
          [
            12,
            75.5
          ],
          [
            15,
            73.5
          ],
          [
            20,
            72.5
          ],
          [
            23.5,
            70
          ],
          [
            26.5,
            72
          ],
          [
            31.5,
            73
          ]
        ]
      },
      {
        "name": "Sikh Empire of Punjab (Maharaja Ranjit Singh)",
        "style": "independent",
        "color": "#eab308",
        "polygon": [
          [
            35,
            72
          ],
          [
            34.5,
            76.5
          ],
          [
            31,
            77
          ],
          [
            30,
            74
          ],
          [
            31,
            71
          ],
          [
            34,
            71
          ],
          [
            35,
            72
          ]
        ]
      },
      {
        "name": "Kingdom of Mysore (Hyder Ali & Tipu Sultan)",
        "style": "independent",
        "color": "#10b981",
        "polygon": [
          [
            14.5,
            75
          ],
          [
            14,
            78
          ],
          [
            11,
            78
          ],
          [
            11,
            75.5
          ],
          [
            14.5,
            75
          ]
        ]
      },
      {
        "name": "Nizam of Hyderabad",
        "style": "vassal",
        "color": "#3b82f6",
        "polygon": [
          [
            19,
            77
          ],
          [
            18.5,
            81
          ],
          [
            15.5,
            80
          ],
          [
            15.5,
            76.5
          ],
          [
            19,
            77
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Raigad Fort",
        "coords": [
          18.23,
          73.44
        ],
        "desc": "Impregnable mountain capital fort perched on the Sahyadri range; site of Shivaji's 1674 coronation."
      },
      {
        "name": "Pune (Shaniwar Wada)",
        "coords": [
          18.52,
          73.85
        ],
        "desc": "Seat of the Peshwa prime ministers; heart of 18th-century Maratha military administration."
      },
      {
        "name": "Lahore (Sikh Empire)",
        "coords": [
          31.52,
          74.35
        ],
        "desc": "Capital of Maharaja Ranjit Singh; unified the twelve Sikh Misls into a formidable military state."
      },
      {
        "name": "Srirangapatna (Mysore)",
        "coords": [
          12.42,
          76.69
        ],
        "desc": "Island river-fortress capital of Hyder Ali and Tipu Sultan; pioneer of iron-cased military Mysorean rockets."
      },
      {
        "name": "Hyderabad",
        "coords": [
          17.38,
          78.48
        ],
        "desc": "Capital of Asaf Jahi Nizams; wealthiest princely territory renowned for Golconda diamonds."
      }
    ],
    "rulers": [
      {
        "name": "Chhatrapati Shivaji Maharaj",
        "years": "1674–1680",
        "note": "Founder; pioneer of naval coastal forts and Ganimi Kawa guerrilla tactics"
      },
      {
        "name": "Chhatrapati Sambhaji",
        "years": "1681–1689",
        "note": "Resisted Aurangzeb's full imperial invasion for eight years across the Deccan"
      },
      {
        "name": "Peshwa Baji Rao I",
        "years": "1720–1740",
        "note": "Undefeated general in 41 battles; pushed Maratha banner to the walls of Delhi"
      },
      {
        "name": "Maharaja Ranjit Singh",
        "years": "1801–1839",
        "note": "'Lion of Punjab'; modernized army with European generals, secured Golden Temple"
      }
    ],
    "collapseAndSuccession": {
      "year": 1761,
      "cataclysmName": "Third Battle of Panipat & The Slaughter of the Peshwas (Jan 14, 1761)",
      "coords": [
        29.39,
        76.96
      ],
      "fatalBlowDesc": "Ahmad Shah Durrani's coalition defeated the Maratha field army after a prolonged campaign and encirclement. Casualty estimates vary widely; the loss weakened the Peshwa's northern position but did not end Maratha power.",
      "successorRebirth": "Maratha authority reorganized through powerful regional houses including the Scindias, Holkars, Gaekwads and Bhonsles while the East India Company expanded through war, diplomacy and subsidiary alliances.",
      "successorEraId": "british-raj",
      "successorEraName": "British East India Company & British Raj (1757–1947 CE)",
      "fracturedTerritories": [
        {
          "name": "Fractured Maratha Warlord Fiefs (Gwalior, Indore, Baroda)",
          "style": "vassal",
          "color": "#f97316",
          "polygon": [
            [
              25,
              73
            ],
            [
              24.5,
              78
            ],
            [
              21,
              77
            ],
            [
              21.5,
              72.5
            ],
            [
              25,
              73
            ]
          ]
        },
        {
          "name": "Expanding British Bengal Presidency (Post-Buxar)",
          "style": "imperial",
          "color": "#ef4444",
          "polygon": [
            [
              26.5,
              82
            ],
            [
              26,
              89.5
            ],
            [
              21.5,
              88.5
            ],
            [
              22,
              82
            ],
            [
              26.5,
              82
            ]
          ]
        },
        {
          "name": "Kingdom of Mysore (Hyder Ali & Tipu Sultan)",
          "style": "independent",
          "color": "#10b981",
          "polygon": [
            [
              15,
              74.5
            ],
            [
              14.5,
              78
            ],
            [
              11.5,
              77.5
            ],
            [
              12,
              74.5
            ],
            [
              15,
              74.5
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "british-raj",
    "name": "Company Rule & British Crown Raj",
    "period": "Company expansion (1757–1858) and Crown rule (1858–1947)",
    "startYear": 1757,
    "endYear": 1947,
    "displayYear": "c. 1910 CE (British Crown rule)",
    "type": "empire",
    "confidence": "medium",
    "sourceIds": ["uk-parliament-company-raj", "atlas-methodology"],
    "reconstructionNote": "This broad teaching period combines two legally distinct systems: East India Company government and British Crown rule after 1858.",
    "capital": {
      "name": "Calcutta (until 1911) / New Delhi",
      "role": "Principal colonial capital; transferred from Calcutta to Delhi in 1911",
      "coords": [
        22.57,
        88.36
      ]
    },
    "summary": "From trading posts, the East India Company gained political control following the Battle of Plassey (1757). Following the 1857 Uprising, rule transferred directly to the British Crown, establishing the British Raj divided between directly ruled British Provinces and over 565 allied Princely States.",
    "keyEvents": [
      "1757 CE: Robert Clive defeats Siraj-ud-Daulah at Battle of Plassey; secures revenue rights of wealthy Bengal province.",
      "1857 CE: The uprising and rebellion spreads through Meerut, Delhi, Jhansi, Awadh and other centres; Company government ends in 1858.",
      "1947 CE: End of British rule; Partition creates independent dominions of India and Pakistan on August 14-15."
    ],
    "legacy": "Indian Railways network, telegraph, English legal and parliamentary systems, architectural blends (Indo-Saracenic), and the hard-won freedom struggle (Mahatma Gandhi, Netaji Subhas Chandra Bose, Sardar Patel).",
    "territories": [
      {
        "name": "Direct British Crown Provinces (Presidencies)",
        "style": "imperial",
        "color": "#dc2626",
        "polygon": [
          [
            34,
            71.5
          ],
          [
            32,
            75
          ],
          [
            28,
            81
          ],
          [
            26,
            88
          ],
          [
            27,
            95
          ],
          [
            24,
            94
          ],
          [
            22,
            89
          ],
          [
            18,
            84
          ],
          [
            13,
            80.2
          ],
          [
            9,
            78
          ],
          [
            10,
            76
          ],
          [
            15,
            74
          ],
          [
            19,
            72.8
          ],
          [
            22.5,
            69.5
          ],
          [
            26,
            68
          ],
          [
            31,
            70
          ],
          [
            34,
            71.5
          ]
        ]
      },
      {
        "name": "Princely States (Rajputana, Hyderabad, Mysore, Kashmir)",
        "style": "vassal",
        "color": "#fbbf24",
        "polygon": [
          [
            27.5,
            71.5
          ],
          [
            28,
            76
          ],
          [
            24.5,
            76.5
          ],
          [
            24,
            72
          ],
          [
            27.5,
            71.5
          ]
        ]
      },
      {
        "name": "Hyderabad Princely State",
        "style": "vassal",
        "color": "#fbbf24",
        "polygon": [
          [
            19.5,
            77
          ],
          [
            18.8,
            80.5
          ],
          [
            16,
            80
          ],
          [
            15.5,
            76.5
          ],
          [
            19.5,
            77
          ]
        ]
      },
      {
        "name": "Jammu & Kashmir Princely State",
        "style": "vassal",
        "color": "#fbbf24",
        "polygon": [
          [
            36.5,
            74
          ],
          [
            36,
            78
          ],
          [
            33,
            78.5
          ],
          [
            32.5,
            75
          ],
          [
            34.5,
            73.5
          ],
          [
            36.5,
            74
          ]
        ]
      }
    ],
    "sites": [
      {
        "name": "Calcutta (Kolkata)",
        "coords": [
          22.57,
          88.36
        ],
        "desc": "Capital of British India from 1772 until 1911; seat of the Governor-General at Fort William and Victoria Memorial."
      },
      {
        "name": "New Delhi (Raisina Hill)",
        "coords": [
          28.61,
          77.21
        ],
        "desc": "Inaugurated as imperial capital in 1931; designed by Edwin Lutyens and Herbert Baker."
      },
      {
        "name": "Bombay (Mumbai)",
        "coords": [
          18.92,
          72.83
        ],
        "desc": "Urbs Prima in Indis; premier commercial port, textile mill capital, and site of the Gateway of India."
      },
      {
        "name": "Madras (Chennai)",
        "coords": [
          13.08,
          80.28
        ],
        "desc": "First major British fortified coastal settlement, centered around Fort St. George founded in 1639."
      },
      {
        "name": "Meerut",
        "coords": [
          28.98,
          77.7
        ],
        "desc": "Cantonment town where sepoys broke into open revolt on May 10, 1857, triggering the nationwide uprising."
      }
    ],
    "rulers": [
      {
        "name": "Robert Clive & Warren Hastings",
        "years": "1757–1785",
        "note": "Battle of Plassey; Regulating Act of 1773 establishes first Governor-General of Bengal"
      },
      {
        "name": "Lord Dalhousie (Doctrine of Lapse)",
        "years": "1848–1856",
        "note": "Annexation of Satara, Jhansi, Awadh; introduced passenger railways and telegraphs"
      },
      {
        "name": "Revolt of 1857 / Rani of Jhansi",
        "years": "1857–1858",
        "note": "Great Rebellion; Crown assumes direct sovereignty under Queen Victoria's Proclamation"
      },
      {
        "name": "Indian National Movement & Independence",
        "years": "1885–1947",
        "note": "Founding of INC, Gandhi's Non-Cooperation and Salt March, Quit India, 1947 Freedom"
      }
    ],
    "collapseAndSuccession": {
      "year": 1947,
      "cataclysmName": "Radcliffe Line Partition & The Dissolution of the British Empire (August 15, 1947)",
      "coords": [
        31.52,
        74.35
      ],
      "fatalBlowDesc": "Exhausted by World War II, facing the 1946 Royal Indian Navy mutiny and mass civil disobedience, Britain terminated direct rule. Sir Cyril Radcliffe's hasty boundary commissions sliced Punjab and Bengal, unleashing the migration of 15 million people.",
      "successorRebirth": "August 15, 1947 birthed the sovereign, independent nations of the Republic of India and Pakistan, ending nearly two centuries of colonial rule.",
      "successorEraId": "modern-india",
      "successorEraName": "Independent Republic of India (1947 CE – Present)",
      "fracturedTerritories": [
        {
          "name": "Sovereign Republic of India",
          "style": "imperial",
          "color": "#f59e0b",
          "polygon": [
            [
              37,
              74.5
            ],
            [
              34.5,
              79
            ],
            [
              31,
              78.5
            ],
            [
              28,
              82
            ],
            [
              27,
              88
            ],
            [
              28,
              97
            ],
            [
              24,
              94.5
            ],
            [
              22,
              88
            ],
            [
              16,
              81
            ],
            [
              8.08,
              77.55
            ],
            [
              15.5,
              73.8
            ],
            [
              21,
              69.5
            ],
            [
              24.5,
              68.2
            ],
            [
              28.5,
              70
            ],
            [
              32.5,
              75
            ],
            [
              37,
              74.5
            ]
          ]
        },
        {
          "name": "Dominion of Pakistan (West & East Pakistan / Bangladesh)",
          "style": "independent",
          "color": "#10b981",
          "polygon": [
            [
              36.5,
              71.5
            ],
            [
              34,
              72
            ],
            [
              31.5,
              74.5
            ],
            [
              28.5,
              70
            ],
            [
              24,
              67.5
            ],
            [
              25,
              61.5
            ],
            [
              30,
              62
            ],
            [
              36.5,
              71.5
            ]
          ]
        }
      ]
    },
    "granularMilestones": [
      {
        "year": 1757,
        "title": "Battle of Plassey & Company Control of 24 Parganas",
        "area": "0.15M km²",
        "population": "~15 Million",
        "revenue": "£2.5 Million from Bengal treasury",
        "quote": "\"A great revolution was accomplished in Bengal without the loss of fifty Englishmen.\" — Robert Clive",
        "territories": [
          {
            "name": "EIC 24 Parganas & Calcutta Factory",
            "style": "imperial",
            "color": "#ef4444",
            "polygon": [
              [
                24,
                87.5
              ],
              [
                23.5,
                89
              ],
              [
                21.8,
                88.5
              ],
              [
                22.2,
                87
              ],
              [
                24,
                87.5
              ]
            ]
          }
        ]
      },
      {
        "year": 1765,
        "title": "Treaty of Allahabad & Acquisition of the Diwani (Tax Rights)",
        "area": "0.45M km²",
        "population": "~30 Million",
        "revenue": "£3.3 Million annual civil tax from Bengal, Bihar, Orissa",
        "quote": "\"The Company has now become the Sovereign of a rich and potent kingdom.\" — Clive to the EIC Court of Directors",
        "territories": [
          {
            "name": "EIC Bengal Presidency Diwani (Bengal, Bihar, Orissa)",
            "style": "imperial",
            "color": "#ef4444",
            "polygon": [
              [
                26.5,
                82.5
              ],
              [
                26,
                89.5
              ],
              [
                21.5,
                88.5
              ],
              [
                20,
                85.5
              ],
              [
                21.5,
                83
              ],
              [
                24.5,
                82
              ],
              [
                26.5,
                82.5
              ]
            ]
          }
        ]
      },
      {
        "year": 1799,
        "title": "Fall of Seringapatam & Annexation of Tipu's Mysore",
        "area": "1.2M km²",
        "population": "~65 Million",
        "revenue": "£8.5 Million",
        "quote": "\"Better to live one day as a tiger than a thousand years as a sheep.\" — Tipu Sultan, killed defending Water Gate",
        "territories": [
          {
            "name": "Company Madras & Bengal Presidencies",
            "style": "imperial",
            "color": "#ef4444",
            "polygon": [
              [
                26.5,
                82.5
              ],
              [
                26,
                89.5
              ],
              [
                21.5,
                88.5
              ],
              [
                16,
                81
              ],
              [
                11,
                79.5
              ],
              [
                12,
                76
              ],
              [
                15.5,
                74
              ],
              [
                20,
                84
              ],
              [
                26.5,
                82.5
              ]
            ]
          }
        ]
      },
      {
        "year": 1818,
        "title": "Fall of the Peshwa & Annexation of Maratha Heartland (Bombay Presidency)",
        "area": "2.2M km²",
        "population": "~120 Million",
        "revenue": "£14.2 Million",
        "quote": "\"The surrender of Peshwa Baji Rao II dissolved the Maratha Empire; British paramountcy across central India is complete.\" — Mountstuart Elphinstone",
        "territories": [
          {
            "name": "EIC Dominions across Bengal, Madras, and Bombay",
            "style": "imperial",
            "color": "#ef4444",
            "polygon": [
              [
                28,
                76
              ],
              [
                26,
                89.5
              ],
              [
                21.5,
                88.5
              ],
              [
                16,
                81
              ],
              [
                8.5,
                77.5
              ],
              [
                15.5,
                73.8
              ],
              [
                20.5,
                72.8
              ],
              [
                24,
                72
              ],
              [
                28,
                76
              ]
            ]
          }
        ]
      },
      {
        "year": 1858,
        "title": "Queen Victoria's Proclamation & Inauguration of the Crown Raj",
        "area": "4.9M km²",
        "population": "~310 Million",
        "revenue": "£42.5 Million",
        "quote": "\"We hold Ourselves bound to the Natives of Our Indian Territories by the same obligations of Duty which bind Us to all Our other Subjects.\" — Queen Victoria",
        "territories": [
          {
            "name": "Directly Administered British Provinces (Two-Thirds of India)",
            "style": "imperial",
            "color": "#ef4444",
            "polygon": [
              [
                34.5,
                71.5
              ],
              [
                32,
                76
              ],
              [
                28,
                82
              ],
              [
                26,
                92
              ],
              [
                22,
                88.5
              ],
              [
                16,
                81
              ],
              [
                8.08,
                77.55
              ],
              [
                15.5,
                73.8
              ],
              [
                21,
                72.5
              ],
              [
                24.5,
                67.5
              ],
              [
                30,
                70
              ],
              [
                34.5,
                71.5
              ]
            ]
          },
          {
            "name": "565 Princely States under British Paramountcy",
            "style": "vassal",
            "color": "#f59e0b",
            "polygon": [
              [
                27,
                70.5
              ],
              [
                27.5,
                76
              ],
              [
                24,
                75
              ],
              [
                24.5,
                70
              ],
              [
                27,
                70.5
              ]
            ]
          }
        ]
      },
      {
        "year": 1947,
        "title": "Partition of India & Independence (August 15, 1947)",
        "area": "Divided (India 3.28M km², Pakistan 0.88M km²)",
        "population": "India ~340M, Pakistan ~75M",
        "revenue": "Sovereign National Treasuries Established",
        "quote": "\"At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.\" — Jawaharlal Nehru, Tryst with Destiny",
        "territories": [
          {
            "name": "Sovereign Republic of India",
            "style": "imperial",
            "color": "#f59e0b",
            "polygon": [
              [
                37,
                74.5
              ],
              [
                34.5,
                79
              ],
              [
                31,
                78.5
              ],
              [
                28,
                82
              ],
              [
                27,
                88
              ],
              [
                28,
                97
              ],
              [
                24,
                94.5
              ],
              [
                22,
                88
              ],
              [
                16,
                81
              ],
              [
                8.08,
                77.55
              ],
              [
                15.5,
                73.8
              ],
              [
                21,
                69.5
              ],
              [
                24.5,
                68.2
              ],
              [
                28.5,
                70
              ],
              [
                32.5,
                75
              ],
              [
                37,
                74.5
              ]
            ]
          },
          {
            "name": "Dominion of Pakistan (West & East Pakistan / Bangladesh)",
            "style": "independent",
            "color": "#10b981",
            "polygon": [
              [
                36.5,
                71.5
              ],
              [
                34,
                72
              ],
              [
                31.5,
                74.5
              ],
              [
                28.5,
                70
              ],
              [
                24,
                67.5
              ],
              [
                25,
                61.5
              ],
              [
                30,
                62
              ],
              [
                36.5,
                71.5
              ]
            ]
          }
        ]
      }
    ]
  }
];
