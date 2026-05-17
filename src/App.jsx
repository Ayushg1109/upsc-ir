import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const rawData = [
  {
    question: "Under the newly frameworked 'U.S.-India COMPACT' initiative, which two defense platforms are specifically slated for co-production arrangements?",
    options: [
      "Predator Drones and M777 Howitzers",
      "Javelin Anti-Tank Guided Missiles and Stryker Infantry Combat Vehicles",
      "Apache Helicopters and MH-60R Romeo Multi-Role Helicopters",
      "Sig Sauer Rifles and K9 Vajra Howitzers"
    ],
    answer: "Javelin Anti-Tank Guided Missiles and Stryker Infantry Combat Vehicles"
  },
  {
    question: "The 'Mission 500' initiative announced between India and the United States aims to expand total bilateral trade to $500 billion by which target year?",
    options: ["2028", "2030", "2032", "2035"],
    answer: "2030"
  },
  {
    question: "Which country became the first OECD member nation to sign a Bilateral Investment Agreement (BIA) with India?",
    options: ["France", "Japan", "Israel", "New Zealand"],
    answer: "Israel"
  },
  {
    question: "Under the upcoming India-New Zealand Free Trade Agreement (FTA) scheduled to be signed in H1 2026, what percentage of product lines will India offer concessions on?",
    options: ["~50%", "~70%", "~95%", "100%"],
    answer: "~70%"
  },
  {
    question: "Regarding the World Trade Organisation (WTO), China has recently announced a major operational shift. What is its new stance on Special and Differential Treatment (SDT)?",
    options: [
      "It will completely forfeit its developing country status and forgo SDT.",
      "It will retain its developing country status but forgo requesting SDT in future negotiations.",
      "It will demand enhanced SDT clauses exclusively for high-tech sectors.",
      "It will form a coalition with India to block non-SDT trade routes."
    ],
    answer: "It will retain its developing country status but forgo requesting SDT in future negotiations."
  },
  {
    question: "Which of the following nations officially joined BRICS as a full member during the 17th BRICS Summit held in Rio de Janeiro, Brazil?",
    options: ["Belarus", "Indonesia", "Malaysia", "Vietnam"],
    answer: "Indonesia"
  },
  {
    question: "Following the historic withdrawal of Niger, Mali, and Burkina Faso, how many member states are left in the Economic Community of West African States (ECOWAS)?",
    options: ["10", "12", "15", "18"],
    answer: "12"
  },
  {
    question: "The 'BODHI' initiative, launched during the 6th BIMSTEC summit in Bangkok, is primary designed to focus on which area?",
    options: [
      "Deep-sea mineral exploration and resource processing blueprints",
      "Organised development of human resource infrastructure by training 300 youth in India annually",
      "Unified naval patrolling to counter maritime piracy in the Malacca Strait",
      "Cross-border digital payment integration via localized UPI networks"
    ],
    answer: "Organised development of human resource infrastructure by training 300 youth in India annually"
  },
  {
    question: "The strategic initiative known as 'Pax Silica', launched by the United States to build a secure, innovation-driven silicon supply chain, notably excludes which country as of late 2025?",
    options: ["Singapore", "Netherlands", "India", "Australia"],
    answer: "India"
  },
  {
    question: "The 'Baku to Belem Declaration', a prominent finance mobilization framework seen in recent climate negotiations, aims to mobilize how much capital per year by 2035 for developing countries?",
    options: ["$500 billion", "$1.3 trillion", "$2.5 trillion", "$4.0 trillion"],
    answer: "$1.3 trillion"
  },
  {
    question: "India recently announced the suspension and holding 'in abeyance' of a major historical water-sharing pact with Pakistan. Which treaty is this?",
    options: [
      "Sir Creek Maritime Boundary Accord 1968",
      "Indus Waters Treaty of 1960",
      "Salal Hydroelectric Allocation Agreement 1978",
      "Baglihar Dam Water-Sharing Protocol"
    ],
    answer: "Indus Waters Treaty of 1960"
  },
  {
    question: "India has officially withdrawn all its personnel and equipment from the Ayni airbase. In which country is this military asset—previously India's only full-fledged overseas military base—located?",
    options: ["Kyrgyzstan", "Tajikistan", "Uzbekistan", "Armenia"],
    answer: "Tajikistan"
  },
  {
    question: "The 'One-In, One-Out' migration scheme, which recently witnessed its first deportation of an Indian national, is a bilateral agreement signed between which two entities?",
    options: [
      "The United Kingdom and India",
      "The United Kingdom and France",
      "France and India",
      "The United States and Mexico"
    ],
    answer: "The United Kingdom and France"
  },
  {
    question: "Which sovereign state became the first country in the world to formally recognize Somaliland as an independent nation?",
    options: ["India", "United States", "Israel", "United Kingdom"],
    answer: "Israel"
  },
  {
    question: "The biogeographical boundary running through Indonesia between Bali and Lombok, separating the unique ecozones of Asia and Australasia, is known as the:",
    options: ["Weber Line", "Wallace Line", "Anegada Passage", "Netzarim Axis"],
    answer: "Wallace Line"
  },
  {
    question: "India recently announced that it will play host to the 18th BRICS Summit. In which year is India slated to host this summit?",
    options: ["2026", "2027", "2028", "2029"],
    answer: "2026"
  },
  {
    question: "The 'Kananaskis Wildfire Charter', which aligns with global commitments to reverse deforestation and land degradation by 2030, was endorsed by India during its participation as an outreach country in the summit of which grouping?",
    options: ["G20 South Africa", "51st G7 Summit in Canada", "25th SCO Summit in China", "UN Security Council High-Level Segment"],
    answer: "51st G7 Summit in Canada"
  },
  {
    question: "The 'Mission 300' initiative, highlighted during global summits to scale up electrification access for 300 million people in Sub-Saharan Africa by 2030, is spearheaded by which two institutions?",
    options: [
      "New Development Bank and Asian Infrastructure Investment Bank",
      "World Bank and African Development Bank",
      "International Monetary Fund and USAID",
      "European Union InvestAI and United Nations Development Programme"
    ],
    answer: "World Bank and African Development Bank"
  },
  {
    question: "The indigenous, short-to-medium-range surface-to-air defense system designed by DRDO and produced by BDL that was deployed in 'Op Sindoor' to provide 360-degree protection against cruise missiles is:",
    options: ["S-400 Triumf", "Barak-8 ER", "AKASH", "Prithvi Air Defence"],
    answer: "AKASH"
  },
  {
    question: "Consider the upcoming multilateral defense exercises scheduled for late 2025. Exercise Malabar-2025 involving India, the US, Australia, and Japan is set to take place at which specific strategic island location?",
    options: ["Diego Garcia", "Guam", "Sir Bani Yas Island", "New Caledonia"],
    answer: "Guam"
  },
  {
    question: "What does the acronym COMPACT stand for in the context of the new U.S.-India strategic initiative?",
    options: [
      "Catalyzing Opportunities for Military Partnership, Accelerated Commerce & Technology",
      "Cooperative Organization for Maritime Peace, Advanced Cybersecurity & Trade",
      "Coalition of Military Producers for Advanced Combat Technology",
      "Consortium for Operational Management, Partnership, and Commercial Trade"
    ],
    answer: "Catalyzing Opportunities for Military Partnership, Accelerated Commerce & Technology"
  },
  {
    question: "The U.S. and India plan to sign a new framework for their strategic relationship. What is the designated timespan for this new framework?",
    options: ["Five-year Framework", "Ten-year Framework", "Fifteen-year Framework", "Twenty-year Framework"],
    answer: "Ten-year Framework"
  },
  {
    question: "Which new industrial initiative was announced to scale industry partnerships and production specifically within the Indo-Pacific region?",
    options: [
      "Indo-Pacific Technology Alliance (IPTA)",
      "Autonomous Systems Industry Alliance (ASIA)",
      "Strategic Production Initiative (SPI)",
      "Advanced Systems Partnership (ASP)"
    ],
    answer: "Autonomous Systems Industry Alliance (ASIA)"
  },
  {
    question: "What is the primary objective of the newly launched U.S.-India 'Strategic Mineral Recovery initiative'?",
    options: [
      "To mine gold reserves in the Indian Ocean seabed",
      "To recover and process critical minerals",
      "To recycle ocean-bound microplastics",
      "To explore copper deposits in Central Asia"
    ],
    answer: "To recover and process critical minerals"
  },
  {
    question: "During his visit to France, Prime Minister Narendra Modi co-chaired the AI Action Summit alongside which world leader?",
    options: ["Olaf Scholz", "Emmanuel Macron", "Keir Starmer", "Giorgia Meloni"],
    answer: "Emmanuel Macron"
  },
  {
    question: "What is the official name of the defense startup initiative launched between India and France to foster excellence?",
    options: ["FRIND-X", "IND-FRA Start", "DEFEX-FI", "FRAN-IND Defence"],
    answer: "FRIND-X"
  },
  {
    question: "Which major international body launched 'InvestAI', a €200 billion digital and artificial intelligence financial initiative?",
    options: ["The United Nations", "The European Union", "The G7 Nations", "The World Bank Group"],
    answer: "The European Union"
  },
  {
    question: "Recent high-level diplomatic milestones marked which anniversary of the Declaration on Strategic Partnership between India and Russia?",
    options: ["15th anniversary", "20th anniversary", "25th anniversary", "30th anniversary"],
    answer: "25th anniversary"
  },
  {
    question: "Russia explicitly provides lifetime cycle support for operating which critical Indian critical infrastructure asset?",
    options: [
      "Kudankulam Nuclear Power Plant (KKNPP)",
      "Tarapur Atomic Power Station",
      "Chabahar Port Development Project",
      "Vikram Sarabhai Space Centre"
    ],
    answer: "Kudankulam Nuclear Power Plant (KKNPP)"
  },
  {
    question: "During the visit of Mauritius PM Navinchandra Ramgoolam to Varanasi, India announced a Special Economic Package of what value?",
    options: ["USD 350 million", "USD 500 million", "USD 680 million", "USD 1 billion"],
    answer: "USD 680 million"
  },
  {
    question: "Which of the following domains is NOT explicitly covered under India's USD 680 million Special Economic Package to Mauritius?",
    options: ["Health and Education", "Infrastructure", "Maritime security", "Space exploration data sharing"],
    answer: "Space exploration data sharing"
  },
  {
    question: "According to FDI data for the financial year 2023-24, where does Mauritius rank as a source of Foreign Direct Investment into India?",
    options: ["Largest source", "2nd largest source", "3rd largest source", "5th largest source"],
    answer: "2nd largest source"
  },
  {
    question: "Which country stands as the largest source of Foreign Direct Investment (FDI) into India for FY 2023-24, immediately ahead of Mauritius?",
    options: ["United States", "Singapore", "United Arab UAE", "Cayman Islands"],
    answer: "Singapore"
  },
  {
    question: "What historical significance does the India-Mauritius CECPA hold for Indian trade diplomacy?",
    options: [
      "It is India's first-ever free trade pact globally.",
      "It is the first trade agreement signed by India with an African country.",
      "It completely eliminates corporate tax between both signatories.",
      "It is India's largest trading bloc commitment in Asia."
    ],
    answer: "It is the first trade agreement signed by India with an African country."
  },
  {
    question: "The official visit of the Indian Prime Minister to Ghana marks a major strategic shift, being the first visit to West Africa by an Indian PM in over how long?",
    options: ["One decade", "Two decades", "Three decades", "Four decades"],
    answer: "Three decades"
  },
  {
    question: "India signed a Memorandum of Understanding (MoU) with which African nation to formally introduce its UPI-based digital payment system?",
    options: ["Ghana", "Namibia", "Nigeria", "Uganda"],
    answer: "Namibia"
  },
  {
    question: "Prime Minister Narendra Modi was conferred with 'Sri Lanka Mitra Vibhushana'. What is the status of this award?",
    options: [
      "Sri Lanka's highest civilian honour",
      "An honorary military rank award",
      "A maritime environmental leadership award",
      "A SAARC regional integration honor"
    ],
    answer: "Sri Lanka's highest civilian honour"
  },
  {
    question: "The India-UK Comprehensive Economic and Trade Agreement (CETA) aims to push total bilateral trade past which target figure by 2030?",
    options: ["USD 50 billion", "USD 75 billion", "USD 100 billion", "USD 150 billion"],
    answer: "USD 100 billion"
  },
  {
    question: "Under the provisions of the India-UK CETA, tariffs are eliminated on what percentage of India's exports to the United Kingdom?",
    options: ["75%", "85%", "95%", "99%"],
    answer: "99%"
  },
  {
    question: "The upcoming India-New Zealand FTA slated for signature in H1 2026 aims to scale bilateral trade to USD 5 billion within what timeframe?",
    options: ["Three years", "Five years", "Seven years", "Ten years"],
    answer: "Five years"
  },
  {
    question: "While India offers partial concessions, New Zealand has agreed to eliminate duties on what percentage of Indian exports under their upcoming trade pact?",
    options: ["70%", "85%", "95%", "100%"],
    answer: "100%"
  },
  {
    question: "India and which Middle Eastern nation officially upgraded their bilateral relationship status to a 'strategic partnership' recently?",
    options: ["Oman", "Qatar", "Saudi Arabia", "United Arab Emirates"],
    answer: "Qatar"
  },
  {
    question: "India and Qatar have agreed to scale up economic ties with an objective to double bilateral trade to $28 billion within what timeframe?",
    options: ["Three years", "Five years", "Eight years", "Ten years"],
    answer: "Five years"
  },
  {
    question: "What is India's primary import dependency on Qatar, with Qatar serving as the largest supplier providing over 40% of total imports?",
    options: ["Crude Petroleum", "Liquefied Natural Gas (LNG)", "Strategic Fertilizers", "Polished Diamonds"],
    answer: "Liquefied Natural Gas (LNG)"
  },
  {
    question: "Apart from Middle Eastern partners, India has upgraded its bilateral relations to a 'Strategic Partnership' with which Southeast Asian country?",
    options: ["Vietnam", "Thailand", "Indonesia", "Malaysia"],
    answer: "Thailand"
  },
  {
    question: "India and Kyrgyzstan exchanged instruments of ratification for a new treaty promoting and protecting investor interests. What is the name of this treaty type?",
    options: [
      "Bilateral Investment Treaty (BIT)",
      "Comprehensive Economic Partnership Agreement (CEPA)",
      "Double Taxation Avoidance Agreement (DTAA)",
      "Strategic Commercial Charter (SCC)"
    ],
    answer: "Bilateral Investment Treaty (BIT)"
  },
  {
    question: "The newly ratified India-Kyrgyzstan Bilateral Investment Treaty replaces an older historical agreement that was originally enforced in which year?",
    options: ["12th May 1995", "12th May 2000", "12th May 2005", "12th May 2010"],
    answer: "12th May 2000"
  },
  {
    question: "Where was the 6th BIMSTEC Summit convened?",
    options: ["New Delhi, India", "Dhaka, Bangladesh", "Bangkok, Thailand", "Colombo, Sri Lanka"],
    answer: "Bangkok, Thailand"
  },
  {
    question: "What was the official theme designated for the 6th BIMSTEC Summit held in Thailand?",
    options: [
      "BIMSTEC: Prosperous, Resilient and Open",
      "Towards a Peaceful and Sustainable Bay of Bengal",
      "Collective Security and Connectivity Matrix",
      "Youth as a Bridge for Economic Transformation"
    ],
    answer: "BIMSTEC: Prosperous, Resilient and Open"
  },
  {
    question: "Which landmark maritime agreement was officially signed during the 6th BIMSTEC Summit?",
    options: [
      "BIMSTEC Blue Economy Charter",
      "BIMSTEC Maritime Transport Agreement",
      "Bay of Bengal Naval Coordination Pact",
      "BIMSTEC Ecological Transit Protocol"
    ],
    answer: "BIMSTEC Maritime Transport Agreement"
  },
  {
    question: "India will step up as host for a major regional multi-sport event under the BIMSTEC framework. In which year will India host the first BIMSTEC Games?",
    options: ["2026", "2027", "2028", "2030"],
    answer: "2027"
  },
  {
    question: "Which two specific cultural and athletic events is India hosting under the BIMSTEC banner this year?",
    options: [
      "BIMSTEC Youth Football Cup and Folk Dance Conclave",
      "BIMSTEC Athletics Meet and Traditional Music Festival",
      "Bay of Bengal Sailing Regatta and Food Festival",
      "BIMSTEC Yoga Championship and Heritage Exhibition"
    ],
    answer: "BIMSTEC Athletics Meet and Traditional Music Festival"
  },
  {
    question: "US President Donald Trump announced a 90-day freeze on foreign aid, halting programs worldwide for which prominent development agency?",
    options: ["US Peace Corps", "USAID", "Millennium Challenge Corporation", "US International Development Finance Corporation"],
    answer: "USAID"
  },
  {
    question: "What is the primary core mandate of the United States Agency for International Development (USAID)?",
    options: [
      "Administering civilian foreign aid and development assistance",
      "Managing overseas military deployments and arms transfers",
      "Enforcing international financial sanctions",
      "Coordinating cyber intelligence sharing with NATO allies"
    ],
    answer: "Administering civilian foreign aid and development assistance"
  },
  {
    question: "What are the core operational benefits provided to developing countries under the WTO's Special and Differential Treatment (SDT) clauses?",
    options: [
      "Complete immunity from anti-dumping duties and trade investigations",
      "Longer transition periods, flexibility in tariff commitments, and preferential treatment",
      "Permanent exemptions from intellectual property protection laws",
      "Direct financial subsidies from developed countries to boost manufacturing"
    ],
    answer: "Longer transition periods, flexibility in tariff commitments, and preferential treatment"
  },
  {
    question: "What impact does India's official stance on Special and Differential Treatment (SDT) have in global trade negotiations?",
    options: [
      "India has permanently forfeited SDT clauses.",
      "India itself explicitly claims SDT status to safeguard its industries.",
      "India opposes SDT access for all Asian economies.",
      "India only allows SDT applications in agricultural sectors."
    ],
    answer: "India itself explicitly claims SDT status to safeguard its industries."
  },
  {
    question: "Prime Minister Narendra Modi signed the Rio de Janeiro Declaration during his participation in which global event?",
    options: ["17th BRICS Summit", "G20 Summit Brazil", "UN Climate Change Conference", "UN80 General Assembly Session"],
    answer: "17th BRICS Summit"
  },
  {
    question: "What was the official guiding theme for the 17th BRICS Summit held in Rio de Janeiro?",
    options: [
      "Fostering Inclusive Economic Integration for Global Growth",
      "Strengthening Global South Cooperation for More Inclusive and Sustainable Governance",
      "Multilateral Reform in a Fragmented Geopolitical Order",
      "Sustainable Infrastructure and Financial De-dollarization"
    ],
    answer: "Strengthening Global South Cooperation for More Inclusive and Sustainable Governance"
  },
  {
    question: "How many countries were formally welcomed into the BRICS fold specifically as 'partner countries' during the 17th Summit?",
    options: ["5", "8", "10", "12"],
    answer: "10"
  },
  {
    question: "Which of the following list of nations is NOT explicitly included in the group of newly inducted BRICS partner countries?",
    options: ["Belarus and Bolivia", "Cuba and Nigeria", "Vietnam and Uganda", "India and South Africa"],
    answer: "India and South Africa"
  },
  {
    question: "US President Donald Trump signed an executive order withdrawing the U.S. from which prominent United Nations specialized agency?",
    options: ["UNESCO", "World Health Organization (WHO)", "UNCTAD", "UNIDO"],
    answer: "World Health Organization (WHO)"
  },
  {
    question: "India recently secured a seat on the UN Committee of Experts on Big Data and Data Science for Official Statistics. What is the short acronym for this body?",
    options: ["UN-BDDS", "UN-CEBD", "UN-STAT", "UN-SOBD"],
    answer: "UN-CEBD"
  },
  {
    question: "In which year was the UN Committee of Experts on Big Data and Data Science for Official Statistics (UN-CEBD) originally established?",
    options: ["2010", "2014", "2018", "2020"],
    answer: "2014"
  },
  {
    question: "What is the primary core mandate of the UN-CEBD specialized statistical platform?",
    options: [
      "To monitor global carbon emissions using real-time satellite imagery",
      "To develop global statistical systems via the use of Big Data and data science",
      "To track illicit cryptocurrency flows across international borders",
      "To compile global demographic tables exclusively for census data"
    ],
    answer: "To develop global statistical systems via the use of Big Data and data science"
  },
  {
    question: "The first-ever BIMSTEC Youth Summit held in Gandhinagar, Gujarat was organized by the Ministry of Youth Affairs & Sports alongside which other ministry?",
    options: ["Ministry of Home Affairs", "Ministry of External Affairs", "Ministry of Culture", "Ministry of Education"],
    answer: "Ministry of External Affairs"
  },
  {
    question: "Which industrial organization acted as the official 'knowledge partner' for the inaugural BIMSTEC Youth Summit 2025?",
    options: [
      "FICCI",
      "ASSOCHAM",
      "Confederation of Indian Industry's Young Indians (CII YI)",
      "NASSCOM"
    ],
    answer: "Confederation of Indian Industry's Young Indians (CII YI)"
  },
  {
    question: "What was the central coordinating theme chosen for the inaugural BIMSTEC Youth Summit 2025?",
    options: [
      "Youth as a bridge for intra-BIMSTEC exchange",
      "Digital Transformation and Innovation Horizons",
      "Bay of Bengal Leadership Matrix",
      "Shaping Sustainable Economies via Youth Integration"
    ],
    answer: "Youth as a bridge for intra-BIMSTEC exchange"
  },
  {
    question: "The Economic Community of West African States (ECOWAS) was originally established in 1975 through the signing of which historic treaty?",
    options: ["Treaty of Abuja", "Treaty of Lagos", "Treaty of Dakar", "Treaty of Niamey"],
    answer: "Treaty of Lagos"
  },
  {
    question: "Where is the permanent institutional headquarters of the Economic Community of West African States (ECOWAS) located?",
    options: ["Accra, Ghana", "Abuja, Nigeria", "Bamako, Mali", "Ouagadougou, Burkina Faso"],
    answer: "Abuja, Nigeria"
  },
  {
    question: "Angola took a major step regarding its energy sector alliance membership. What did it execute in 2024?",
    options: [
      "It became the absolute rotational head of OPEC.",
      "It withdrew its membership from OPEC.",
      "It proposed the creation of an African-exclusive oil cartel.",
      "It merged its state oil company with OPEC+ infrastructure."
    ],
    answer: "It withdrew its membership from OPEC."
  },
  {
    question: "In which year was the original Organization of the Petroleum Exporting Countries (OPEC) core coalition established?",
    options: ["1955", "1960", "1965", "1973"],
    answer: "1960"
  },
  {
    question: "Apart from Venezuela, Saudi Arabia, and Iran, which of the following selections correctly identifies other historic members of OPEC established since 1960?",
    options: [
      "Brazil, Mexico, and Russia",
      "Algeria, Equatorial Guinea, Gabon, Iraq, Kuwait, Libya, Nigeria, and UAE",
      "Azerbaijan, Bahrain, Brunei, and Oman",
      "Angola, South Sudan, Sudan, and Malaysia"
    ],
    answer: "Algeria, Equatorial Guinea, Gabon, Iraq, Kuwait, Libya, Nigeria, and UAE"
  },
  {
    question: "India was recently elected to a key leadership position within the International Organization of Aids to Marine Navigation (IALA). Where was this election held?",
    options: ["Saint-Germain-en-Laye, France", "Singapore", "Muscat, Oman", "Kuala Lumpur, Malaysia"],
    answer: "Singapore"
  },
  {
    question: "Where is the permanent administrative headquarters of the International Organization of Aids to Marine Navigation (IALA) located?",
    options: ["Geneva, Switzerland", "Singapore", "Saint-Germain-en-Laye, France", "London, United Kingdom"],
    answer: "Saint-Germain-en-Laye, France"
  },
  {
    question: "What institutional transition did IALA undergo to enhance its global authority in shaping safe and efficient navigation standards?",
    options: [
      "It transformed from a United Nations organ into an independent corporation.",
      "It transitioned from a Non-Governmental Organization (NGO) into an Intergovernmental Organization (IGO).",
      "It merged completely with the International Maritime Organization (IMO).",
      "It dissolved its civilian charter to become a specialized naval military command."
    ],
    answer: "It transitioned from a Non-Governmental Organization (NGO) into an Intergovernmental Organization (IGO)."
  },
  {
    question: "India is co-hosting the 8th Indian Ocean Conference (IOC). Which two other nations are partnering as co-hosts?",
    options: ["Sri Lanka and Maldives", "Singapore and Oman", "Mauritius and Seychelles", "Thailand and Indonesia"],
    answer: "Singapore and Oman"
  },
  {
    question: "Where is the exact structural venue for the 8th Indian Ocean Conference (IOC) being held?",
    options: ["Changi, Singapore", "Muscat, Oman", "Colombo, Sri Lanka", "Varanasi, India"],
    answer: "Muscat, Oman"
  },
  {
    question: "What is the official central theme chosen for the 8th Indian Ocean Conference (IOC)?",
    options: [
      "Voyages to New Horizons of Maritime Partnership",
      "Securing the Blue Economy for Future Generations",
      "Strategic Maritime Connectivity Frameworks",
      "Cooperative Safety Matrix in the Indian Ocean"
    ],
    answer: "Voyages to New Horizons of Maritime Partnership"
  },
  {
    question: "Which institution originally started the Indian Ocean Conference (IOC) initiative back in 2016 in Singapore?",
    options: ["Ministry of External Affairs, India", "India Foundation", "Observer Research Foundation", "BIMSTEC Secretariat"],
    answer: "India Foundation"
  },
  {
    question: "The Raksha Mantri of India recently attended the 12th ASEAN Defence Ministers' Meeting - Plus (ADMM-Plus). Where was this key security summit hosted?",
    options: ["Hanoi, Vietnam", "Jakarta, Indonesia", "Kuala Lumpur, Malaysia", "Bangkok, Thailand"],
    answer: "Kuala Lumpur, Malaysia"
  },
  {
    question: "In which historical year did India formally become a 'Dialogue Partner' of the Association of Southeast Asian Nations (ASEAN)?",
    options: ["1990", "1992", "1995", "2000"],
    answer: "1992"
  },
  {
    question: "Where was the historic inaugural session of the ASEAN Defence Ministers' Meeting - Plus (ADMM-Plus) officially convened on October 12, 2010?",
    options: ["Kuala Lumpur, Malaysia", "Singapore", "Hanoi, Vietnam", "Manila, Philippines"],
    answer: "Hanoi, Vietnam"
  },
  {
    question: "The 24th Indian Ocean Rim Association (IORA) Meeting of the Council of Ministers was hosted under the leadership of which country acting as the IORA Chair?",
    options: ["India", "Oman", "Sri Lanka", "Mauritius"],
    answer: "Sri Lanka"
  },
  {
    question: "What is the designated theme for the 24th Indian Ocean Rim Association (IORA) ministerial meeting?",
    options: [
      "Sustainable Indian Ocean for future Generation",
      "Maritime Safety Horizons and Blue Trade Channels",
      "Troika Integration for Climate Resilient Oceans",
      "Colombo Framework for Shared Prosperity"
    ],
    answer: "Sustainable Indian Ocean for future Generation"
  },
  {
    question: "What is India's current institutional role within IORA, and what responsibilities will it assume for the 2025-2027 term?",
    options: [
      "It is a Dialogue Partner and will assume permanent observer status.",
      "It is currently the Vice-Chair and part of the Troika, and will assume the Chairship for 2025-2027.",
      "It is the standing Chair and will transition to the Secretariat lead.",
      "It is a general member and will step up as the exclusive Maritime Security Head."
    ],
    answer: "It is currently the Vice-Chair and part of the Troika, and will assume the Chairship for 2025-2027."
  },
  {
    question: "Which landmark political communique was formally adopted at the conclusion of the 24th IORA Meeting of the Council of Ministers?",
    options: ["Doha Political Declaration", "Colombo Communique", "Tianjin Declaration", "Rio de Janeiro Accord"],
    answer: "Colombo Communique"
  },
  {
    question: "The Philippines is actively working to expand an informal regional security coalition known as 'The Squad'. Which two nations is it seeking to include?",
    options: ["India and South Korea", "Australia and Japan", "United States and India", "Vietnam and New Zealand"],
    answer: "India and South Korea"
  },
  {
    question: "Which four nations constitute the core members of the existing informal security coalition known as 'The Squad'?",
    options: [
      "United States, India, Japan, and Australia",
      "United States, Japan, Australia, and Philippines",
      "United States, United Kingdom, Australia, and Canada",
      "Japan, South Korea, Philippines, and Australia"
    ],
    answer: "United States, Japan, Australia, and Philippines"
  },
  {
    question: "Where was the high-level United Nations Peacekeeping Ministerial 2025 session officially concluded?",
    options: ["Geneva, Switzerland", "New York, USA", "Berlin, Germany", "Jakarta, Indonesia"],
    answer: "Berlin, Germany"
  },
  {
    question: "India recently assumed the Chairmanship of the Asian Productivity Organization (APO) at its 67th Governing Body Meeting. Where was this session held?",
    options: ["Tokyo, Japan", "New Delhi, India", "Jakarta, Indonesia", "Bangkok, Thailand"],
    answer: "Jakarta, Indonesia"
  },
  {
    question: "Where is the permanent secretariat and institutional base of the intergovernmental Asian Productivity Organization (APO) located?",
    options: ["Jakarta, Indonesia", "Tokyo, Japan", "Manila, Philippines", "Singapore"],
    answer: "Tokyo, Japan"
  },
  {
    question: "In which year was the Asian Productivity Organization (APO) originally established to promote productivity enhancement across the Asia-Pacific region?",
    options: ["1951", "1961", "1971", "1981"],
    answer: "1961"
  },
  {
    question: "Which five countries were newly elected to serve as non-permanent members on the United Nations Security Council (UNSC) for their respective upcoming terms?",
    options: [
      "India, Brazil, Germany, Japan, and South Africa",
      "Bahrain, Colombia, the Democratic Republic of Congo, Latvia, and Liberia",
      "Qatar, Egypt, Indonesia, Ghana, and Iceland",
      "Zambia, Mauritius, Tajikistan, Belarus, and Cuba"
    ],
    answer: "Bahrain, Colombia, the Democratic Republic of Congo, Latvia, and Liberia"
  },
  {
    question: "India has been successfully elected as a member of the UN Economic and Social Council (ECOSOC). What is the exact designated period for India's term?",
    options: ["2025-27", "2026-28", "2027-29", "2025-30"],
    answer: "2026-28"
  },
  {
    question: "What is the structural composition of the UN Economic and Social Council (ECOSOC) regarding member allocation and election frequency?",
    options: [
      "Consists of 30 members, 10 elected each year for a three-year term",
      "Consists of 54 members, 18 elected each year for a three-year term",
      "Consists of 15 members, 5 elected each year for a two-year term",
      "Consists of 100 members, 25 elected each year for a four-year term"
    ],
    answer: "Consists of 54 members, 18 elected each year for a three-year term"
  },
  {
    question: "China has officially launched a new international legal body called 'IOMed' to offer dialogue-based dispute resolution. Where will it be headquartered?",
    options: ["Beijing", "Shanghai", "Hong Kong", "Tianjin"],
    answer: "Hong Kong"
  },
  {
    question: "The newly proposed International Organisation for Mediation (IOMed) positions itself as a direct peaceful alternative to which traditional international judicial bodies?",
    options: [
      "International Criminal Court (ICC) and International Maritime Tribunal",
      "International Court of Justice (ICJ) and Permanent Court of Arbitration (PCA)",
      "WTO Appellate Body and UN Security Council",
      "World Bank ICSID and London Court of International Arbitration"
    ],
    answer: "International Court of Justice (ICJ) and Permanent Court of Arbitration (PCA)"
  },
  {
    question: "During the NATO 2025 Summit, member allies reaffirmed their ironclad commitment to collective defense. Under which specific article of the Washington Treaty is this enshrined?",
    options: ["Article 3", "Article 4", "Article 5", "Article 10"],
    answer: "Article 5"
  },
  {
    question: "At the NATO 2025 Summit, what ambitious financial benchmark did allies commit to investing annually on core defense requirements?",
    options: ["2% of GDP", "3% of GDP", "4% of GDP", "5% of GDP"],
    answer: "5% of GDP"
  },
  {
    question: "India co-chairs a prominent United Nations group advocating accountability for crimes committed against peacekeepers. What is the official name of this group?",
    options: ["Alliance for Peacekeepers", "Group of Friends", "Blue Helmet Shield Coalition", "United Front for Peace"],
    answer: "Group of Friends"
  }
];

export default function InternationalRelationsQuiz() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  // Fisher-Yates Shuffle algorithm
  const shuffle = (array) => {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  useEffect(() => {
    const shuffledQuestions = shuffle(rawData).map(q => ({
      ...q,
      options: shuffle(q.options)
    }));
    setQuestions(shuffledQuestions);
  }, []);

  const handleOptionClick = (opt) => {
    if (isAnswered) return;
    setSelectedOption(opt);
    setIsAnswered(true);
    if (opt === questions[currentIndex].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setIsAnswered(false);
    setSelectedOption(null);
    setCurrentIndex(currentIndex + 1);
  };

  if (questions.length === 0) return <div className="p-10 text-center text-white bg-gray-900 min-h-screen flex items-center justify-center">Loading Questions...</div>;

  if (currentIndex >= questions.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-2xl">Your Final Score: <span className="text-yellow-400">{score}/{questions.length}</span></p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-6 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition font-bold"
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 md:p-10">
      <header className="mb-10 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          UPSC International Relations Focus 2026
        </h1>
        <p className="text-gray-400 mt-2">Question {currentIndex + 1} of {questions.length}</p>
      </header>

      <motion.div 
        key={currentIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full max-w-2xl bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-700"
      >
        <h2 className="text-xl md:text-2xl font-semibold mb-6 leading-relaxed">
          {currentQ.question}
        </h2>

        <div className="space-y-4">
          {currentQ.options.map((opt, i) => {
            let bgColor = "bg-gray-700 hover:bg-gray-600 border-transparent";
            if (isAnswered) {
              if (opt === currentQ.answer) bgColor = "bg-green-600 border-green-400 text-white";
              else if (opt === selectedOption) bgColor = "bg-red-600 border-red-400 text-white";
              else bgColor = "bg-gray-700 opacity-40 border-transparent";
            }

            return (
              <button
                key={i}
                disabled={isAnswered}
                onClick={() => handleOptionClick(opt)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${bgColor} font-medium leading-relaxed`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-8 flex flex-col items-center">
            <p className={`text-xl font-bold ${selectedOption === currentQ.answer ? 'text-green-400' : 'text-red-400'}`}>
              {selectedOption === currentQ.answer ? "✓ Correct Answer!" : `✗ Incorrect Choice!`}
            </p>
            {selectedOption !== currentQ.answer && (
              <p className="text-gray-300 mt-2 text-center text-sm md:text-base">
                <span className="font-semibold text-green-400">Correct:</span> {currentQ.answer}
              </p>
            )}
            <button 
              onClick={nextQuestion}
              className="mt-5 px-8 py-2.5 bg-emerald-500 text-white rounded-full font-bold hover:bg-emerald-600 shadow-lg transition-transform transform hover:scale-105"
            >
              Next Question
            </button>
          </motion.div>
        )}
      </motion.div>

      <footer className="mt-10 text-gray-500 text-base font-semibold">
        Current Score: <span className="text-emerald-400">{score}</span>
      </footer>
    </div>
  );
}
