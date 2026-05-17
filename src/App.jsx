import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const environmentMCQs = [
  {
    id: 1,
    question: "Which two Indian cities recently became the first to receive International accreditation as 'Wetland Cities' under the Ramsar Convention?",
    options: ["Udaipur and Bhopal", "Indore and Udaipur", "Indore and Ahmedabad", "Udaipur and Jaipur"],
    answer: "Indore and Udaipur"
  },
  {
    id: 2,
    question: "How many specific criteria must a city meet to be declared an 'Accredited Wetland City'?",
    options: ["4", "5", "6", "8"],
    answer: "6"
  },
  {
    id: 3,
    question: "The 'Wetland City Accreditation' granted under the Ramsar Convention is valid for how many years?",
    options: ["5 years", "6 years", "10 years", "3 years"],
    answer: "6 years"
  },
  {
    id: 4,
    question: "The first-ever riverine dolphin estimation report was released during the 7th meeting of the National Board for Wildlife in which location?",
    options: ["Kaziranga National Park", "Gir National Park", "Jim Corbett National Park", "Ranthambore National Park"],
    answer: "Gir National Park"
  },
  {
    id: 5,
    question: "The National Referral Centre for Wildlife, whose foundation stone was recently laid, is located in which district of Gujarat?",
    options: ["Dahod", "Junagadh", "Ahmedabad", "Kutch"],
    answer: "Junagadh"
  },
  {
    id: 6,
    question: "A new conservation scheme announced by the PM specifically targets the protection of which animal outside of designated reserves?",
    options: ["Lions", "Elephants", "Tigers", "Snow Leopards"],
    answer: "Tigers"
  },
  {
    id: 7,
    question: "Under the Biological Diversity Regulation 2025, what is the benefit-sharing percentage for companies with an annual turnover between 5-50 crore?",
    options: ["0.1%", "0.2%", "0.4%", "0.5%"],
    answer: "0.2%"
  },
  {
    id: 8,
    question: "What is the maximum turnover-based benefit-sharing percentage (for turnover above 250 crore) under the 2025 Regulations?",
    options: ["0.5%", "0.6%", "1.0%", "5.0%"],
    answer: "0.6%"
  },
  {
    id: 9,
    question: "Which specific products are exempted from the Biological Diversity (Access and Benefit Sharing) Regulation 2025?",
    options: ["Chemical Pesticides", "AYUSH products from cultivated medicinal plants", "Synthetic Fertilizers", "Genetically Modified Crops"],
    answer: "AYUSH products from cultivated medicinal plants"
  },
  {
    id: 10,
    question: "The 'AIM4NatuRe' initiative was launched by which international organization on Earth Day 2024?",
    options: ["UNEP", "FAO", "UNESCO", "WWF"],
    answer: "FAO"
  },
  {
    id: 11,
    question: "Which country is funding the 'AIM4NatuRe' initiative to support global ecosystem restoration?",
    options: ["USA", "United Kingdom", "France", "India"],
    answer: "United Kingdom"
  },
  {
    id: 12,
    question: "The 'AIM4NatuRe' initiative aims to restore at least what percentage of degraded ecosystems by 2030?",
    options: ["20%", "30%", "50%", "10%"],
    answer: "30%"
  },
  {
    id: 13,
    question: "In which year was the International Big Cat Alliance (IBCA) officially launched by PM Narendra Modi?",
    options: ["2022", "2023", "2024", "2025"],
    answer: "2023"
  },
  {
    id: 14,
    question: "Where is the permanent headquarters of the International Big Cat Alliance (IBCA) located?",
    options: ["Nepal", "India", "Kenya", "Brazil"],
    answer: "India"
  },
  {
    id: 15,
    question: "Which cat is NOT covered under the IBCA's conservation efforts?",
    options: ["Jaguar", "Puma", "Ocelot", "Snow Leopard"],
    answer: "Ocelot"
  },
  {
    id: 16,
    question: "Which neighboring country officially joined the International Big Cat Alliance in 2025?",
    options: ["Bhutan", "Nepal", "Sri Lanka", "Bangladesh"],
    answer: "Nepal"
  },
  {
    id: 17,
    question: "'Operation Olivia' is an annual mission conducted by which Indian agency?",
    options: ["Indian Navy", "Indian Coast Guard (ICG)", "Wildlife Crime Control Bureau", "Border Security Force"],
    answer: "Indian Coast Guard (ICG)"
  },
  {
    id: 18,
    question: "'Operation Olivia' focuses on protecting Olive Ridley turtles at which river mouth?",
    options: ["Mahanadi", "Rushikulya", "Brahmani", "Baitarani"],
    answer: "Rushikulya"
  },
  {
    id: 19,
    question: "Which beach in Odisha is recognized as the largest known mass nesting rookery for Olive Ridley turtles?",
    options: ["Puri Beach", "Gahirmatha Beach", "Chandrabhaga Beach", "Gopalpur Beach"],
    answer: "Gahirmatha Beach"
  },
  {
    id: 20,
    question: "Which convention completed 50 years of its existence in 2025?",
    options: ["Ramsar Convention", "CITES", "CBD", "UNFCCC"],
    answer: "CITES"
  },
  {
    id: 21,
    question: "The first-ever Grassland Bird census in India was conducted in which National Park?",
    options: ["Kaziranga National Park", "Manas National Park", "Dibru-Saikhowa National Park", "Nameri National Park"],
    answer: "Kaziranga National Park"
  },
  {
    id: 22,
    question: "Which bird, locally known as 'tukura chorai' in Assam, was highlighted for its successful breeding during the census?",
    options: ["Bengal florican", "Finn's weaver", "Swamp grass babbler", "Great Indian Bustard"],
    answer: "Finn's weaver"
  },
  {
    id: 23,
    question: "What technology was utilized during the Kaziranga bird census to enable non-invasive monitoring?",
    options: ["Drone-mounted IR cameras", "Passive acoustic recorders", "Satellite tagging", "DNA barcoding"],
    answer: "Passive acoustic recorders"
  },
  {
    id: 24,
    question: "The Synchronous All India Elephant Estimation (SAIEE) 2025 was released in which city?",
    options: ["Dehradun", "New Delhi", "Mysore", "Guwahati"],
    answer: "Dehradun"
  },
  {
    id: 25,
    question: "According to the SAIEE report, which region in India harbors the largest number of elephants?",
    options: ["North-East India", "Western Ghats", "Central India", "Shivalik Hills"],
    answer: "Western Ghats"
  },
  {
    id: 26,
    question: "India’s first Dugong Conservation Reserve (estb. 2022) is located in which water body?",
    options: ["Gulf of Kutch", "Palk Bay", "Gulf of Mannar", "Chilika Lake"],
    answer: "Palk Bay"
  },
  {
    id: 27,
    question: "What is the common name for the Dugong?",
    options: ["Sea Dog", "Sea Cow", "Sea Lion", "Water Bear"],
    answer: "Sea Cow"
  },
  {
    id: 28,
    question: "The '#23for23 Initiative' was launched to raise awareness about the conservation of which animal?",
    options: ["Tiger", "Snow Leopard", "Red Panda", "Great Indian Bustard"],
    answer: "Snow Leopard"
  },
  {
    id: 29,
    question: "Which state has officially regained its status as a 'tiger-present state' after 3 decades?",
    options: ["Haryana", "Gujarat", "Punjab", "Himachal Pradesh"],
    answer: "Gujarat"
  },
  {
    id: 30,
    question: "Ratanmahal Wildlife Sanctuary, where a tiger was recently recorded, is a crucial habitat for which animal?",
    options: ["Blackbuck", "Sloth Bear", "Nilgai", "Wild Ass"],
    answer: "Sloth Bear"
  },
  {
    id: 31,
    question: "Which grasslands is Gujarat preparing for a cheetah breeding and conservation center?",
    options: ["Velavadar", "Banni Grasslands", "Little Rann", "Gir"],
    answer: "Banni Grasslands"
  },
  {
    id: 32,
    question: "Guneri Mangroves, recently declared a 'Biodiversity Heritage Site,' is unique because it never receives water. Where is it located?",
    options: ["West Bengal", "Gujarat", "Odisha", "Maharashtra"],
    answer: "Gujarat"
  },
  {
    id: 33,
    question: "Kasampatty (Veera Kovil) sacred grove was recently declared a Biodiversity Heritage Site in which state?",
    options: ["Kerala", "Tamil Nadu", "Andhra Pradesh", "Karnataka"],
    answer: "Tamil Nadu"
  },
  {
    id: 34,
    question: "Ms. Supriya Sahu won the 2025 Champions of the Earth Award. She is associated with which state?",
    options: ["Karnataka", "Tamil Nadu", "Kerala", "West Bengal"],
    answer: "Tamil Nadu"
  },
  {
    id: 35,
    question: "The 'Equator Initiative Award' was won by the SHG 'Bibifathima Swa Sahaya Sangha' from which state?",
    options: ["Andhra Pradesh", "Karnataka", "Telangana", "Odisha"],
    answer: "Karnataka"
  },
  {
    id: 36,
    question: "The 'Boma technique' recently used in Madhya Pradesh for capturing herds of blackbucks originates from which continent?",
    options: ["Australia", "Africa", "South America", "Europe"],
    answer: "Africa"
  },
  {
    id: 37,
    question: "Which animal, recently found in West Bengal's Purulia district, is the world's smallest known cat?",
    options: ["Fishing cat", "Rusty-spotted cat", "Jungle cat", "Leopard cat"],
    answer: "Rusty-spotted cat"
  },
  {
    id: 38,
    question: "'Gambusia Affinis' and 'Poecilia Reticulata' are used as biological agents to control which of the following?",
    options: ["Locusts", "Mosquitoes", "Aphids", "Rodents"],
    answer: "Mosquitoes"
  },
  {
    id: 39,
    question: "What does the term 'Arribada' refer to in the context of Olive Ridley turtles?",
    options: ["Mass migration", "Mass nesting", "Egg hatching", "Deep-sea diving"],
    answer: "Mass nesting"
  },
  {
    id: 40,
    question: "According to the 2025 River Dolphin survey, which Indian state has the highest population of dolphins?",
    options: ["Bihar", "Uttar Pradesh", "West Bengal", "Assam"],
    answer: "Uttar Pradesh"
  },
  {
    id: 41,
    question: "Which Indian state hosts over 80% of India's total gharial population?",
    options: ["Uttar Pradesh", "Madhya Pradesh", "Rajasthan", "Bihar"],
    answer: "Madhya Pradesh"
  },
  {
    id: 42,
    question: "'Labeo Uru' and 'Labeo Chekida' are two new species of which fish discovered in the Western Ghats?",
    options: ["Catfish", "Rohu", "Mahseer", "Salmon"],
    answer: "Rohu"
  },
  {
    id: 43,
    question: "What is the IUCN classification of the Indian Wolf as per the current news?",
    options: ["Endangered", "Vulnerable", "Critically Endangered", "Near Threatened"],
    answer: "Vulnerable"
  },
  {
    id: 44,
    question: "Which Indian astronaut conducted an experiment on the survival of tardigrades in space?",
    options: ["Rakesh Sharma", "Shubhanshu Shukla", "Sunita Williams", "Raja Chari"],
    answer: "Shubhanshu Shukla"
  },
  {
    id: 45,
    question: "India recently opposed a European Union proposal to list which medicinal plant in Appendix II of CITES?",
    options: ["Ashwagandha", "Guggul", "Neem", "Tulsi"],
    answer: "Guggul"
  },
  {
    id: 46,
    question: "Which tree has been targeted for eradication in Tamil Nadu as part of an invasive-species drive?",
    options: ["Prosopis juliflora", "Senna spectabilis", "Lantana camara", "Water hyacinth"],
    answer: "Senna spectabilis"
  },
  {
    id: 47,
    question: "Which National Park in Chhattisgarh has been included in the tentative list of UNESCO World Heritage sites?",
    options: ["Indravati National Park", "Kanger Valley National Park", "Guru Ghasidas National Park", "Marine National Park"],
    answer: "Kanger Valley National Park"
  },
  {
    id: 48,
    question: "Sikhna Jwhwlao National Park is the 8th National Park of which state?",
    options: ["Manipur", "Assam", "Sikkim", "Meghalaya"],
    answer: "Assam"
  },
  {
    id: 49,
    question: "Salkhan Fossil Park (Sonbhadra Fossils Park) is located in which state?",
    options: ["Madhya Pradesh", "Uttar Pradesh", "Bihar", "Jharkhand"],
    answer: "Uttar Pradesh"
  },
  {
    id: 50,
    question: "Which of the following is Chhattisgarh's first Ramsar site (as of Jan 2026)?",
    options: ["Tampara Lake", "Kopra Jalashay", "Ansupa Lake", "Hirakud Reservoir"],
    answer: "Kopra Jalashay"
  },
  {
    id: 51,
    question: "Where was the Ramsar CoP 15 held?",
    options: ["India", "Zimbabwe", "Brazil", "UAE"],
    answer: "Zimbabwe"
  },
  {
    id: 52,
    question: "What was the theme of Ramsar CoP 15?",
    options: ["Wetlands and Biodiversity", "Protecting Wetlands for Our Common Future", "Wetlands for Disaster Risk Reduction", "No Theme"],
    answer: "Protecting Wetlands for Our Common Future"
  },
  {
    id: 53,
    question: "The 'Victoria Falls Declaration' was an outcome of which event?",
    options: ["UNFCCC COP 29", "Ramsar CoP 15", "IUCN Congress", "G20 Summit"],
    answer: "Ramsar CoP 15"
  },
  {
    id: 54,
    question: "Where is the UNFCCC COP 30 scheduled to be held?",
    options: ["Baku", "Belem, Brazil", "New Delhi", "Paris"],
    answer: "Belem, Brazil"
  },
  {
    id: 55,
    question: "What is the 'Global Mutirao Agreement' launched by Brazil at COP 30?",
    options: ["A plastic-free oceans deal", "A digital initiative to drive collective climate action", "A carbon tax framework", "A forest conservation fund"],
    answer: "A digital initiative to drive collective climate action"
  },
  {
    id: 56,
    question: "Which international organizations declared 2025 as the 'International Year of Glaciers’ Preservation'?",
    options: ["UNEP and FAO", "UNESCO and WMO", "UNDP and WHO", "WWF and IUCN"],
    answer: "UNESCO and WMO"
  },
  {
    id: 57,
    question: "The 'Baku to Belem Roadmap' sets a climate finance goal of at least how much per year by 2035?",
    options: ["$100 billion", "$300 billion", "$1 trillion", "$500 billion"],
    answer: "$300 billion"
  },
  {
    id: 58,
    question: "A High-Altitude Climate Research Station was recently established at Nathatop. In which district is it located?",
    options: ["Leh", "Udhampur", "Shimla", "Srinagar"],
    answer: "Udhampur"
  },
  {
    id: 59,
    question: "The 'ICE-CRUNCH' research project is a joint initiative between India and which other country?",
    options: ["France", "Switzerland", "Norway", "USA"],
    answer: "Switzerland"
  },
  {
    id: 60,
    question: "'Sagarmatha Sambaad' is a global dialogue forum established by which country?",
    options: ["India", "Nepal", "Bhutan", "China"],
    answer: "Nepal"
  },
  {
    id: 61,
    question: "Which Himalayan glacier is the only one to be included in the 'Global Glacier Casualty List'?",
    options: ["Gangotri", "Yala Glacier", "Siachen", "Pindari"],
    answer: "Yala Glacier"
  },
  {
    id: 62,
    question: "Which two countries launched the 'Blue Nationally Determined Contributions (NDC) Challenge'?",
    options: ["India and Brazil", "France and Brazil", "USA and France", "UK and India"],
    answer: "France and Brazil"
  },
  {
    id: 63,
    question: "The MoEFCC announced a 'National Designated Authority' (NDA) for carbon emissions trading under which agreement?",
    options: ["Montreal Protocol", "2015 Paris Agreement", "Kyoto Protocol", "Nagoya Protocol"],
    answer: "2015 Paris Agreement"
  },
  {
    id: 64,
    question: "The 'Global Methane Tracker Report 2025' was released by which organization?",
    options: ["UNEP", "International Energy Agency (IEA)", "OPEC", "World Bank"],
    answer: "International Energy Agency (IEA)"
  },
  {
    id: 65,
    question: "What is the theme of the IUCN 'Nature 2030' program (2026-2029)?",
    options: ["One Planet, One Life", "One nature, one future", "Biodiversity for all", "Sustainability first"],
    answer: "One nature, one future"
  },
  {
    id: 66,
    question: "Which country is the first to announce an investment in the 'Tropical Forests Forever Facility' (TFFF)?",
    options: ["Indonesia", "Brazil", "Congo", "India"],
    answer: "Brazil"
  },
  {
    id: 67,
    question: "Morocco recently became the 60th country to ratify which treaty, allowing it to enter into force?",
    options: ["Paris Agreement", "High Seas Treaty (BBNJ)", "Antarctic Treaty", "Stockholm Convention"],
    answer: "High Seas Treaty (BBNJ)"
  },
  {
    id: 68,
    question: "The 'Early Warnings for All' (EW4All) initiative is co-led by the UN and which other body?",
    options: ["WHO", "WMO", "UNICEF", "IMF"],
    answer: "WMO"
  },
  {
    id: 69,
    question: "Which Indian city became the first local body to include a climate chapter in its budget?",
    options: ["Mumbai", "Ahmedabad", "Indore", "Delhi"],
    answer: "Ahmedabad"
  },
  {
    id: 70,
    question: "The 'Annual Ground Water Quality Report' was released by which organization?",
    options: ["NITI Aayog", "Central Ground Water Board (CGWB)", "National Water Academy", "Jal Jeevan Mission"],
    answer: "Central Ground Water Board (CGWB)"
  },
  {
    id: 71,
    question: "In which region are 100% of groundwater samples categorized as 'excellent' for irrigation?",
    options: ["Southern India", "North-Eastern States", "Western India", "Indo-Gangetic Plains"],
    answer: "North-Eastern States"
  },
  {
    id: 72,
    question: "The 'Global Plastic Action Partnership' (GPAP) is an initiative of which forum?",
    options: ["G20", "World Economic Forum (WEF)", "BRICS", "SCO"],
    answer: "World Economic Forum (WEF)"
  },
  {
    id: 73,
    question: "The Hazardous and Other Wastes Amendment Rules 2025 introduce an EPR framework for which metals?",
    options: ["Gold and Silver", "Aluminum, Copper, and Zinc", "Iron and Steel", "Nickel and Cobalt"],
    answer: "Aluminum, Copper, and Zinc"
  },
  {
    id: 74,
    question: "What is the recycling target for products made of non-ferrous metals by 2032-2033?",
    options: ["50%", "75%", "100%", "60%"],
    answer: "75%"
  },
  {
    id: 75,
    question: "India achieved its 20% ethanol blending target in petrol in 2025, which was how many years ahead of schedule?",
    options: ["2 years", "5 years", "1 year", "3 years"],
    answer: "5 years"
  },
  {
    id: 76,
    question: "The CPCB's new 'Blue Category' of industries is intended for projects that produce minimal what?",
    options: ["Carbon emissions", "Hazardous waste", "Noise pollution", "Plastic waste"],
    answer: "Hazardous waste"
  },
  {
    id: 77,
    question: "In the Pollution Index (PI) classification, which color corresponds to 'Orange' category industries?",
    options: ["PI 0-20", "PI 41-59", "PI 60-100", "PI 21-40"],
    answer: "PI 41-59"
  },
  {
    id: 78,
    question: "The GEI Target Rules 2025 apply to high-emission sectors. Which is NOT one of them?",
    options: ["Cement", "Textiles", "Pulp and Paper", "Aluminium"],
    answer: "Textiles"
  },
  {
    id: 79,
    question: "The 'End-of-Life Vehicles Rules 2025' do NOT apply to which of the following?",
    options: ["Passenger Cars", "Agricultural tractors and trailers", "Commercial Trucks", "Electric Scooters"],
    answer: "Agricultural tractors and trailers"
  },
  {
    id: 80,
    question: "Which institute organizes the World Sustainable Development Summit (WSDS) in New Delhi?",
    options: ["NITI Aayog", "The Energy and Resources Institute (TERI)", "CSE", "ORF"],
    answer: "The Energy and Resources Institute (TERI)"
  },
  {
    id: 81,
    question: "The 'Green Hydrogen Certification scheme' notified by MNRE makes certificates what?",
    options: ["Tradeable", "Non-transferable and non-tradeable", "Applicable to gray hydrogen", "Transferable"],
    answer: "Non-transferable and non-tradeable"
  },
  {
    id: 82,
    question: "Revised Green Credit Rules require how many years of restoration work before credits can be claimed?",
    options: ["2 years", "5 years", "10 years", "1 year"],
    answer: "5 years"
  },
  {
    id: 83,
    question: "Under the Revised Green Credit Rules, what canopy density is required for claiming credits?",
    options: ["20%", "40%", "10%", "50%"],
    answer: "40%"
  },
  {
    id: 84,
    question: "Which Indian city successfully issued the country's first Certified Green Municipal Bond?",
    options: ["Lucknow", "Ghaziabad", "Indore", "Varanasi"],
    answer: "Ghaziabad"
  },
  {
    id: 85,
    question: "According to the GFRA 2025 by FAO, India holds what position worldwide in terms of total forest area?",
    options: ["5th", "9th", "10th", "12th"],
    answer: "9th"
  },
  {
    id: 86,
    question: "According to the World Air Quality Report 2024, which area in India was the most polluted metropolitan area?",
    options: ["Delhi", "Byrnihat (Meghalaya)", "Kanpur", "Patna"],
    answer: "Byrnihat (Meghalaya)"
  },
  {
    id: 87,
    question: "In the Energy Transition Index 2025, India's rank dropped to what?",
    options: ["67", "71", "75", "80"],
    answer: "71"
  },
  {
    id: 88,
    question: "The 'Emissions Gap Report 2025' was released by which organization?",
    options: ["World Bank", "UNEP", "IPCC", "IEA"],
    answer: "UNEP"
  },
  {
    id: 90,
    question: "Chlorpyrifos, a chemical proposed to be banned by BRS Conventions, is primarily used as what?",
    options: ["Herbicide", "Insecticide", "Fungicide", "Fertilizer"],
    answer: "Insecticide"
  },
  {
    id: 91,
    question: "The 'Bharat Forecast System' is powered by which two indigenous supercomputing facilities?",
    options: ["Param and Pratyush", "Arka and Arunika", "Shakti and Vega", "Mihir and Aditya"],
    answer: "Arka and Arunika"
  },
  {
    id: 92,
    question: "Blue Flag certification is awarded by which foundation based in Denmark?",
    options: ["Greenpeace", "Foundation for Environmental Education (FEE)", "WWF", "IUCN"],
    answer: "Foundation for Environmental Education (FEE)"
  },
  {
    id: 93,
    question: "Which country launched Southeast Asia's first coral larvae cryobank?",
    options: ["Indonesia", "Philippines", "Thailand", "Vietnam"],
    answer: "Philippines"
  },
  {
    id: 94,
    question: "'Gogabil lake' was recently declared the first 'Community Reserve' of which state?",
    options: ["Jharkhand", "Bihar", "Odisha", "West Bengal"],
    answer: "Bihar"
  },
  {
    id: 95,
    question: "'Menar Wetland' is located in which state?",
    options: ["Rajasthan", "Gujarat", "Madhya Pradesh", "Haryana"],
    answer: "Rajasthan"
  },
  {
    id: 96,
    question: "'Khichan Wetland' is located in which desert?",
    options: ["Gobi Desert", "North Thar Desert", "Sahara Desert", "Atacama Desert"],
    answer: "North Thar Desert"
  },
  {
    id: 97,
    question: "The 'Equator Initiative Award' is also known as what for Biodiversity Conservation?",
    options: ["Goldman Prize", "Nobel Prize", "Stockholm Prize", "Kyoto Prize"],
    answer: "Nobel Prize"
  },
  {
    id: 98,
    question: "Which outcome was the result of the Ramsar COP15 held in Zimbabwe?",
    options: ["Paris Agreement", "Victoria Falls Declaration", "Kyoto Protocol", "Belem Package"],
    answer: "Victoria Falls Declaration"
  },
  {
    id: 99,
    question: "Which of the following is an oxbow lake located in Bihar (formed by Gandaki river)?",
    options: ["Chilika Lake", "Udaipur Jheel", "Siliserh Lake", "Menar Wetland"],
    answer: "Udaipur Jheel"
  },
  {
    id: 100,
    question: "The 'BBNJ Agreement' refers to the conservation of biodiversity in areas beyond what?",
    options: ["Coastal zones", "National jurisdiction", "Economic zones", "Territorial waters"],
    answer: "National jurisdiction"
  }
];

export default function ScienceQuiz() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  // Shuffle logic
  const shuffle = (array) => {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  useEffect(() => {
    const shuffledQuestions = shuffle(environmentMCQs).map(q => ({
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

  if (questions.length === 0) return <div className="p-10 text-center">Loading Questions...</div>;

  if (currentIndex >= questions.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
        <h1 className="text-4xl font-bold mb-4">Quiz Completed!</h1>
        <p className="text-2xl">Your Final Score: <span className="text-yellow-400">{score}/{questions.length}</span></p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-6 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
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
          UPSC Sci-Tech Focus 2026
        </h1>
        <p className="text-gray-400 mt-2">Question {currentIndex + 1} of {questions.length}</p>
      </header>

      <motion.div 
        key={currentIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full max-w-2xl bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-700"
      >
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          {currentQ.question}
        </h2>

        <div className="space-y-4">
          {currentQ.options.map((opt, i) => {
            let bgColor = "bg-gray-700 hover:bg-gray-600";
            if (isAnswered) {
              if (opt === currentQ.answer) bgColor = "bg-green-600 border-green-400";
              else if (opt === selectedOption) bgColor = "bg-red-600 border-red-400";
              else bgColor = "bg-gray-700 opacity-50";
            }

            return (
              <button
                key={i}
                disabled={isAnswered}
                onClick={() => handleOptionClick(opt)}
                className={`w-full text-left p-4 rounded-xl border-2 border-transparent transition-all duration-200 ${bgColor} font-medium`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="mt-8 flex flex-col items-center">
            <p className={`text-lg font-bold ${selectedOption === currentQ.answer ? 'text-green-400' : 'text-red-400'}`}>
              {selectedOption === currentQ.answer ? "✓ Correct!" : `✗ Wrong! Correct answer: ${currentQ.answer}`}
            </p>
            <button 
              onClick={nextQuestion}
              className="mt-4 px-8 py-2 bg-emerald-500 text-white rounded-full font-bold hover:bg-emerald-600 shadow-lg"
            >
              Next Question
            </button>
          </motion.div>
        )}
      </motion.div>

      <footer className="mt-10 text-gray-500 text-sm">
        Score: {score}
      </footer>
    </div>
  );
}
