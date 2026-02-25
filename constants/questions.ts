export type Question = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
};

export type ACGroup = {
  ac: string;
  questions: Question[];
};

export type TopicQuestions = Question[] | ACGroup[];

export type QuestionBank = {
  [subjectId: string]: {
    [topicId: string]: TopicQuestions;
  };
};

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function isACGrouped(data: TopicQuestions): data is ACGroup[] {
  return data.length > 0 && "ac" in data[0] && "questions" in data[0];
}

export function getQuestionBankCount(subjectId: string, topicId: string): number {
  const data = QUESTION_BANK[subjectId]?.[topicId];
  if (!data || data.length === 0) return 0;
  if (isACGrouped(data)) {
    const maxPerAC = Math.max(...data.map((g) => g.questions.length));
    return maxPerAC;
  }
  return 1;
}

export function getQuestionsPerBank(subjectId: string, topicId: string): number {
  const data = QUESTION_BANK[subjectId]?.[topicId];
  if (!data || data.length === 0) return 0;
  if (isACGrouped(data)) {
    return data.length;
  }
  return (data as Question[]).length;
}

export function getShuffledQuestions(subjectId: string, topicId: string, bankIndex?: number): Question[] {
  const data = QUESTION_BANK[subjectId]?.[topicId];
  if (!data || data.length === 0) return [];

  if (isACGrouped(data)) {
    const selected: Question[] = [];
    for (const group of data) {
      if (bankIndex !== undefined && bankIndex < group.questions.length) {
        const q = group.questions[bankIndex];
        selected.push({ ...q, options: [...q.options] });
      } else {
        const randomIndex = Math.floor(Math.random() * group.questions.length);
        selected.push({ ...group.questions[randomIndex], options: [...group.questions[randomIndex].options] });
      }
    }
    return shuffleArray(selected);
  }

  return shuffleArray((data as Question[]).map((q) => ({
    ...q,
    options: [...q.options],
  })));
}

export const QUESTION_BANK: QuestionBank = {
  construction: {
    regulations: [
      {
        id: "regulations-1",
        question: "Which Approved Document covers structural safety?",
        options: [
          "Approved Document A",
          "Approved Document B",
          "Approved Document C",
          "Approved Document D",
        ],
        correctAnswer: 0,
      },
      {
        id: "regulations-2",
        question: "What does Approved Document B cover?",
        options: [
          "Drainage and waste disposal",
          "Fire safety",
          "Ventilation",
          "Resistance to moisture",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-3",
        question: "Who is responsible for ensuring building work complies with Building Regulations?",
        options: [
          "The local council",
          "The architect only",
          "The person carrying out the work",
          "The Health and Safety Executive",
        ],
        correctAnswer: 2,
      },
      {
        id: "regulations-4",
        question: "What is the role of Building Control?",
        options: [
          "To design buildings",
          "To check that building work complies with Building Regulations",
          "To employ builders on site",
          "To issue planning permission",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-5",
        question: "Which Approved Document deals with conservation of fuel and power in new dwellings?",
        options: [
          "Approved Document F",
          "Approved Document J",
          "Approved Document L",
          "Approved Document P",
        ],
        correctAnswer: 2,
      },
      {
        id: "regulations-6",
        question: "What is a completion certificate?",
        options: [
          "A certificate issued when planning permission is granted",
          "A certificate confirming building work complies with Building Regulations",
          "A certificate issued to qualified tradespeople",
          "A certificate confirming a building has been demolished",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-7",
        question: "Which Approved Document covers electrical safety in dwellings?",
        options: [
          "Approved Document E",
          "Approved Document H",
          "Approved Document P",
          "Approved Document M",
        ],
        correctAnswer: 2,
      },
      {
        id: "regulations-8",
        question: "What does Approved Document M relate to?",
        options: [
          "Resistance to moisture",
          "Access to and use of buildings",
          "Materials and workmanship",
          "Manual handling",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-9",
        question: "When must a building notice or full plans application be submitted?",
        options: [
          "After the work is completed",
          "Before or at the start of building work",
          "Only for commercial buildings",
          "Only when the building is over three storeys",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-10",
        question: "What does Approved Document K cover?",
        options: [
          "Glazing safety",
          "Protection from falling, collision and impact",
          "Sound insulation",
          "Hygiene",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-11",
        question: "Which Approved Document addresses ventilation?",
        options: [
          "Approved Document F",
          "Approved Document G",
          "Approved Document J",
          "Approved Document C",
        ],
        correctAnswer: 0,
      },
      {
        id: "regulations-12",
        question: "What is the purpose of Approved Document C?",
        options: [
          "Site preparation and resistance to contaminants and moisture",
          "Combustion appliances and fuel storage",
          "Cavity insulation",
          "Conservation of fuel and power",
        ],
        correctAnswer: 0,
      },
      {
        id: "regulations-13",
        question: "Which Approved Document covers drainage and waste disposal?",
        options: [
          "Approved Document D",
          "Approved Document G",
          "Approved Document H",
          "Approved Document J",
        ],
        correctAnswer: 2,
      },
      {
        id: "regulations-14",
        question: "What is a Competent Person Scheme in the context of Building Regulations?",
        options: [
          "A government training programme for builders",
          "A scheme allowing registered individuals to self-certify certain types of building work",
          "An insurance scheme for construction workers",
          "A licensing scheme for architects",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-15",
        question: "What does Approved Document E cover?",
        options: [
          "Electrical installations",
          "Energy efficiency",
          "Resistance to the passage of sound",
          "Environmental impact",
        ],
        correctAnswer: 2,
      },
      {
        id: "regulations-16",
        question: "Which of these types of building work is exempt from Building Regulations?",
        options: [
          "A new kitchen extension",
          "A loft conversion",
          "Most small detached single-storey buildings under 15m\u00B2 with no sleeping accommodation",
          "Any internal wall removal",
        ],
        correctAnswer: 2,
      },
      {
        id: "regulations-17",
        question: "What does Approved Document J cover?",
        options: [
          "Sanitation, hot water safety and water efficiency",
          "Combustion appliances and fuel storage systems",
          "Glazing safety",
          "Resistance to moisture",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-18",
        question: "What is the maximum period after completion to notify Building Control of finished work?",
        options: [
          "7 days",
          "14 days",
          "28 days",
          "There is no set period but it must be done promptly",
        ],
        correctAnswer: 3,
      },
      {
        id: "regulations-19",
        question: "Which Approved Document deals with sanitation, hot water safety and water efficiency?",
        options: [
          "Approved Document F",
          "Approved Document G",
          "Approved Document H",
          "Approved Document J",
        ],
        correctAnswer: 1,
      },
      {
        id: "regulations-20",
        question: "What can happen if building work does not comply with Building Regulations?",
        options: [
          "Nothing, as compliance is voluntary",
          "The local authority may serve an enforcement notice requiring alteration or removal",
          "Only a verbal warning is given",
          "The builder loses their CSCS card",
        ],
        correctAnswer: 1,
      },
    ],
    environment: [
      {
        id: "environment-1",
        question: "What is the legal 'duty of care' regarding waste on a construction site?",
        options: [
          "Waste can be disposed of in any way the site manager chooses",
          "Waste must be stored, transported and disposed of responsibly and legally",
          "Waste duty of care only applies to hazardous materials",
          "Only the client has a duty of care for waste",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-2",
        question: "What colour bin should be used for general waste on a construction site?",
        options: [
          "Blue",
          "Green",
          "Black",
          "Yellow",
        ],
        correctAnswer: 2,
      },
      {
        id: "environment-3",
        question: "What is the main purpose of a Site Waste Management Plan (SWMP)?",
        options: [
          "To schedule deliveries to site",
          "To record and reduce waste produced on a construction project",
          "To plan the layout of site accommodation",
          "To manage employee rotas",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-4",
        question: "What should you do if you discover contaminated land on a construction site?",
        options: [
          "Continue working and deal with it later",
          "Cover it with topsoil",
          "Stop work and report it to the site manager immediately",
          "Remove it yourself to a local skip",
        ],
        correctAnswer: 2,
      },
      {
        id: "environment-5",
        question: "What does the 'waste hierarchy' prioritise?",
        options: [
          "Landfill, recovery, recycling, reuse, prevention",
          "Prevention, reuse, recycling, recovery, disposal",
          "Recycling, reuse, prevention, disposal, recovery",
          "Recovery, disposal, prevention, reuse, recycling",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-6",
        question: "What is a Waste Transfer Note?",
        options: [
          "A note telling workers where to put waste",
          "A legal document that accompanies waste when it is transferred to another party",
          "An email confirming waste collection times",
          "A training record for waste management",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-7",
        question: "How should hazardous waste such as asbestos be disposed of?",
        options: [
          "In a standard skip with other waste",
          "By burning it on site",
          "By a licensed waste carrier to a licensed facility",
          "By burying it in the ground on site",
        ],
        correctAnswer: 2,
      },
      {
        id: "environment-8",
        question: "What is the main environmental concern with cement and concrete washout?",
        options: [
          "It attracts vermin",
          "It is highly alkaline and can pollute watercourses",
          "It creates too much dust",
          "It causes noise pollution",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-9",
        question: "What is the most effective way to prevent oil or diesel spills on site?",
        options: [
          "Store fuel in open containers",
          "Use double-skinned or bunded storage tanks",
          "Keep fuel near watercourses for easy access",
          "Only fill tanks when they are completely empty",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-10",
        question: "Which legislation makes it an offence to pollute controlled waters?",
        options: [
          "The Building Act 1984",
          "The Environmental Protection Act 1990 and the Water Resources Act 1991",
          "The Factories Act 1961",
          "The CDM Regulations 2015",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-11",
        question: "What should you do if you accidentally spill fuel on site?",
        options: [
          "Wash it away with water into a drain",
          "Ignore it as it will evaporate",
          "Contain the spill using a spill kit and report it to the site manager",
          "Cover it with sand and leave it",
        ],
        correctAnswer: 2,
      },
      {
        id: "environment-12",
        question: "What are the three main types of pollution that can arise from construction work?",
        options: [
          "Air, water and land pollution",
          "Visual, financial and social pollution",
          "Chemical, biological and radiological pollution",
          "Thermal, acoustic and magnetic pollution",
        ],
        correctAnswer: 0,
      },
      {
        id: "environment-13",
        question: "Why should construction sites have wheel-washing facilities?",
        options: [
          "To keep vehicles looking clean",
          "To prevent mud and debris being carried onto public roads",
          "To cool down vehicle tyres",
          "To check tyre pressure",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-14",
        question: "What is the carbon footprint of a construction project?",
        options: [
          "The physical footprint of the building on the ground",
          "The total greenhouse gas emissions caused directly and indirectly by the project",
          "The amount of carbon fibre used in construction",
          "The depth of the building's foundations",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-15",
        question: "What action should be taken to reduce noise pollution on a construction site?",
        options: [
          "Work only at night when fewer people are around",
          "Use noise-reducing equipment, barriers, and limit working hours",
          "Ignore complaints from neighbours",
          "Play loud music to mask construction noise",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-16",
        question: "What is fly-tipping?",
        options: [
          "Legal disposal of waste at a licensed site",
          "The illegal dumping of waste on land that does not have a licence to accept it",
          "Tipping over a skip accidentally",
          "Moving waste from one licensed site to another",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-17",
        question: "How should timber waste ideally be dealt with on a construction site?",
        options: [
          "Burned on site in an open fire",
          "Thrown into general waste",
          "Segregated and sent for recycling or reuse",
          "Left in piles around the site perimeter",
        ],
        correctAnswer: 2,
      },
      {
        id: "environment-18",
        question: "What is the purpose of silt fencing on a construction site?",
        options: [
          "To mark the site boundary",
          "To prevent sediment-laden runoff from entering watercourses",
          "To provide wind protection for workers",
          "To keep the public out of the site",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-19",
        question: "What should be done to protect wildlife habitats during construction?",
        options: [
          "Nothing; construction takes priority over wildlife",
          "Carry out ecological surveys and implement mitigation measures before and during work",
          "Move all animals to a different county",
          "Only work during winter months",
        ],
        correctAnswer: 1,
      },
      {
        id: "environment-20",
        question: "What is BREEAM?",
        options: [
          "A type of construction beam",
          "A Building Research Establishment method for assessing the environmental performance of buildings",
          "A brand of insulation material",
          "A government department for building regulations",
        ],
        correctAnswer: 1,
      },
    ],
    "fire-safety": [
      {
        id: "fire-safety-1",
        question: "What are the three elements of the fire triangle?",
        options: [
          "Heat, light and smoke",
          "Fuel, oxygen and heat",
          "Fuel, water and heat",
          "Smoke, oxygen and fuel",
        ],
        correctAnswer: 1,
      },
      {
        id: "fire-safety-2",
        question: "What colour is a water fire extinguisher?",
        options: [
          "Red with a cream band",
          "Red with a black band",
          "Signal red all over",
          "Red with a blue band",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-3",
        question: "Which type of fire extinguisher should NOT be used on electrical fires?",
        options: [
          "CO2 extinguisher",
          "Dry powder extinguisher",
          "Water extinguisher",
          "All extinguishers can be used on electrical fires",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-4",
        question: "What colour band identifies a CO2 fire extinguisher?",
        options: [
          "Cream",
          "Blue",
          "Black",
          "Yellow",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-5",
        question: "What is the first thing you should do if you discover a fire on a construction site?",
        options: [
          "Try to fight the fire yourself",
          "Continue working until told to stop",
          "Raise the alarm",
          "Call your supervisor's mobile phone",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-6",
        question: "What does a fire risk assessment identify?",
        options: [
          "Who caused a previous fire",
          "The fire hazards and people at risk, and the measures needed to reduce the risk",
          "The cost of fire damage",
          "Which fire extinguisher is the cheapest",
        ],
        correctAnswer: 1,
      },
      {
        id: "fire-safety-7",
        question: "How often should fire drills be carried out on a construction site?",
        options: [
          "Only when the fire service requests one",
          "Once a year",
          "At regular intervals, typically every 6 months as a minimum",
          "Fire drills are not required on construction sites",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-8",
        question: "What colour band identifies a foam fire extinguisher?",
        options: [
          "Blue",
          "Black",
          "Cream",
          "Yellow",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-9",
        question: "What is the purpose of a fire door?",
        options: [
          "To allow quick access for the fire brigade",
          "To resist the spread of fire and smoke for a specified period",
          "To provide ventilation during a fire",
          "To stop people from entering the building",
        ],
        correctAnswer: 1,
      },
      {
        id: "fire-safety-10",
        question: "What should you do at the fire assembly point?",
        options: [
          "Go back into the building to collect your belongings",
          "Wait for the all clear and make sure everyone is accounted for",
          "Leave the site and go home",
          "Start putting out the fire",
        ],
        correctAnswer: 1,
      },
      {
        id: "fire-safety-11",
        question: "Which class of fire involves flammable metals?",
        options: [
          "Class A",
          "Class B",
          "Class C",
          "Class D",
        ],
        correctAnswer: 3,
      },
      {
        id: "fire-safety-12",
        question: "What does the blue band on a fire extinguisher indicate?",
        options: [
          "Water",
          "Foam",
          "Dry powder",
          "CO2",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-13",
        question: "Who is responsible for carrying out a fire risk assessment under the Regulatory Reform (Fire Safety) Order 2005?",
        options: [
          "The fire brigade",
          "The responsible person (usually the employer or person in control of the premises)",
          "Any employee on site",
          "The local council",
        ],
        correctAnswer: 1,
      },
      {
        id: "fire-safety-14",
        question: "What is a 'hot work permit'?",
        options: [
          "A permit to work in hot weather",
          "A formal document controlling work that could cause a fire, such as welding or grinding",
          "A certificate showing a worker can use heating equipment",
          "A licence to operate a furnace",
        ],
        correctAnswer: 1,
      },
      {
        id: "fire-safety-15",
        question: "What is the minimum fire resistance period for a fire door in a means of escape route?",
        options: [
          "10 minutes",
          "20 minutes (FD20)",
          "30 minutes (FD30)",
          "60 minutes (FD60)",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-16",
        question: "Which class of fire involves flammable liquids?",
        options: [
          "Class A",
          "Class B",
          "Class C",
          "Class D",
        ],
        correctAnswer: 1,
      },
      {
        id: "fire-safety-17",
        question: "What should be kept clear at all times on a construction site to allow safe evacuation?",
        options: [
          "Storage areas",
          "Canteen areas",
          "Escape routes and emergency exits",
          "Car parks",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-18",
        question: "Why should flammable materials be stored away from ignition sources?",
        options: [
          "To prevent theft",
          "To keep them dry",
          "To reduce the risk of fire",
          "To make them easier to find",
        ],
        correctAnswer: 2,
      },
      {
        id: "fire-safety-19",
        question: "What should never be used to prop open a fire door?",
        options: [
          "An approved electromagnetic hold-open device linked to the fire alarm",
          "A fire extinguisher or wedge",
          "Nothing; fire doors should always be kept open",
          "A self-closing device",
        ],
        correctAnswer: 1,
      },
      {
        id: "fire-safety-20",
        question: "What type of fire extinguisher has a yellow band and is suitable for cooking oil fires?",
        options: [
          "Water extinguisher",
          "CO2 extinguisher",
          "Wet chemical extinguisher",
          "Dry powder extinguisher",
        ],
        correctAnswer: 2,
      },
    ],
    "health-safety": [
      {
        id: "health-safety-1",
        question: "What does HSE stand for?",
        options: [
          "High Safety Equipment",
          "Health and Safety Executive",
          "Hazard Safety Evaluation",
          "Health Standards for Engineering",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-2",
        question: "What does RIDDOR stand for?",
        options: [
          "Reporting of Injuries, Diseases and Dangerous Occurrences Regulations",
          "Recording of Industrial Diseases and Dangerous Operations Register",
          "Regulation of Industrial Disciplines and Dangerous Outcomes Report",
          "Reporting of Incidents, Damages and Dangerous Outcomes Regulations",
        ],
        correctAnswer: 0,
      },
      {
        id: "health-safety-3",
        question: "What does COSHH stand for?",
        options: [
          "Control of Safety and Health Hazards",
          "Code of Safety and Health in Housing",
          "Control of Substances Hazardous to Health",
          "Care of Substances Harmful to Humans",
        ],
        correctAnswer: 2,
      },
      {
        id: "health-safety-4",
        question: "What is a risk assessment?",
        options: [
          "A list of equipment needed on site",
          "A systematic process of identifying hazards and evaluating the risks arising from them",
          "A record of accidents that have happened on site",
          "A schedule of safety training courses",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-5",
        question: "What is a method statement?",
        options: [
          "A statement of the company's profits",
          "A document describing how a work activity will be carried out safely",
          "A complaint about working conditions",
          "A record of employee qualifications",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-6",
        question: "Under CDM 2015, who has overall responsibility for managing health and safety on a construction project with more than one contractor?",
        options: [
          "The designer",
          "The client",
          "The principal contractor",
          "The site foreman",
        ],
        correctAnswer: 2,
      },
      {
        id: "health-safety-7",
        question: "What does a hazard warning sign with a black skull and crossbones on a yellow background indicate?",
        options: [
          "Flammable material",
          "Toxic or poisonous substance",
          "Radioactive material",
          "Corrosive substance",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-8",
        question: "What colour are mandatory safety signs?",
        options: [
          "Red with white symbols",
          "Yellow with black symbols",
          "Blue with white symbols",
          "Green with white symbols",
        ],
        correctAnswer: 2,
      },
      {
        id: "health-safety-9",
        question: "How soon must a fatality or specified injury be reported under RIDDOR?",
        options: [
          "Within 24 hours",
          "Without delay (immediately by the quickest means)",
          "Within 7 days",
          "Within 14 days",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-10",
        question: "What colour are prohibition signs (e.g. No Smoking)?",
        options: [
          "Blue circle with white symbol",
          "Green rectangle with white symbol",
          "Red circle with a diagonal line through a black symbol",
          "Yellow triangle with black symbol",
        ],
        correctAnswer: 2,
      },
      {
        id: "health-safety-11",
        question: "What is the purpose of a safety induction?",
        options: [
          "To show new workers where the canteen is",
          "To inform workers of site-specific hazards, rules and emergency procedures",
          "To provide workers with their tools",
          "To check workers' driving licences",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-12",
        question: "What is the main purpose of the Health and Safety at Work etc. Act 1974?",
        options: [
          "To set pay rates for construction workers",
          "To secure the health, safety and welfare of persons at work",
          "To regulate building design",
          "To ensure buildings are energy efficient",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-13",
        question: "What does CDM stand for?",
        options: [
          "Construction Design and Management",
          "Control of Dangerous Materials",
          "Construction Duties and Methods",
          "Certified Design Manual",
        ],
        correctAnswer: 0,
      },
      {
        id: "health-safety-14",
        question: "What is a near miss?",
        options: [
          "An accident that results in minor injury",
          "An unplanned event that did not result in injury but had the potential to do so",
          "A successful safety inspection",
          "A planned emergency drill",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-15",
        question: "What colour are safe condition signs (e.g. fire exit)?",
        options: [
          "Red",
          "Yellow",
          "Blue",
          "Green",
        ],
        correctAnswer: 3,
      },
      {
        id: "health-safety-16",
        question: "Who should you report an unsafe condition to on a construction site?",
        options: [
          "The local council",
          "Your site supervisor or manager",
          "The police",
          "Your family",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-17",
        question: "What is the hierarchy of control for managing risks?",
        options: [
          "PPE, reduce, eliminate, isolate, control",
          "Eliminate, substitute, engineering controls, administrative controls, PPE",
          "Assess, record, ignore, review, close",
          "Report, investigate, blame, fine, dismiss",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-18",
        question: "Under RIDDOR, an over-7-day incapacitation must be reported within how many days?",
        options: [
          "7 days",
          "10 days",
          "15 days",
          "21 days",
        ],
        correctAnswer: 2,
      },
      {
        id: "health-safety-19",
        question: "What is the purpose of a toolbox talk?",
        options: [
          "To show workers how to use a new toolbox",
          "A short safety briefing on a specific hazard or topic relevant to the work being carried out",
          "A meeting to discuss pay rises",
          "A training session on tool maintenance only",
        ],
        correctAnswer: 1,
      },
      {
        id: "health-safety-20",
        question: "What does a yellow triangle sign with a black symbol indicate?",
        options: [
          "A mandatory instruction",
          "A safe condition",
          "A warning of a hazard",
          "A prohibition",
        ],
        correctAnswer: 2,
      },
    ],
    "manual-handling": [
      {
        id: "manual-handling-1",
        question: "What does the acronym TILE stand for in manual handling assessment?",
        options: [
          "Task, Individual, Load, Environment",
          "Training, Inspection, Lifting, Equipment",
          "Task, Inspection, Load, Equipment",
          "Training, Individual, Lifting, Environment",
        ],
        correctAnswer: 0,
      },
      {
        id: "manual-handling-2",
        question: "What is the first thing an employer should do to reduce manual handling risks?",
        options: [
          "Provide back supports to all workers",
          "Avoid the need for hazardous manual handling so far as is reasonably practicable",
          "Train all workers in manual handling",
          "Reduce the weight of all loads by 50%",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-3",
        question: "When lifting a load from the ground, what is the correct technique?",
        options: [
          "Bend your back and keep your legs straight",
          "Twist your body to pick up the load",
          "Bend your knees, keep your back straight and lift with your legs",
          "Lift the load above your head first",
        ],
        correctAnswer: 2,
      },
      {
        id: "manual-handling-4",
        question: "What legislation covers manual handling in the workplace?",
        options: [
          "The Lifting Operations and Lifting Equipment Regulations 1998",
          "The Manual Handling Operations Regulations 1992",
          "The Health and Safety at Work Act 1974 only",
          "The Provision and Use of Work Equipment Regulations 1998",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-5",
        question: "What is the recommended maximum weight for a man to lift under ideal conditions according to HSE guidance?",
        options: [
          "15 kg",
          "20 kg",
          "25 kg",
          "35 kg",
        ],
        correctAnswer: 2,
      },
      {
        id: "manual-handling-6",
        question: "Which part of the body is most commonly injured during manual handling?",
        options: [
          "Arms",
          "Legs",
          "Lower back",
          "Neck",
        ],
        correctAnswer: 2,
      },
      {
        id: "manual-handling-7",
        question: "What should you do if a load is too heavy for one person?",
        options: [
          "Drag it along the floor",
          "Lift it anyway and work through the pain",
          "Get help from others or use mechanical aids",
          "Leave it where it is permanently",
        ],
        correctAnswer: 2,
      },
      {
        id: "manual-handling-8",
        question: "Why should you keep the load close to your body when lifting?",
        options: [
          "To keep it warm",
          "To reduce the strain on your back and arms",
          "To prevent the load from getting dirty",
          "To block other workers' view",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-9",
        question: "What should you check before lifting a load?",
        options: [
          "The colour of the load",
          "The route is clear, the load is stable, and you can manage the weight",
          "Whether your supervisor is watching",
          "The time of day",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-10",
        question: "What type of injury can result from poor manual handling over time?",
        options: [
          "Sunburn",
          "Musculoskeletal disorders (MSDs)",
          "Chemical burns",
          "Hearing loss",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-11",
        question: "When carrying a load, where should you look?",
        options: [
          "At the load",
          "At your feet",
          "Ahead in the direction of travel",
          "Behind you",
        ],
        correctAnswer: 2,
      },
      {
        id: "manual-handling-12",
        question: "What does the 'I' in TILE stand for?",
        options: [
          "Inspection",
          "Individual",
          "Incident",
          "Instruction",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-13",
        question: "Which of these is a risk factor relating to the 'Environment' in TILE?",
        options: [
          "The worker's fitness level",
          "The weight of the load",
          "Uneven or slippery floors",
          "Whether the load has handles",
        ],
        correctAnswer: 2,
      },
      {
        id: "manual-handling-14",
        question: "What is the purpose of a kinetic lifting technique?",
        options: [
          "To lift loads as fast as possible",
          "To use the body's natural movements and leverage to lift safely",
          "To lift loads above shoulder height",
          "To carry loads while running",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-15",
        question: "Why should twisting movements be avoided when lifting?",
        options: [
          "They make you dizzy",
          "They increase the risk of spinal injury",
          "They are too slow",
          "They are against company policy only",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-16",
        question: "What is a mechanical handling aid?",
        options: [
          "A colleague who helps you lift",
          "Equipment such as a trolley, sack truck or forklift used to move loads",
          "A type of back support belt",
          "A manual handling training course",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-17",
        question: "When team lifting, what is most important?",
        options: [
          "That the tallest person takes the heaviest end",
          "That one person coordinates and gives clear instructions",
          "That everyone lifts at different times",
          "That no one communicates to avoid confusion",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-18",
        question: "What is the recommended maximum weight for a woman to lift under ideal conditions according to HSE guidance?",
        options: [
          "10 kg",
          "16 kg",
          "20 kg",
          "25 kg",
        ],
        correctAnswer: 1,
      },
      {
        id: "manual-handling-19",
        question: "Which of these is an example of a 'Task' risk factor in TILE?",
        options: [
          "Wet floor surfaces",
          "The worker having a pre-existing back condition",
          "Repetitive lifting or holding loads away from the body",
          "The load being an awkward shape",
        ],
        correctAnswer: 2,
      },
      {
        id: "manual-handling-20",
        question: "What should you do if you feel pain while lifting a load?",
        options: [
          "Continue lifting but take painkillers later",
          "Stop lifting, put the load down safely and report the issue",
          "Ask someone else to take over without telling them about the issue",
          "Ignore it as minor pain is normal",
        ],
        correctAnswer: 1,
      },
    ],
    ppe: [
      {
        id: "ppe-1",
        question: "What does PPE stand for?",
        options: [
          "Personal Protective Equipment",
          "Personal Prevention Equipment",
          "Protective Personnel Equipment",
          "Private Protective Enclosure",
        ],
        correctAnswer: 0,
      },
      {
        id: "ppe-2",
        question: "Who is responsible for providing PPE on a construction site?",
        options: [
          "The employee",
          "The employer",
          "The local council",
          "The HSE",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-3",
        question: "When should PPE be used according to the hierarchy of control?",
        options: [
          "As the first line of defence",
          "Only when working outdoors",
          "As a last resort when risks cannot be adequately controlled by other means",
          "Only during emergencies",
        ],
        correctAnswer: 2,
      },
      {
        id: "ppe-4",
        question: "What type of PPE protects against respiratory hazards such as dust?",
        options: [
          "Safety goggles",
          "Ear defenders",
          "RPE (Respiratory Protective Equipment) such as dust masks or respirators",
          "Steel toe-capped boots",
        ],
        correctAnswer: 2,
      },
      {
        id: "ppe-5",
        question: "What legislation governs the use of PPE in the workplace?",
        options: [
          "The Personal Protective Equipment at Work Regulations 2022",
          "The Health and Safety at Work Act 1974 only",
          "The Manual Handling Operations Regulations 1992",
          "The Building Act 1984",
        ],
        correctAnswer: 0,
      },
      {
        id: "ppe-6",
        question: "What is an employee's duty regarding PPE?",
        options: [
          "To buy their own PPE",
          "To use PPE properly as instructed, report defects, and return it after use",
          "To share PPE with colleagues",
          "To decide whether or not to wear it",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-7",
        question: "What should you do if your PPE is damaged?",
        options: [
          "Continue using it until a replacement arrives",
          "Repair it yourself with tape",
          "Stop using it, report the damage and get a replacement before continuing work",
          "Borrow a colleague's PPE",
        ],
        correctAnswer: 2,
      },
      {
        id: "ppe-8",
        question: "What type of PPE should be worn to protect hearing on a noisy construction site?",
        options: [
          "Safety glasses",
          "Hard hat",
          "Ear plugs or ear defenders",
          "High-visibility vest",
        ],
        correctAnswer: 2,
      },
      {
        id: "ppe-9",
        question: "What does RPE stand for?",
        options: [
          "Registered Protection Equipment",
          "Respiratory Protective Equipment",
          "Required Personal Equipment",
          "Regulated Protection Enclosure",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-10",
        question: "Why must RPE be face-fit tested?",
        options: [
          "To check the colour matches the uniform",
          "To ensure it provides an adequate seal and protects the wearer",
          "To see if it is comfortable",
          "To determine its expiry date",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-11",
        question: "What is the minimum standard of head protection required on most construction sites?",
        options: [
          "A baseball cap",
          "A bump cap",
          "An industrial safety helmet complying with EN 397",
          "A sun hat",
        ],
        correctAnswer: 2,
      },
      {
        id: "ppe-12",
        question: "What type of gloves should be worn when handling cement?",
        options: [
          "Cotton gardening gloves",
          "Latex or rubber gloves that are alkali-resistant",
          "No gloves are needed for cement",
          "Welding gauntlets",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-13",
        question: "What does a CE or UKCA mark on PPE indicate?",
        options: [
          "The PPE was made in the EU or UK",
          "The PPE meets the required safety and performance standards",
          "The PPE is second-hand",
          "The PPE is only for training purposes",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-14",
        question: "When should safety footwear with steel toe caps be worn on a construction site?",
        options: [
          "Only when carrying heavy loads",
          "Only in bad weather",
          "At all times when on site",
          "Only when your supervisor tells you to",
        ],
        correctAnswer: 2,
      },
      {
        id: "ppe-15",
        question: "What is the purpose of high-visibility clothing?",
        options: [
          "To keep you warm",
          "To make you visible to others, especially moving vehicles and plant",
          "To protect against chemical splashes",
          "To identify your trade",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-16",
        question: "Who should carry out an assessment to determine which PPE is needed?",
        options: [
          "The employee",
          "The employer (or a competent person on their behalf)",
          "The PPE manufacturer",
          "The HSE inspector",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-17",
        question: "What type of eye protection is most suitable when using a disc cutter?",
        options: [
          "Prescription glasses",
          "Sunglasses",
          "Safety goggles or a full-face visor",
          "No eye protection is needed with a disc cutter",
        ],
        correctAnswer: 2,
      },
      {
        id: "ppe-18",
        question: "Under the PPE at Work Regulations 2022, who must pay for PPE provided to workers?",
        options: [
          "The employee",
          "The employer must provide it free of charge",
          "The cost is shared equally",
          "The government pays for it",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-19",
        question: "How should PPE be stored when not in use?",
        options: [
          "Left on the floor near the work area",
          "In a clean, dry place as recommended by the manufacturer",
          "In the back of a vehicle",
          "Anywhere convenient",
        ],
        correctAnswer: 1,
      },
      {
        id: "ppe-20",
        question: "What change did the PPE at Work Regulations 2022 introduce compared to the 1992 regulations?",
        options: [
          "PPE is no longer required on construction sites",
          "Employers no longer need to provide PPE",
          "The duty to provide PPE was extended to cover limb (b) workers (workers who are not employees)",
          "PPE only needs to be provided to managers",
        ],
        correctAnswer: 2,
      },
    ],
    tools: [
      {
        id: "tools-1",
        question: "What does PAT stand for?",
        options: [
          "Personal Assessment Test",
          "Portable Appliance Testing",
          "Power Application Tool",
          "Periodic Approval Test",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-2",
        question: "What should you do before using any power tool on site?",
        options: [
          "Check it has been PAT tested and visually inspect it for damage",
          "Use it straight away to save time",
          "Ask a colleague if it works",
          "Only check it at the end of the day",
        ],
        correctAnswer: 0,
      },
      {
        id: "tools-3",
        question: "What voltage should portable tools on a construction site ideally operate at?",
        options: [
          "230V",
          "415V",
          "110V (via a step-down transformer)",
          "12V",
        ],
        correctAnswer: 2,
      },
      {
        id: "tools-4",
        question: "What colour is the casing of a 110V power tool plug?",
        options: [
          "Blue",
          "Red",
          "Yellow",
          "Green",
        ],
        correctAnswer: 2,
      },
      {
        id: "tools-5",
        question: "Who is allowed to change an abrasive wheel on a grinding machine?",
        options: [
          "Anyone on site",
          "Only a person who has been trained and appointed to do so",
          "Only the site manager",
          "Only the manufacturer",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-6",
        question: "What is the main danger of using a damaged electrical cable?",
        options: [
          "The tool will be less powerful",
          "Risk of electric shock or electrocution",
          "The cable may be too short",
          "The tool will overheat slightly",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-7",
        question: "What should you do with a defective tool?",
        options: [
          "Continue using it carefully",
          "Label it as defective, take it out of service and report it",
          "Give it to a less experienced worker",
          "Try to repair it yourself",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-8",
        question: "What is the purpose of a residual current device (RCD)?",
        options: [
          "To increase the power output of a tool",
          "To detect an imbalance in the electrical current and cut the supply to reduce the risk of electrocution",
          "To make tools run more quietly",
          "To charge battery-powered tools",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-9",
        question: "What must be checked before using a cartridge-operated tool (e.g. nail gun)?",
        options: [
          "That it is loaded with the correct cartridge and the user is trained and authorised",
          "That anyone nearby is wearing a hard hat",
          "That the battery is fully charged",
          "Nothing; they are safe to use by anyone",
        ],
        correctAnswer: 0,
      },
      {
        id: "tools-10",
        question: "What is the main risk when using a disc cutter or angle grinder?",
        options: [
          "Noise pollution only",
          "Disc shattering, sparks, and contact with the rotating disc causing serious injury",
          "The tool overheating",
          "Running out of battery",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-11",
        question: "How should hand tools such as chisels be maintained?",
        options: [
          "They never need maintenance",
          "They should be kept sharp, clean and in good condition with handles checked regularly",
          "They should be stored loose in a bag",
          "They should be oiled daily regardless of use",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-12",
        question: "What is the danger of using a mushroomed head on a cold chisel?",
        options: [
          "It will be too sharp",
          "Metal fragments could fly off and cause eye injuries",
          "It will not work at all",
          "It could cause the chisel to rust",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-13",
        question: "What regulation governs the use of work equipment including tools?",
        options: [
          "The Building Regulations 2010",
          "PUWER (Provision and Use of Work Equipment Regulations 1998)",
          "RIDDOR 2013",
          "COSHH 2002",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-14",
        question: "What precaution should be taken before drilling into a wall?",
        options: [
          "Remove all PPE",
          "Check for hidden services (electrical cables and water pipes) using a cable/pipe detector",
          "Drill at the fastest speed possible",
          "No precautions are needed for drilling",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-15",
        question: "What safety device should be fitted to a bench-mounted grinding wheel?",
        options: [
          "A speed controller only",
          "An adjustable guard and tool rest",
          "A dust bag only",
          "No safety device is required",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-16",
        question: "What should you never do when using a portable electric drill?",
        options: [
          "Wear safety glasses",
          "Hold the workpiece securely",
          "Wear loose clothing, gloves, or jewellery that could get caught in the chuck",
          "Use the correct drill bit for the material",
        ],
        correctAnswer: 2,
      },
      {
        id: "tools-17",
        question: "How often should power tools on a construction site be visually inspected by the user?",
        options: [
          "Once a month",
          "Once a week",
          "Before each use",
          "Only after an accident",
        ],
        correctAnswer: 2,
      },
      {
        id: "tools-18",
        question: "What is a Class II (double insulated) power tool?",
        options: [
          "A tool that requires an earth wire",
          "A tool with extra insulation that does not require an earth connection",
          "A tool that only works on 415V",
          "A tool designed for underwater use",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-19",
        question: "What should be done before carrying out any maintenance on a power tool?",
        options: [
          "Run the tool at full speed",
          "Isolate the tool from its power supply (unplug or remove battery)",
          "Ask a colleague to hold the tool steady",
          "No special precautions are needed",
        ],
        correctAnswer: 1,
      },
      {
        id: "tools-20",
        question: "Why is it important to use the correct RPM-rated disc on an angle grinder?",
        options: [
          "To ensure the colour matches the grinder",
          "Using a disc with a lower RPM rating than the grinder can cause the disc to shatter",
          "It makes no difference what disc is used",
          "To reduce the price of consumables",
        ],
        correctAnswer: 1,
      },
    ],
    "working-heights": [
      {
        id: "working-heights-1",
        question: "What is the primary legislation governing working at height in the UK?",
        options: [
          "The Health and Safety at Work Act 1974",
          "The Work at Height Regulations 2005",
          "The Building Regulations 2010",
          "The Lifting Operations Regulations 1998",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-2",
        question: "What is the first principle of the Work at Height Regulations?",
        options: [
          "Always use a harness",
          "Avoid work at height where it is reasonably practicable to do so",
          "Always use scaffolding",
          "Only work at height on dry days",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-3",
        question: "What is edge protection?",
        options: [
          "PPE worn on the arms",
          "Guard rails, toe boards and barriers to prevent falls from edges",
          "Sharpening tools before use",
          "Covering sharp corners on materials",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-4",
        question: "What is the minimum height of a top guard rail on edge protection?",
        options: [
          "500 mm",
          "750 mm",
          "950 mm",
          "1200 mm",
        ],
        correctAnswer: 2,
      },
      {
        id: "working-heights-5",
        question: "Who should inspect scaffolding before it is used?",
        options: [
          "Any labourer",
          "A competent person",
          "The client",
          "The delivery driver",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-6",
        question: "How often must scaffolding be inspected under the Work at Height Regulations?",
        options: [
          "Once a month",
          "Before first use, at least every 7 days, and after any event that could affect stability",
          "Only before first use",
          "Once every 14 days",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-7",
        question: "What angle should a leaning ladder be placed at?",
        options: [
          "90 degrees (vertical)",
          "75 degrees (a ratio of 1 out for every 4 up)",
          "60 degrees",
          "45 degrees",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-8",
        question: "When is it acceptable to use a ladder for work at height?",
        options: [
          "For any task at height",
          "Only for short-duration, light work where the risk is low",
          "Only for work above 10 metres",
          "Ladders should never be used for work at height",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-9",
        question: "What is a harness arrest system designed to do?",
        options: [
          "Prevent a worker from reaching an edge",
          "Arrest (stop) a fall and limit the forces on the body",
          "Allow a worker to swing between structures",
          "Carry tools at height",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-10",
        question: "What is a fragile surface?",
        options: [
          "Any painted surface",
          "A surface that is liable to break if a person's weight is applied to it",
          "A surface that is slippery when wet",
          "A surface that has been recently repaired",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-11",
        question: "What must be in place near fragile surfaces such as roof lights?",
        options: [
          "Warning signs and barriers or covers to prevent people walking on them",
          "Bright paint to make them visible",
          "Nothing; fragile surfaces are not dangerous",
          "Extra lighting only",
        ],
        correctAnswer: 0,
      },
      {
        id: "working-heights-12",
        question: "What is a Mobile Elevating Work Platform (MEWP)?",
        options: [
          "A type of crane",
          "A machine used to provide a safe working platform at height, such as a cherry picker or scissor lift",
          "A portable ladder system",
          "A scaffolding tower on wheels",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-13",
        question: "What is the purpose of toe boards on scaffolding?",
        options: [
          "To provide a step up onto the platform",
          "To prevent materials and tools from falling from the edge of the platform",
          "To stop workers from bending down",
          "To hold the scaffold together",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-14",
        question: "What should be done before erecting a scaffold tower?",
        options: [
          "Nothing; scaffold towers are always safe",
          "Check the ground is firm and level, and follow the manufacturer's instructions",
          "Ask the client for permission only",
          "Paint the tower a bright colour",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-15",
        question: "When using a ladder, how far should it extend above the landing point?",
        options: [
          "At least 0.5 metres (approximately 3 rungs)",
          "At least 1 metre (approximately 5 rungs)",
          "At least 2 metres",
          "It does not need to extend above the landing point",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-16",
        question: "What is a safety net designed to do?",
        options: [
          "Stop people from climbing",
          "Catch a person or materials in the event of a fall",
          "Provide shade from the sun",
          "Hold scaffold boards in place",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-17",
        question: "What should you never do on a ladder?",
        options: [
          "Maintain three points of contact",
          "Face the ladder when climbing",
          "Overreach or lean to one side",
          "Inspect the ladder before use",
        ],
        correctAnswer: 2,
      },
      {
        id: "working-heights-18",
        question: "What is a scaffold handover certificate (scaff tag)?",
        options: [
          "A price tag on the scaffold",
          "A document or tag confirming the scaffold has been inspected and is safe to use",
          "A name tag for the scaffolder",
          "A delivery receipt for scaffold materials",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-19",
        question: "Who should carry out scaffold erection and dismantling?",
        options: [
          "Any site worker",
          "Trained and competent scaffolders under the supervision of a competent person",
          "The client's representative",
          "Only the site manager",
        ],
        correctAnswer: 1,
      },
      {
        id: "working-heights-20",
        question: "What must an employer do if work at height cannot be avoided?",
        options: [
          "Cancel the project",
          "Use proper work equipment and measures to prevent falls, and minimise the distance and consequences of any fall",
          "Simply tell workers to be careful",
          "Only carry out the work in summer",
        ],
        correctAnswer: 1,
      },
    ],
  },
  "first-aid": {
    efaw: [
      {
        ac: "1.1",
        questions: [
          {
            id: "efaw-1.1-1",
            question: "Which of the following is a key responsibility of a first aider?",
            options: [
              "Prescribing medication",
              "Assessing an incident and prioritising treatment",
              "Diagnosing medical conditions",
              "Discharging casualties from hospital",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.1-2",
            question: "Which task is part of a first aider’s role after first aid has been given?",
            options: [
              "Sharing incident details with colleagues for discussion",
              "Recording incidents and actions taken",
              "Destroying all notes to protect privacy",
              "Waiting for a manager to complete all records",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.1-3",
            question: "A first aider’s responsibilities may include which of the following?",
            options: [
              "Preventing cross-infection and using available equipment safely",
              "Carrying out X-rays",
              "Issuing fit notes",
              "Giving prescription-only medicines",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.1-4",
            question: "Which is an appropriate responsibility of a first aider following a serious incident?",
            options: [
              "Ignoring their own reaction and returning to work immediately",
              "Dealing with post-incident stress appropriately",
              "Making public statements about the casualty",
              "Deciding on disciplinary action",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.2",
        questions: [
          {
            id: "efaw-1.2-1",
            question: "What is the most appropriate way to reduce infection risk when giving first aid?",
            options: [
              "Use PPE and practise good hand hygiene",
              "Reuse gloves if they look clean",
              "Avoid dressings to reduce waste",
              "Wash hands only if blood is visible",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
              "Cotton wool pad",
              "Barrier device",
              "Crepe bandage",
              "Ice pack",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.2-3",
            question: "How should contaminated first aid waste be managed?",
            options: [
              "Put it in a normal bin pocket and dispose later",
              "Dispose of it safely and appropriately",
              "Leave it beside the casualty",
              "Rinse and reuse it",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.2-4",
            question: "To minimise infection risk to self and others, a first aider should:",
            options: [
              "Leave their own cuts uncovered",
              "Cover their own cuts and use appropriate dressings",
              "Avoid cleaning hands after glove removal",
              "Share PPE with colleagues during treatment",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.3",
        questions: [
          {
            id: "efaw-1.3-1",
            question: "Before giving first aid to a conscious casualty, the first aider should, where possible:",
            options: [
              "Ask for consent",
              "Begin treatment without speaking",
              "Wait for written permission only",
              "Ask a bystander to decide",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.3-2",
            question: "Why is consent important in first aid?",
            options: [
              "It replaces the need for risk assessment",
              "It respects the casualty’s choice and autonomy",
              "It guarantees treatment success",
              "It is only needed in hospitals",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.3-3",
            question: "If a casualty is unresponsive and urgent first aid is needed, consent is usually:",
            options: [
              "Refused automatically",
              "Implied consent",
              "Not relevant because help cannot be given",
              "Only given by a colleague",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.3-4",
            question: "A casualty is conscious and refuses first aid. What should the first aider do?",
            options: [
              "Treat anyway if the injury looks serious",
              "Respect the refusal and seek further help if required",
              "Ask witnesses to persuade them physically",
              "Leave without reporting",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "2.1",
        questions: [
          {
            id: "efaw-2.1-1",
            question: "What is the main purpose of a scene survey?",
            options: [
              "To identify hazards and make the area as safe as possible",
              "To diagnose the casualty’s illness",
              "To clean the scene before treatment",
              "To question witnesses in detail first",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.1-2",
            question: "Which action is part of conducting a scene survey?",
            options: [
              "Checking for further danger",
              "Giving medication immediately",
              "Moving all casualties straight away",
              "Starting CPR on every casualty",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
              "The number of casualties and what happened",
              "The casualty’s bank details",
              "The cause of the accident for legal reporting only",
              "The casualty’s GP surgery opening times",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.1-4",
            question: "During a scene survey, a first aider may need to:",
            options: [
              "Delegate tasks and prioritise treatment",
              "Wait for emergency services before doing anything",
              "Ask everyone to leave and lock the area",
              "Treat the loudest casualty first regardless of severity",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.2",
        questions: [
          {
            id: "efaw-2.2-1",
            question: "What is the correct primary survey sequence listed in the indicative content?",
            options: [
              "Response, Airway, Breathing, Circulation, Danger",
              "Danger, Response, Airway, Breathing, Circulation",
              "Airway, Danger, Response, Breathing, Circulation",
              "Danger, Airway, Response, Breathing, Circulation",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
              "Breathing",
              "Circulation",
              "Response",
              "Temperature",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-2.2-3",
            question: "In the DRABC sequence, what comes after checking Response?",
            options: [
              "Airway",
              "Circulation",
              "Pulse",
              "Skin colour",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.2-4",
            question: "Why is a primary survey used in first aid?",
            options: [
              "To identify life-threatening problems in a structured order",
              "To complete paperwork before treatment",
              "To diagnose all injuries fully",
              "To decide whether to transport the casualty",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.3",
        questions: [
          {
            id: "efaw-2.3-1",
            question: "Which is an appropriate way to summon assistance in an emergency?",
            options: [
              "Shout for help",
              "Wait silently for someone to notice",
              "Send a text message only",
              "Leave without telling anyone",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.3-2",
            question: "What is an appropriate method for contacting emergency services when help is needed urgently?",
            options: [
              "Call 999/112 via speakerphone or ask a bystander to call",
              "Call only 111 for all emergencies",
              "Wait until treatment is finished before calling",
              "Only call if a manager gives permission",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.3-3",
            question: "If alone, a first aider may need to leave the casualty in order to:",
            options: [
              "Get a drink and return later",
              "Call 999/112 when no other option is available",
              "Avoid dealing with the incident",
              "Find someone to complete paperwork",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
              "NHS 111",
              "DVLA",
              "Citizens Advice",
              "HMRC",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.1",
        questions: [
          {
            id: "efaw-3.1-1",
            question: "CPR should be started when a casualty is unresponsive and:",
            options: [
              "Breathing normally",
              "Not breathing or not breathing normally",
              "Complaining of pain",
              "Feeling dizzy",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.1-2",
            question: "Which breathing pattern is specifically included as a reason to start CPR?",
            options: [
              "Fast breathing after exercise",
              "Agonal breathing (not breathing normally)",
              "Quiet sleep breathing",
              "Yawning",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.1-3",
            question: "An unresponsive casualty is making occasional gasping sounds. What should the first aider recognise?",
            options: [
              "Normal breathing has returned",
              "CPR is not needed",
              "This may be agonal breathing and CPR may be required",
              "The casualty is choking only",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.1-4",
            question: "Which statement best matches the indicative content for starting CPR?",
            options: [
              "Start CPR only if there is no pulse",
              "Start CPR when unresponsive and not breathing or not breathing normally",
              "Start CPR for any unconscious casualty",
              "Start CPR only after 10 minutes of monitoring",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.2",
        questions: [
          {
            id: "efaw-3.2-1",
            question: "What is the correct compression to ventilation ratio for adult CPR?",
            options: [
              "15:2",
              "20:2",
              "30:2",
              "10:1",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.2-2",
            question: "What is the recommended adult chest compression depth during CPR?",
            options: [
              "2 to 3 cm",
              "4 cm",
              "5 to 6 cm",
              "More than 7 cm",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.2-3",
            question: "What is the recommended chest compression rate for adult CPR?",
            options: [
              "60 to 80 per minute",
              "80 to 100 per minute",
              "100 to 120 per minute",
              "120 to 140 per minute",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.2-4",
            question: "Which statement about rescue breaths is correct?",
            options: [
              "Blow steadily for about 1 second to make the chest rise",
              "Deliver each breath as fast as possible",
              "Give 5 breaths before any compressions",
              "Chest rise is not important",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.3",
        questions: [
          {
            id: "efaw-3.3-1",
            question: "When is the recovery position usually appropriate?",
            options: [
              "When the casualty is unresponsive, breathing normally and does not need CPR",
              "When the casualty is not breathing normally",
              "When the casualty is choking and conscious",
              "When the casualty is fully alert and walking",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.3-2",
            question: "A casualty has a lowered level of response but is breathing normally and is uninjured. What is the most appropriate action?",
            options: [
              "Start CPR",
              "Place in the recovery position",
              "Sit them upright unsupported",
              "Give food and drink",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.3-3",
            question: "Which casualty may still need to be placed in the recovery position despite injury?",
            options: [
              "A casualty whose airway is at risk from fluids",
              "A casualty who is fully conscious and talking normally",
              "A casualty with a bruise only",
              "A casualty who is walking around",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.3-4",
            question: "Why might an injured casualty be placed in the recovery position?",
            options: [
              "To improve comfort only",
              "If the airway is at risk or the first aider must leave briefly to get help",
              "To stop all bleeding",
              "To avoid calling emergency services",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.4",
        questions: [
          {
            id: "efaw-3.4-1",
            question: "What is the main aim of placing a casualty in the recovery position?",
            options: [
              "To make them sleep",
              "To maintain a stable, open, draining airway",
              "To reduce all pain immediately",
              "To avoid monitoring breathing",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.4-2",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
              "Once positioned, no further checks are needed",
              "Airway and breathing should be continually monitored",
              "Breathing should be checked only every 30 minutes",
              "Monitoring is only needed if the casualty is elderly",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
              "Onto the opposite side every 30 minutes",
              "Every 5 minutes",
              "Only if they wake up",
              "Only when emergency services arrive",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.4-4",
            question: "A heavily pregnant casualty requiring the recovery position should be placed on:",
            options: [
              "Their right side",
              "Their back",
              "Their left side",
              "Their front",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "3.5",
        questions: [
          {
            id: "efaw-3.5-1",
            question: "Why must breathing be monitored continually in the recovery position?",
            options: [
              "To ensure cardiac arrest can be identified immediately",
              "To reduce bruising",
              "To help the casualty sleep",
              "To avoid calling emergency services",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.5-2",
            question: "What should the first aider keep checking in a casualty in the recovery position?",
            options: [
              "Normal breathing",
              "Shoe size",
              "Appetite",
              "Blood group",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.5-3",
            question: "If a casualty in the recovery position stops breathing normally, the first aider should:",
            options: [
              "Continue to monitor and wait",
              "Reassess and begin CPR as appropriate",
              "Give a drink",
              "Turn them onto their front",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
              "Complete records accurately",
              "Detect deterioration quickly",
              "Reduce anxiety in bystanders only",
              "Avoid moving the casualty again",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.6",
        questions: [
          {
            id: "efaw-3.6-1",
            question: "During a generalised seizure, the first aider should:",
            options: [
              "Restrain the casualty firmly",
              "Keep the casualty safe by removing nearby dangers",
              "Put something in the casualty’s mouth",
              "Force them into the recovery position immediately",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.6-2",
            question: "What important information should a first aider note during a seizure?",
            options: [
              "The casualty’s eye colour",
              "The time the seizure started and its duration",
              "The casualty’s address history",
              "What the casualty ate last week",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
              "Offer food immediately",
              "Open the airway and check breathing",
              "Sit the casualty upright straight away",
              "Leave them alone to recover",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
              "Determining when to call 999/112",
              "Preventing all movement by holding the casualty down",
              "Giving a drink during the seizure",
              "Placing fingers in the mouth",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.1",
        questions: [
          {
            id: "efaw-4.1-1",
            question: "Which sign suggests mild choking?",
            options: [
              "The casualty can cough, speak and breathe",
              "The casualty is unconscious",
              "The casualty cannot speak at all",
              "The casualty is unable to breathe",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
              "Effective coughing and clear speech",
              "Inability to cough effectively and inability to speak",
              "Normal breathing and conversation",
              "Mild throat discomfort only",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-4.1-3",
            question: "A casualty is in visible distress and struggling to breathe. Which condition should be suspected?",
            options: [
              "Mild bruising",
              "Severe choking",
              "Minor burn",
              "Nosebleed",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-4.1-4",
            question: "Which of the following may indicate severe choking?",
            options: [
              "Able to breathe and talk normally",
              "Unconsciousness",
              "Sneezing repeatedly",
              "Small cough after eating",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "4.2",
        questions: [
          {
            id: "efaw-4.2-1",
            question: "What is the first action for a casualty with mild choking who can cough effectively?",
            options: [
              "Give abdominal thrusts immediately",
              "Encourage them to cough",
              "Start CPR",
              "Give water",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-4.2-2",
            question: "If severe choking is present and coughing is ineffective, the first aider should give:",
            options: [
              "Up to 5 back blows",
              "Rescue breaths first",
              "A cold compress",
              "A drink of water",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-4.2-3",
            question: "If back blows do not clear the obstruction in a conscious adult, what is the next step?",
            options: [
              "Up to 5 abdominal thrusts",
              "Blind finger sweep",
              "Lie the casualty flat and wait",
              "Ask them to eat bread",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-4.2-4",
            question: "If required during choking first aid, the first aider should:",
            options: [
              "Call 999/112 and provide CPR if the casualty becomes unconscious",
              "Avoid calling emergency services until 20 minutes have passed",
              "Continue abdominal thrusts only after unconsciousness",
              "Give a drink to wash the obstruction down",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "5.1",
        questions: [
          {
            id: "efaw-5.1-1",
            question: "Which description best matches arterial bleeding?",
            options: [
              "Blood trickles slowly from the wound",
              "Blood spurts in time with the heartbeat and may be under pressure",
              "Blood is dry around the wound edges",
              "Blood appears only after dressing removal",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-5.1-2",
            question: "Why is severe arterial bleeding considered life-threatening?",
            options: [
              "Because it always stops on its own",
              "Because rapid blood loss can occur",
              "Because it causes bruising only",
              "Because it is always painless",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
              "Blood flows profusely from the wound",
              "Blood spurts in short bursts with the heartbeat only",
              "Blood trickles lightly from a graze",
              "No visible bleeding occurs",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
              "It is usually life-threatening",
              "Blood usually trickles and is not normally life-threatening",
              "It always requires a tourniquet",
              "It causes blood to spurt under pressure",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "5.2",
        questions: [
          {
            id: "efaw-5.2-1",
            question: "When giving first aid for external bleeding, which approach helps reduce infection risk?",
            options: [
              "Aseptic technique where possible",
              "Touching the wound directly with bare hands",
              "Reusing soiled dressings",
              "Cleaning the wound with unclean cloths",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-5.2-2",
            question: "Which action is appropriate when managing a casualty with external bleeding?",
            options: [
              "Sit or lay the casualty and examine the wound",
              "Make them stand and walk around",
              "Delay looking at the wound until paperwork is complete",
              "Give food and drink immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
              "Apply direct pressure onto (or into) the wound and dress it",
              "Massage around the wound",
              "Apply heat before pressure",
              "Leave the wound uncovered to air dry",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-5.2-4",
            question: "Which may be included in treatment for catastrophic bleeding?",
            options: [
              "Cold compress only",
              "Wound packing or tourniquet application",
              "Adhesive plaster only",
              "Elevation only",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "6.1",
        questions: [
          {
            id: "efaw-6.1-1",
            question: "Which is a common sign of hypovolaemic shock?",
            options: [
              "Pale, clammy skin",
              "Warm, dry flushed skin",
              "Slow deep breathing",
              "Reduced pulse rate",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.1-2",
            question: "Which breathing pattern may suggest hypovolaemic shock?",
            options: [
              "Fast, shallow breathing",
              "Slow, regular breathing after exercise",
              "Snoring while asleep",
              "Breath-holding on command",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
              "Rise in pulse rate",
              "Pulse stops immediately in all cases",
              "Pulse becomes permanently irregular only",
              "Pulse rate always drops",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.1-4",
            question: "Which symptom may indicate shock when a casualty is upright?",
            options: [
              "Dizziness or passing out when sitting or standing",
              "Increased appetite",
              "Itchy skin only",
              "Earache",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "6.2",
        questions: [
          {
            id: "efaw-6.2-1",
            question: "What is a key first aid priority for hypovolaemic shock?",
            options: [
              "Treat the cause, such as bleeding",
              "Give food and drink",
              "Encourage the casualty to walk",
              "Apply heat directly to the skin",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
              "Casualty positioning and keeping them warm",
              "Sitting them upright for all cases",
              "Asking them to continue working",
              "Giving alcohol to relax them",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.2-3",
            question: "What emergency action may be required for a casualty in shock?",
            options: [
              "Call 999/112",
              "Call only the workplace receptionist",
              "Wait and review after one hour",
              "Call 111 instead of 999/112 in all cases",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.2-4",
            question: "Which combination best matches first aid for hypovolaemic shock?",
            options: [
              "Treat cause, position casualty, keep warm, call 999/112",
              "Give water, sit upright, monitor only",
              "Encourage movement, cool the casualty, delay help",
              "Ignore bleeding and treat pain first",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "7.1",
        questions: [
          {
            id: "efaw-7.1-1",
            question: "What is appropriate first aid for a small cut or graze?",
            options: [
              "Irrigation (cleaning) and dressing",
              "Tourniquet application",
              "Abdominal thrusts",
              "Hot compress for 20 minutes",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-7.1-2",
            question: "What is appropriate first aid for a bruise?",
            options: [
              "Warm bath immediately",
              "Cold compress for 10 minutes",
              "Firm dressing and elevation only",
              "Break the skin to release pressure",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-7.1-3",
            question: "Which sequence best matches first aid for a small splinter (visible and easy to remove)?",
            options: [
              "Cover, ignore, review next week",
              "Clean the area, remove with tweezers, dress",
              "Squeeze the skin hard until it comes out",
              "Cut the skin open with scissors",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-7.1-4",
            question: "Which advice is appropriate for a nosebleed?",
            options: [
              "Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
              "Lie flat, head back, swallow blood",
              "Blow the nose repeatedly while pinching",
              "Put tissue high into the nose and tilt head back",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "7.2",
        questions: [
          {
            id: "efaw-7.2-1",
            question: "What is the recommended cooling time for a minor burn or scald?",
            options: [
              "5 minutes",
              "10 minutes",
              "20 minutes",
              "30 seconds",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-7.2-2",
            question: "During first aid for a minor burn/scald, what should be removed if possible?",
            options: [
              "Stuck clothing only",
              "Jewellery and loose clothing",
              "Blisters",
              "Dressings already applied",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-7.2-3",
            question: "After cooling a minor burn/scald, what is an appropriate next step?",
            options: [
              "Cover the burn appropriately",
              "Apply butter",
              "Burst any blisters",
              "Rub the area dry with cotton wool",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-7.2-4",
            question: "Which is an important part of minor burn/scald first aid?",
            options: [
              "Determining when to seek advice",
              "Applying ice directly",
              "Delaying cooling until pain increases",
              "Covering before cooling",
            ],
            correctAnswer: 0,
          },
        ],
      },
    ],
    epfa: [
      {
        ac: "1.1",
        questions: [
          {
            id: "epfa-1.1-1",
            question: "Which of the following is a key responsibility of a paediatric first aider?",
            options: [
              "Prescribing medicines for children",
              "Assessing an incident and prioritising treatment",
              "Diagnosing medical conditions",
              "Deciding hospital discharge",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-1.1-2",
            question: "Which task is part of a paediatric first aider’s role after giving first aid?",
            options: [
              "Posting details online for parents",
              "Recording incidents and actions taken",
              "Destroying notes immediately",
              "Waiting for a manager to remember events",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-1.1-3",
            question: "A paediatric first aider’s responsibilities may include:",
            options: [
              "Safe use of available equipment and knowledge of paediatric first aid contents",
              "Performing X-rays",
              "Issuing prescriptions",
              "Giving any medicine without instruction",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-1.1-4",
            question: "Which is an appropriate responsibility following a distressing paediatric incident?",
            options: [
              "Ignoring emotional impact completely",
              "Dealing with post-incident stress appropriately",
              "Discussing the child’s details publicly",
              "Blaming colleagues",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.2",
        questions: [
          {
            id: "epfa-1.2-1",
            question: "What is the most appropriate way to reduce infection risk during paediatric first aid?",
            options: [
              "Use PPE and practise good hand hygiene",
              "Reuse gloves if they look clean",
              "Avoid dressings to save time",
              "Wash hands only at the end of the day",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
              "Barrier device",
              "Ice pack",
              "Cotton wool",
              "Sling",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-1.2-3",
            question: "How should contaminated first aid waste be handled?",
            options: [
              "Left beside the casualty",
              "Disposed of safely and appropriately",
              "Rinsed and reused",
              "Put in a pocket for later",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-1.2-4",
            question: "To minimise infection risk to self and others, a paediatric first aider should:",
            options: [
              "Leave their own cuts uncovered",
              "Cover their own cuts and use appropriate dressings",
              "Share PPE between casualties",
              "Avoid hand cleaning after removing gloves",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.3",
        questions: [
          {
            id: "epfa-1.3-1",
            question: "For paediatric first aid treatment, an infant is classed as:",
            options: [
              "Under 6 months old",
              "Under 1 year old",
              "1 to 5 years old",
              "Under 2 years old",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-1.3-2",
            question: "For paediatric first aid treatment, a child is classed as:",
            options: [
              "1 to 12 years only",
              "1 to 16 years only",
              "1 to 18 years old",
              "2 to 18 years old",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-1.3-3",
            question: "Which statement correctly differentiates infant and child for first aid purposes?",
            options: [
              "Infant = under 1 year; child = 1 to 18 years",
              "Infant = under 2 years; child = 2 to 16 years",
              "Infant = under 1 year; child = 1 to 12 years",
              "Infant = newborn only; child = over 5 years",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-1.3-4",
            question: "Why is it important to differentiate between an infant and a child in first aid?",
            options: [
              "Because treatment approaches and techniques may differ",
              "Because only children can receive first aid",
              "Because infants do not require emergency help",
              "Because recovery position is never used for children",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.1",
        questions: [
          {
            id: "epfa-2.1-1",
            question: "What is the main purpose of a scene survey?",
            options: [
              "To identify hazards and make the area as safe as possible",
              "To diagnose the casualty’s illness",
              "To clean the area first",
              "To complete paperwork before treatment",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.1-2",
            question: "Which action is part of a scene survey?",
            options: [
              "Checking for further danger",
              "Giving medication immediately",
              "Moving every casualty straight away",
              "Starting CPR on everyone",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
              "The number of casualties and what happened",
              "The casualty’s school records",
              "The family’s home address history",
              "The child’s favourite food",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.1-4",
            question: "During a scene survey, a paediatric first aider may need to:",
            options: [
              "Prioritise treatment and delegate tasks",
              "Wait for emergency services before doing anything",
              "Treat the noisiest casualty first only",
              "Ignore bystanders completely",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.2",
        questions: [
          {
            id: "epfa-2.2-1",
            question: "What is the correct primary survey sequence listed in the indicative content?",
            options: [
              "Response, Airway, Breathing, Circulation, Danger",
              "Danger, Response, Airway, Breathing, Circulation",
              "Airway, Breathing, Circulation, Danger, Response",
              "Danger, Airway, Response, Breathing, Circulation",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
              "Circulation",
              "Response",
              "Breathing",
              "Temperature",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-2.2-3",
            question: "In the DRABC sequence, what follows Response?",
            options: [
              "Airway",
              "Circulation",
              "Colour",
              "Pulse only",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.2-4",
            question: "Why is a primary survey used?",
            options: [
              "To identify life-threatening problems in a structured order",
              "To replace a head to toe survey",
              "To diagnose all injuries fully",
              "To complete records",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.3",
        questions: [
          {
            id: "epfa-2.3-1",
            question: "Which is an appropriate way to summon assistance in an emergency?",
            options: [
              "Shout for help",
              "Wait quietly",
              "Send a social message only",
              "Leave without telling anyone",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.3-2",
            question: "What is an appropriate method for contacting emergency services urgently?",
            options: [
              "Call 999/112 via speakerphone or ask a bystander to call",
              "Call only 111 for all emergencies",
              "Wait until treatment is finished",
              "Ask permission before every emergency call",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.3-3",
            question: "If alone, a paediatric first aider may need to leave the casualty in order to:",
            options: [
              "Get a drink",
              "Call 999/112 when no other option is available",
              "Avoid the incident",
              "Find paperwork",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
              "NHS 111",
              "DVLA",
              "HMRC",
              "Citizens Advice",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.1",
        questions: [
          {
            id: "epfa-3.1-1",
            question: "CPR should be started when an infant or child is unresponsive and:",
            options: [
              "Breathing normally",
              "Not breathing or not breathing normally",
              "Crying loudly",
              "Sleeping",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.1-2",
            question: "Which breathing pattern is specifically included as a reason to start CPR?",
            options: [
              "Fast breathing after play",
              "Agonal breathing (not breathing normally)",
              "Snoring while sleeping",
              "Hiccups",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.1-3",
            question: "An unresponsive child is making occasional gasping sounds. What should the first aider recognise?",
            options: [
              "Normal breathing has returned",
              "This may be agonal breathing and CPR may be required",
              "The child is just tired",
              "CPR is never used in children",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.1-4",
            question: "Which statement best matches the indicative content for paediatric CPR?",
            options: [
              "Start CPR only if there is no pulse",
              "Start CPR when unresponsive and not breathing or not breathing normally",
              "Start CPR for all sleeping infants",
              "Start CPR only after 10 minutes of observation",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.2",
        questions: [
          {
            id: "epfa-3.2-1",
            question: "Paediatric CPR demonstration must include how many initial rescue breaths?",
            options: [
              "2",
              "3",
              "5",
              "10",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.2-2",
            question: "What compression rate should be used during paediatric CPR?",
            options: [
              "60 to 80 per minute",
              "80 to 100 per minute",
              "100 to 120 per minute",
              "120 to 140 per minute",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.2-3",
            question: "Which statement about paediatric rescue breaths is correct?",
            options: [
              "Blow steadily for about 1 second to make the chest rise",
              "Blow as hard as possible",
              "Rescue breaths are not used in paediatric CPR",
              "Take 20 seconds to deliver 2 breaths",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.2-4",
            question: "When an AED is available during paediatric CPR, the first aider should:",
            options: [
              "Ignore it and continue CPR only",
              "Follow AED instructions and place pads correctly",
              "Wait for a doctor before turning it on",
              "Remove pads if the casualty moves",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.3",
        questions: [
          {
            id: "epfa-3.3-1",
            question: "When is the recovery position usually appropriate for an infant or child?",
            options: [
              "When unresponsive, breathing normally and not needing CPR",
              "When not breathing normally",
              "During severe choking while conscious",
              "When fully alert and walking",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.3-2",
            question: "Which casualty may still need recovery position despite injury?",
            options: [
              "A casualty whose airway is at risk from fluids",
              "A fully alert casualty with a bruise",
              "A casualty who is eating and drinking",
              "A casualty walking normally",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.3-3",
            question: "An infant or child with lowered response, normal breathing and no need for CPR should usually be:",
            options: [
              "Sat upright unsupported",
              "Placed in the recovery position",
              "Given food",
              "Started on CPR",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.3-4",
            question: "Why might an injured infant or child be placed in the recovery position?",
            options: [
              "To avoid calling 999/112",
              "If the airway is at risk or the first aider needs to leave to get help",
              "To stop all bleeding",
              "To wake them up faster",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.4",
        questions: [
          {
            id: "epfa-3.4-1",
            question: "What is the main aim of the recovery position?",
            options: [
              "To make the casualty sleep",
              "To maintain a stable, open, draining airway",
              "To avoid monitoring breathing",
              "To reduce swelling",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.4-2",
            question: "For an infant, placing into the recovery position may include:",
            options: [
              "Holding the infant in a position that maintains an open, draining airway",
              "Lying the infant flat on their back without checks",
              "Sitting the infant upright unsupported",
              "Leaving the infant in a buggy",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
              "Every 5 minutes",
              "Onto the opposite side every 30 minutes",
              "Only if they wake up",
              "Only when parents arrive",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.4-4",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
              "Airway and breathing should be continually monitored",
              "No further checks are needed after positioning",
              "Breathing checks are only needed every hour",
              "Monitoring is only for children, not infants",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.5",
        questions: [
          {
            id: "epfa-3.5-1",
            question: "Why must breathing be monitored continually in the recovery position?",
            options: [
              "To identify cardiac arrest immediately if it occurs",
              "To reduce bruising",
              "To help the casualty sleep",
              "To avoid moving them again",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.5-2",
            question: "What should the paediatric first aider continually check?",
            options: [
              "Normal breathing",
              "Hair colour",
              "Appetite",
              "Weight",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.5-3",
            question: "If an infant or child in the recovery position stops breathing normally, the first aider should:",
            options: [
              "Continue to monitor",
              "Reassess and start CPR as appropriate",
              "Give water",
              "Place on their front",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
              "Detect deterioration quickly",
              "Complete paperwork",
              "Reassure bystanders only",
              "Avoid contacting emergency services",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.6",
        questions: [
          {
            id: "epfa-3.6-1",
            question: "During a generalised seizure, the first aider should:",
            options: [
              "Restrain the casualty",
              "Keep the casualty safe by removing dangers",
              "Put something in the mouth",
              "Force them upright",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.6-2",
            question: "What should be noted during a seizure?",
            options: [
              "School year",
              "Time started and duration",
              "Eye colour",
              "Favourite food",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
              "Offer food immediately",
              "Open the airway and check breathing",
              "Sit the casualty up at once",
              "Leave them alone",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
              "Determining when to call 999/112",
              "Preventing all movement by holding them down",
              "Giving a drink during the seizure",
              "Putting fingers in the mouth",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.1",
        questions: [
          {
            id: "epfa-4.1-1",
            question: "Which sign suggests mild choking in an infant or child?",
            options: [
              "Able to cough, cry/speak and breathe",
              "Unconsciousness",
              "Unable to breathe",
              "Silent distress only",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
              "Effective cough and normal speech/cry",
              "Unable to cough effectively and unable to speak or cry",
              "Mild throat irritation only",
              "Sneezing",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-4.1-3",
            question: "Which of the following may indicate severe choking?",
            options: [
              "Visible distress and struggling to breathe",
              "Talking clearly",
              "Drinking normally",
              "Hiccups after eating",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-4.1-4",
            question: "Which sign may occur in severe choking?",
            options: [
              "Unconsciousness",
              "Strong effective coughing",
              "Normal breathing",
              "Playing normally",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.2",
        questions: [
          {
            id: "epfa-4.2-1",
            question: "What is the first action for mild choking when the infant/child is coughing effectively?",
            options: [
              "Encourage them to cough",
              "Give abdominal thrusts immediately",
              "Start CPR",
              "Give water",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-4.2-2",
            question: "If severe choking is present, what should the first aider give first?",
            options: [
              "Up to 5 back blows",
              "5 rescue breaths",
              "A drink",
              "A cold compress",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-4.2-3",
            question: "If back blows do not clear the obstruction, what may be given next?",
            options: [
              "Up to 5 abdominal thrusts (or chest thrusts for infants)",
              "Blind finger sweeps",
              "Food to swallow",
              "A nose clip",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-4.2-4",
            question: "If the infant or child becomes unconscious during choking, the first aider should:",
            options: [
              "Wait for recovery",
              "Call 999/112 when required and start CPR",
              "Continue back blows only",
              "Sit them upright",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "5.1",
        questions: [
          {
            id: "epfa-5.1-1",
            question: "Which description best matches arterial bleeding?",
            options: [
              "Blood trickles slowly",
              "Blood spurts in time with the heartbeat and may be under pressure",
              "Blood is dry around the wound",
              "No visible bleeding",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-5.1-2",
            question: "Why is severe arterial bleeding life-threatening?",
            options: [
              "It always bruises badly",
              "Rapid blood loss can occur",
              "It is always painful",
              "It always stops quickly",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
              "Blood flows profusely from the wound",
              "Blood trickles from a graze",
              "Blood spurts with the heartbeat only",
              "Blood dries instantly",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
              "It is usually life-threatening",
              "Blood trickles and is not normally life-threatening",
              "It always needs a tourniquet",
              "It spurts under pressure",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "5.2",
        questions: [
          {
            id: "epfa-5.2-1",
            question: "Which approach helps reduce infection risk when treating external bleeding?",
            options: [
              "Aseptic technique where possible",
              "Bare hands on the wound",
              "Reusing dressings",
              "Ignoring contamination",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-5.2-2",
            question: "Which action is appropriate when managing paediatric external bleeding?",
            options: [
              "Sit or lay the casualty and examine the wound",
              "Make them stand and walk",
              "Delay treatment until records are completed",
              "Give food first",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
              "Apply direct pressure onto (or into) the wound and dress it",
              "Massage around the wound",
              "Apply heat before pressure",
              "Leave the wound uncovered",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-5.2-4",
            question: "Which may be included in catastrophic bleeding treatment?",
            options: [
              "Wound packing or tourniquet application",
              "Ice pack only",
              "Plaster only",
              "Elevation only",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "6.1",
        questions: [
          {
            id: "epfa-6.1-1",
            question: "Which is a common sign of hypovolaemic shock?",
            options: [
              "Pale, clammy skin",
              "Warm flushed skin",
              "Slow deep breathing",
              "Reduced pulse rate",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.1-2",
            question: "Which breathing pattern may suggest shock?",
            options: [
              "Fast, shallow breathing",
              "Slow breathing during sleep",
              "Hiccups",
              "Yawning",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
              "Rise in pulse rate",
              "Pulse always drops",
              "No pulse change ever",
              "Pulse becomes normal immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.1-4",
            question: "Which symptom may indicate shock when upright?",
            options: [
              "Dizziness or passing out when sitting or standing",
              "Sneezing",
              "Earache",
              "Toothache",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "6.2",
        questions: [
          {
            id: "epfa-6.2-1",
            question: "What is a key first aid priority in hypovolaemic shock?",
            options: [
              "Treat the cause, such as bleeding",
              "Give food and drink immediately",
              "Encourage walking",
              "Apply heat directly to skin",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
              "Correct casualty positioning and keeping them warm",
              "Sitting upright in all cases",
              "Giving alcohol",
              "Delaying help",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.2-3",
            question: "What emergency action may be required for a child or infant in shock?",
            options: [
              "Call 999/112",
              "Call school office only",
              "Wait an hour",
              "Call 111 instead of 999/112 in all cases",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.2-4",
            question: "Which combination best matches first aid for hypovolaemic shock?",
            options: [
              "Treat cause, position casualty, keep warm, call 999/112",
              "Give water, sit upright, monitor only",
              "Encourage movement, cool casualty, delay help",
              "Ignore bleeding and observe",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "7.1",
        questions: [
          {
            id: "epfa-7.1-1",
            question: "What may be included in first aid for a bite?",
            options: [
              "Irrigation, dressing and seeking medical advice",
              "Abdominal thrusts",
              "Heat and massage",
              "Ignoring if the skin is broken",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-7.1-2",
            question: "What may be included in first aid for a sting?",
            options: [
              "Scraping off the sting and applying an ice pack",
              "Squeezing the sting repeatedly",
              "Covering tightly with a hot dressing",
              "Ignoring allergy symptoms",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-7.1-3",
            question: "If a sting is in the mouth, first aid may include:",
            options: [
              "Giving sips of cold water and monitoring for allergic reaction",
              "Giving hot drinks",
              "Lying flat immediately and sleeping",
              "Scraping the tongue with a spoon",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-7.1-4",
            question: "Which advice is appropriate for a nosebleed in a child?",
            options: [
              "Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
              "Head back, lie flat, swallow blood",
              "Blow the nose repeatedly",
              "Put tissue high into nose and tilt head back",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "extra",
        questions: [
          {
            id: "epfa-extra-1",
            question: "For paediatric CPR, after the initial rescue breaths, the compression to ventilation ratio is:",
            options: [
              "15:2",
              "20:2",
              "30:2",
              "10:1",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-extra-2",
            question: "Which statement is correct for choking first aid in infants?",
            options: [
              "Use abdominal thrusts instead of chest thrusts",
              "Use chest thrusts rather than abdominal thrusts",
              "Give only rescue breaths",
              "Skip back blows",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-extra-3",
            question: "For a bump or bruise in a child, appropriate first aid may include:",
            options: [
              "A cold compress for 10 minutes",
              "Applying heat immediately",
              "Tight bandaging for one hour",
              "Cutting the skin to release pressure",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-extra-4",
            question: "For a small splinter in a child (visible and easy to remove), the correct sequence is:",
            options: [
              "Clean area, remove with tweezers, dress",
              "Squeeze hard, leave open, monitor",
              "Cut skin with scissors, remove, bandage",
              "Cover and ignore",
            ],
            correctAnswer: 0,
          },
        ],
      },
    ],
    faw: [
      {
        ac: "0.0",
        questions: [
          {
            id: "faw-0.0-1",
            question: "When using an AED during CPR, what should the first aider do after attaching the pads?",
            options: [
              "Continue CPR without listening to the AED",
              "Follow the AED's spoken and visual prompts",
              "Remove the pads if the casualty moves",
              "Turn the AED off until emergency services arrive",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-0.0-2",
            question: "Which of the following is the best description of implied consent in first aid?",
            options: [
              "Consent given in writing only",
              "Consent from a manager on behalf of the casualty",
              "Consent assumed when an unresponsive casualty needs urgent first aid",
              "Consent given by any bystander",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-0.0-3",
            question: "Which sign is most likely to indicate severe choking rather than mild choking?",
            options: [
              "The casualty can cough and speak",
              "The casualty can breathe and answer questions",
              "The casualty is unable to speak and struggling to breathe",
              "The casualty has a sore throat after eating",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-0.0-4",
            question: "For a minor burn or scald, what is the recommended initial first aid treatment?",
            options: [
              "Apply ice directly to the burn",
              "Cool the burn under cool running water for 20 minutes",
              "Cover the burn immediately before cooling",
              "Apply butter to soothe the skin",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.1",
        questions: [
          {
            id: "faw-a-1.1-1",
            question: "Which of the following is a key responsibility of a first aider?",
            options: [
              "Prescribing medication",
              "Assessing an incident and prioritising treatment",
              "Diagnosing medical conditions",
              "Discharging casualties from hospital",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.1-2",
            question: "Which task is part of a first aider’s role after first aid has been given?",
            options: [
              "Sharing incident details with colleagues for discussion",
              "Recording incidents and actions taken",
              "Destroying all notes to protect privacy",
              "Waiting for a manager to complete all records",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.1-3",
            question: "A first aider’s responsibilities may include which of the following?",
            options: [
              "Preventing cross-infection and using available equipment safely",
              "Carrying out X-rays",
              "Issuing fit notes",
              "Giving prescription-only medicines",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-1.1-4",
            question: "Which is an appropriate responsibility of a first aider following a serious incident?",
            options: [
              "Ignoring their own reaction and returning to work immediately",
              "Dealing with post-incident stress appropriately",
              "Making public statements about the casualty",
              "Deciding on disciplinary action",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.2",
        questions: [
          {
            id: "faw-a-1.2-1",
            question: "What is the most appropriate way to reduce infection risk when giving first aid?",
            options: [
              "Use PPE and practise good hand hygiene",
              "Reuse gloves if they look clean",
              "Avoid dressings to reduce waste",
              "Wash hands only if blood is visible",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
              "Cotton wool pad",
              "Barrier device",
              "Crepe bandage",
              "Ice pack",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.2-3",
            question: "How should contaminated first aid waste be managed?",
            options: [
              "Put it in a normal bin pocket and dispose later",
              "Dispose of it safely and appropriately",
              "Leave it beside the casualty",
              "Rinse and reuse it",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.2-4",
            question: "To minimise infection risk to self and others, a first aider should:",
            options: [
              "Leave their own cuts uncovered",
              "Cover their own cuts and use appropriate dressings",
              "Avoid cleaning hands after glove removal",
              "Share PPE with colleagues during treatment",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.3",
        questions: [
          {
            id: "faw-a-1.3-1",
            question: "Before giving first aid to a conscious casualty, the first aider should, where possible:",
            options: [
              "Ask for consent",
              "Begin treatment without speaking",
              "Wait for written permission only",
              "Ask a bystander to decide",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-1.3-2",
            question: "Why is consent important in first aid?",
            options: [
              "It replaces the need for risk assessment",
              "It respects the casualty’s choice and autonomy",
              "It guarantees treatment success",
              "It is only needed in hospitals",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.3-3",
            question: "If a casualty is unresponsive and urgent first aid is needed, consent is usually:",
            options: [
              "Refused automatically",
              "Implied consent",
              "Not relevant because help cannot be given",
              "Only given by a colleague",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.3-4",
            question: "A casualty is conscious and refuses first aid. What should the first aider do?",
            options: [
              "Treat anyway if the injury looks serious",
              "Respect the refusal and seek further help if required",
              "Ask witnesses to persuade them physically",
              "Leave without reporting",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "2.1",
        questions: [
          {
            id: "faw-a-2.1-1",
            question: "What is the main purpose of a scene survey?",
            options: [
              "To identify hazards and make the area as safe as possible",
              "To diagnose the casualty’s illness",
              "To clean the scene before treatment",
              "To question witnesses in detail first",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-2.1-2",
            question: "Which action is part of conducting a scene survey?",
            options: [
              "Checking for further danger",
              "Giving medication immediately",
              "Moving all casualties straight away",
              "Starting CPR on every casualty",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
              "The number of casualties and what happened",
              "The casualty’s bank details",
              "The cause of the accident for legal reporting only",
              "The casualty’s GP surgery opening times",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-2.1-4",
            question: "During a scene survey, a first aider may need to:",
            options: [
              "Delegate tasks and prioritise treatment",
              "Wait for emergency services before doing anything",
              "Ask everyone to leave and lock the area",
              "Treat the loudest casualty first regardless of severity",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.2",
        questions: [
          {
            id: "faw-a-2.2-1",
            question: "What is the correct primary survey sequence listed in the indicative content?",
            options: [
              "Response, Airway, Breathing, Circulation, Danger",
              "Danger, Response, Airway, Breathing, Circulation",
              "Airway, Danger, Response, Breathing, Circulation",
              "Danger, Airway, Response, Breathing, Circulation",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
              "Breathing",
              "Circulation",
              "Response",
              "Temperature",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-2.2-3",
            question: "In the DRABC sequence, what comes after checking Response?",
            options: [
              "Airway",
              "Circulation",
              "Pulse",
              "Skin colour",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-2.2-4",
            question: "Why is a primary survey used in first aid?",
            options: [
              "To identify life-threatening problems in a structured order",
              "To complete paperwork before treatment",
              "To diagnose all injuries fully",
              "To decide whether to transport the casualty",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.3",
        questions: [
          {
            id: "faw-a-2.3-1",
            question: "Which is an appropriate way to summon assistance in an emergency?",
            options: [
              "Shout for help",
              "Wait silently for someone to notice",
              "Send a text message only",
              "Leave without telling anyone",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-2.3-2",
            question: "What is an appropriate method for contacting emergency services when help is needed urgently?",
            options: [
              "Call 999/112 via speakerphone or ask a bystander to call",
              "Call only 111 for all emergencies",
              "Wait until treatment is finished before calling",
              "Only call if a manager gives permission",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-2.3-3",
            question: "If alone, a first aider may need to leave the casualty in order to:",
            options: [
              "Get a drink and return later",
              "Call 999/112 when no other option is available",
              "Avoid dealing with the incident",
              "Find someone to complete paperwork",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
              "NHS 111",
              "DVLA",
              "Citizens Advice",
              "HMRC",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.1",
        questions: [
          {
            id: "faw-a-3.1-1",
            question: "CPR should be started when a casualty is unresponsive and:",
            options: [
              "Breathing normally",
              "Not breathing or not breathing normally",
              "Complaining of pain",
              "Feeling dizzy",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.1-2",
            question: "Which breathing pattern is specifically included as a reason to start CPR?",
            options: [
              "Fast breathing after exercise",
              "Agonal breathing (not breathing normally)",
              "Quiet sleep breathing",
              "Yawning",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.1-3",
            question: "An unresponsive casualty is making occasional gasping sounds. What should the first aider recognise?",
            options: [
              "Normal breathing has returned",
              "CPR is not needed",
              "This may be agonal breathing and CPR may be required",
              "The casualty is choking only",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.1-4",
            question: "Which statement best matches the indicative content for starting CPR?",
            options: [
              "Start CPR only if there is no pulse",
              "Start CPR when unresponsive and not breathing or not breathing normally",
              "Start CPR for any unconscious casualty",
              "Start CPR only after 10 minutes of monitoring",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.2",
        questions: [
          {
            id: "faw-a-3.2-1",
            question: "What is the correct compression to ventilation ratio for adult CPR?",
            options: [
              "15:2",
              "20:2",
              "30:2",
              "10:1",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.2-2",
            question: "What is the recommended adult chest compression depth during CPR?",
            options: [
              "2 to 3 cm",
              "4 cm",
              "5 to 6 cm",
              "More than 7 cm",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.2-3",
            question: "What is the recommended chest compression rate for adult CPR?",
            options: [
              "60 to 80 per minute",
              "80 to 100 per minute",
              "100 to 120 per minute",
              "120 to 140 per minute",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.2-4",
            question: "Which statement about rescue breaths is correct?",
            options: [
              "Blow steadily for about 1 second to make the chest rise",
              "Deliver each breath as fast as possible",
              "Give 5 breaths before any compressions",
              "Chest rise is not important",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.3",
        questions: [
          {
            id: "faw-a-3.3-1",
            question: "When is the recovery position usually appropriate?",
            options: [
              "When the casualty is unresponsive, breathing normally and does not need CPR",
              "When the casualty is not breathing normally",
              "When the casualty is choking and conscious",
              "When the casualty is fully alert and walking",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.3-2",
            question: "A casualty has a lowered level of response but is breathing normally and is uninjured. What is the most appropriate action?",
            options: [
              "Start CPR",
              "Place in the recovery position",
              "Sit them upright unsupported",
              "Give food and drink",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.3-3",
            question: "Which casualty may still need to be placed in the recovery position despite injury?",
            options: [
              "A casualty whose airway is at risk from fluids",
              "A casualty who is fully conscious and talking normally",
              "A casualty with a bruise only",
              "A casualty who is walking around",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.3-4",
            question: "Why might an injured casualty be placed in the recovery position?",
            options: [
              "To improve comfort only",
              "If the airway is at risk or the first aider must leave briefly to get help",
              "To stop all bleeding",
              "To avoid calling emergency services",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.4",
        questions: [
          {
            id: "faw-a-3.4-1",
            question: "What is the main aim of placing a casualty in the recovery position?",
            options: [
              "To make them sleep",
              "To maintain a stable, open, draining airway",
              "To reduce all pain immediately",
              "To avoid monitoring breathing",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.4-2",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
              "Once positioned, no further checks are needed",
              "Airway and breathing should be continually monitored",
              "Breathing should be checked only every 30 minutes",
              "Monitoring is only needed if the casualty is elderly",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
              "Onto the opposite side every 30 minutes",
              "Every 5 minutes",
              "Only if they wake up",
              "Only when emergency services arrive",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.4-4",
            question: "A heavily pregnant casualty requiring the recovery position should be placed on:",
            options: [
              "Their right side",
              "Their back",
              "Their left side",
              "Their front",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "3.5",
        questions: [
          {
            id: "faw-a-3.5-1",
            question: "Why must breathing be monitored continually in the recovery position?",
            options: [
              "To ensure cardiac arrest can be identified immediately",
              "To reduce bruising",
              "To help the casualty sleep",
              "To avoid calling emergency services",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.5-2",
            question: "What should the first aider keep checking in a casualty in the recovery position?",
            options: [
              "Normal breathing",
              "Shoe size",
              "Appetite",
              "Blood group",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.5-3",
            question: "If a casualty in the recovery position stops breathing normally, the first aider should:",
            options: [
              "Continue to monitor and wait",
              "Reassess and begin CPR as appropriate",
              "Give a drink",
              "Turn them onto their front",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
              "Complete records accurately",
              "Detect deterioration quickly",
              "Reduce anxiety in bystanders only",
              "Avoid moving the casualty again",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.6",
        questions: [
          {
            id: "faw-a-3.6-1",
            question: "During a generalised seizure, the first aider should:",
            options: [
              "Restrain the casualty firmly",
              "Keep the casualty safe by removing nearby dangers",
              "Put something in the casualty’s mouth",
              "Force them into the recovery position immediately",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.6-2",
            question: "What important information should a first aider note during a seizure?",
            options: [
              "The casualty’s eye colour",
              "The time the seizure started and its duration",
              "The casualty’s address history",
              "What the casualty ate last week",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
              "Offer food immediately",
              "Open the airway and check breathing",
              "Sit the casualty upright straight away",
              "Leave them alone to recover",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
              "Determining when to call 999/112",
              "Preventing all movement by holding the casualty down",
              "Giving a drink during the seizure",
              "Placing fingers in the mouth",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.1",
        questions: [
          {
            id: "faw-a-4.1-1",
            question: "Which sign suggests mild choking?",
            options: [
              "The casualty can cough, speak and breathe",
              "The casualty is unconscious",
              "The casualty cannot speak at all",
              "The casualty is unable to breathe",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
              "Effective coughing and clear speech",
              "Inability to cough effectively and inability to speak",
              "Normal breathing and conversation",
              "Mild throat discomfort only",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-4.1-3",
            question: "A casualty is in visible distress and struggling to breathe. Which condition should be suspected?",
            options: [
              "Mild bruising",
              "Severe choking",
              "Minor burn",
              "Nosebleed",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-4.1-4",
            question: "Which of the following may indicate severe choking?",
            options: [
              "Able to breathe and talk normally",
              "Unconsciousness",
              "Sneezing repeatedly",
              "Small cough after eating",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "4.2",
        questions: [
          {
            id: "faw-a-4.2-1",
            question: "What is the first action for a casualty with mild choking who can cough effectively?",
            options: [
              "Give abdominal thrusts immediately",
              "Encourage them to cough",
              "Start CPR",
              "Give water",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-4.2-2",
            question: "If severe choking is present and coughing is ineffective, the first aider should give:",
            options: [
              "Up to 5 back blows",
              "Rescue breaths first",
              "A cold compress",
              "A drink of water",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-4.2-3",
            question: "If back blows do not clear the obstruction in a conscious adult, what is the next step?",
            options: [
              "Up to 5 abdominal thrusts",
              "Blind finger sweep",
              "Lie the casualty flat and wait",
              "Ask them to eat bread",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-4.2-4",
            question: "If required during choking first aid, the first aider should:",
            options: [
              "Call 999/112 and provide CPR if the casualty becomes unconscious",
              "Avoid calling emergency services until 20 minutes have passed",
              "Continue abdominal thrusts only after unconsciousness",
              "Give a drink to wash the obstruction down",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "5.1",
        questions: [
          {
            id: "faw-a-5.1-1",
            question: "Which description best matches arterial bleeding?",
            options: [
              "Blood trickles slowly from the wound",
              "Blood spurts in time with the heartbeat and may be under pressure",
              "Blood is dry around the wound edges",
              "Blood appears only after dressing removal",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-5.1-2",
            question: "Why is severe arterial bleeding considered life-threatening?",
            options: [
              "Because it always stops on its own",
              "Because rapid blood loss can occur",
              "Because it causes bruising only",
              "Because it is always painless",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
              "Blood flows profusely from the wound",
              "Blood spurts in short bursts with the heartbeat only",
              "Blood trickles lightly from a graze",
              "No visible bleeding occurs",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
              "It is usually life-threatening",
              "Blood usually trickles and is not normally life-threatening",
              "It always requires a tourniquet",
              "It causes blood to spurt under pressure",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "5.2",
        questions: [
          {
            id: "faw-a-5.2-1",
            question: "When giving first aid for external bleeding, which approach helps reduce infection risk?",
            options: [
              "Aseptic technique where possible",
              "Touching the wound directly with bare hands",
              "Reusing soiled dressings",
              "Cleaning the wound with unclean cloths",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-5.2-2",
            question: "Which action is appropriate when managing a casualty with external bleeding?",
            options: [
              "Sit or lay the casualty and examine the wound",
              "Make them stand and walk around",
              "Delay looking at the wound until paperwork is complete",
              "Give food and drink immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
              "Apply direct pressure onto (or into) the wound and dress it",
              "Massage around the wound",
              "Apply heat before pressure",
              "Leave the wound uncovered to air dry",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-5.2-4",
            question: "Which may be included in treatment for catastrophic bleeding?",
            options: [
              "Cold compress only",
              "Wound packing or tourniquet application",
              "Adhesive plaster only",
              "Elevation only",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "6.1",
        questions: [
          {
            id: "faw-a-6.1-1",
            question: "Which is a common sign of hypovolaemic shock?",
            options: [
              "Pale, clammy skin",
              "Warm, dry flushed skin",
              "Slow deep breathing",
              "Reduced pulse rate",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-6.1-2",
            question: "Which breathing pattern may suggest hypovolaemic shock?",
            options: [
              "Fast, shallow breathing",
              "Slow, regular breathing after exercise",
              "Snoring while asleep",
              "Breath-holding on command",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
              "Rise in pulse rate",
              "Pulse stops immediately in all cases",
              "Pulse becomes permanently irregular only",
              "Pulse rate always drops",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-6.1-4",
            question: "Which symptom may indicate shock when a casualty is upright?",
            options: [
              "Dizziness or passing out when sitting or standing",
              "Increased appetite",
              "Itchy skin only",
              "Earache",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "6.2",
        questions: [
          {
            id: "faw-a-6.2-1",
            question: "What is a key first aid priority for hypovolaemic shock?",
            options: [
              "Treat the cause, such as bleeding",
              "Give food and drink",
              "Encourage the casualty to walk",
              "Apply heat directly to the skin",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
              "Casualty positioning and keeping them warm",
              "Sitting them upright for all cases",
              "Asking them to continue working",
              "Giving alcohol to relax them",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-6.2-3",
            question: "What emergency action may be required for a casualty in shock?",
            options: [
              "Call 999/112",
              "Call only the workplace receptionist",
              "Wait and review after one hour",
              "Call 111 instead of 999/112 in all cases",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-6.2-4",
            question: "Which combination best matches first aid for hypovolaemic shock?",
            options: [
              "Treat cause, position casualty, keep warm, call 999/112",
              "Give water, sit upright, monitor only",
              "Encourage movement, cool the casualty, delay help",
              "Ignore bleeding and treat pain first",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "7.1",
        questions: [
          {
            id: "faw-a-7.1-1",
            question: "What is appropriate first aid for a small cut or graze?",
            options: [
              "Irrigation (cleaning) and dressing",
              "Tourniquet application",
              "Abdominal thrusts",
              "Hot compress for 20 minutes",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-7.1-2",
            question: "What is appropriate first aid for a bruise?",
            options: [
              "Warm bath immediately",
              "Cold compress for 10 minutes",
              "Firm dressing and elevation only",
              "Break the skin to release pressure",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-7.1-3",
            question: "Which sequence best matches first aid for a small splinter (visible and easy to remove)?",
            options: [
              "Cover, ignore, review next week",
              "Clean the area, remove with tweezers, dress",
              "Squeeze the skin hard until it comes out",
              "Cut the skin open with scissors",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-7.1-4",
            question: "Which advice is appropriate for a nosebleed?",
            options: [
              "Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
              "Lie flat, head back, swallow blood",
              "Blow the nose repeatedly while pinching",
              "Put tissue high into the nose and tilt head back",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "7.2",
        questions: [
          {
            id: "faw-a-7.2-1",
            question: "What is the recommended cooling time for a minor burn or scald?",
            options: [
              "5 minutes",
              "10 minutes",
              "20 minutes",
              "30 seconds",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-7.2-2",
            question: "During first aid for a minor burn/scald, what should be removed if possible?",
            options: [
              "Stuck clothing only",
              "Jewellery and loose clothing",
              "Blisters",
              "Dressings already applied",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-7.2-3",
            question: "After cooling a minor burn/scald, what is an appropriate next step?",
            options: [
              "Cover the burn appropriately",
              "Apply butter",
              "Burst any blisters",
              "Rub the area dry with cotton wool",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-7.2-4",
            question: "Which is an important part of minor burn/scald first aid?",
            options: [
              "Determining when to seek advice",
              "Applying ice directly",
              "Delaying cooling until pain increases",
              "Covering before cooling",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "1.1",
        questions: [
          {
            id: "faw-b-1.1-1",
            question: "Which acronym-based casualty history information includes allergies, medication and past medical history?",
            options: [
              "DRABC",
              "SAMPLE",
              "FAST",
              "AVPU",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-1.1-2",
            question: "When gathering a casualty history, which of the following should be collected?",
            options: [
              "Signs and symptoms, event history, last meal",
              "Payroll number, job title, salary",
              "National Insurance number, address history",
              "Holiday plans, next of kin preference",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-1.1-3",
            question: "Why is it useful to ask about a casualty’s last meal?",
            options: [
              "To decide their food preferences",
              "It may be relevant to treatment decisions and hospital handover",
              "To assess hydration only",
              "It is only needed for minor cuts",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-1.1-4",
            question: "Which item is part of a casualty history rather than a scene survey?",
            options: [
              "Number of casualties",
              "Hazards at the scene",
              "Medication being taken",
              "Traffic control",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "1.2",
        questions: [
          {
            id: "faw-b-1.2-1",
            question: "A head to toe survey should be carried out:",
            options: [
              "Before checking airway and breathing",
              "Only after a full diagnosis is made",
              "As a systematic check once airway is protected/continually monitored",
              "Only on unconscious casualties",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-1.2-2",
            question: "Which order best reflects a systematic head to toe survey?",
            options: [
              "Feet, legs, abdomen, chest, head",
              "Head and neck, shoulders and chest, abdomen, legs and arms",
              "Chest, head, arms, neck, legs",
              "Arms, legs, chest, abdomen, head",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-1.2-3",
            question: "A head to toe survey may be conducted on a casualty who is:",
            options: [
              "Unresponsive with an unprotected airway",
              "Conscious, with airway continually monitored",
              "Not breathing normally and requiring CPR",
              "Choking and unable to cough",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-1.2-4",
            question: "What is the purpose of a head to toe survey?",
            options: [
              "To replace the primary survey",
              "To systematically check for injuries after immediate life-threatening issues are addressed",
              "To confirm a medical diagnosis",
              "To avoid asking questions",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "2.1",
        questions: [
          {
            id: "faw-b-2.1-1",
            question: "Which sign may indicate a suspected fracture or dislocation?",
            options: [
              "Pain and deformity",
              "Itching and sneezing",
              "Warm hands only",
              "Hiccups",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-2.1-2",
            question: "Which finding may be associated with a suspected sprain or strain?",
            options: [
              "Swelling or bruising",
              "Crushing chest pain",
              "Unequal pupils",
              "Wheezing",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-2.1-3",
            question: "Which term describes a grating sensation/sound that may be present with bone injury?",
            options: [
              "Cyanosis",
              "Crepitus",
              "Anaphylaxis",
              "Pallor",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.1-4",
            question: "Which combination best supports suspicion of a fracture/dislocation?",
            options: [
              "Tenderness, irregularity, loss of power",
              "Rash, flushing, itching",
              "Nausea, diarrhoea, cramps only",
              "Sneezing, cough, sore throat",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.2",
        questions: [
          {
            id: "faw-b-2.2-1",
            question: "What is an appropriate first aid action for a suspected fracture or dislocation?",
            options: [
              "Encourage movement to test the joint",
              "Immobilise/keep the injury still",
              "Massage the area firmly",
              "Apply heat immediately",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.2-2",
            question: "Which may be appropriate for a suspected fracture or dislocation depending on severity?",
            options: [
              "Call 999/112 or arrange transport to hospital",
              "Return to work after 10 minutes",
              "Give food and monitor only",
              "Ignore if swelling is minor",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-2.2-3",
            question: "Which acronym reflects first aid for sprains and strains in the indicative content?",
            options: [
              "FAST",
              "RICE (Rest, Ice, Compression/comfortable support, Elevation)",
              "SAMPLE",
              "AVPU",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.2-4",
            question: "Which is appropriate for a suspected sprain or strain?",
            options: [
              "Rest and ice, with comfortable support and elevation",
              "Force stretching through pain",
              "Heat and vigorous exercise immediately",
              "Ignore swelling if pain reduces briefly",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.3",
        questions: [
          {
            id: "faw-b-2.3-1",
            question: "Which sling is commonly used to support an injured forearm or wrist?",
            options: [
              "Elevated sling",
              "Support sling",
              "Collar and cuff only",
              "Pelvic binder",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.3-2",
            question: "Which sling is commonly used to help support an upper limb injury and raise the hand?",
            options: [
              "Support sling",
              "Elevated sling",
              "Figure-of-eight bandage",
              "Compression wrap only",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.3-3",
            question: "When applying any sling, the first aider should check:",
            options: [
              "The casualty can still feel and move fingers and circulation is not compromised",
              "The sling is tied as tightly as possible",
              "The hand is hanging lower than the elbow in all cases",
              "The casualty cannot move any fingers",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-2.3-4",
            question: "What must be demonstrated for this assessment criterion?",
            options: [
              "A support sling only",
              "An elevated sling only",
              "Both a support sling and an elevated sling",
              "A tourniquet and a sling",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "3.1",
        questions: [
          {
            id: "faw-b-3.1-1",
            question: "What is an important factor in recognising a suspected head injury?",
            options: [
              "Mechanism of injury",
              "Shoe size",
              "Eye colour",
              "Occupation",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.1-2",
            question: "The learner is not expected to differentiate between which head injury conditions?",
            options: [
              "Asthma and anaphylaxis",
              "Concussion, compression and skull fracture",
              "Strain and sprain",
              "Stroke and seizure",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-3.1-3",
            question: "Which may indicate a suspected spinal injury?",
            options: [
              "Pain or tenderness in the neck or back",
              "Mild itching on the arm",
              "Bruise on the shin only",
              "Nosebleed after sneezing",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.1-4",
            question: "Recognition of a head injury may include checking:",
            options: [
              "Conscious levels and signs/symptoms",
              "Food intake only",
              "Blood group only",
              "Dental records",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.2",
        questions: [
          {
            id: "faw-b-3.2-1",
            question: "What is an important first aid priority for a suspected head injury?",
            options: [
              "Determining when to call 999/112",
              "Giving food and drink",
              "Asking the casualty to stand and walk",
              "Applying heat to the head",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.2-2",
            question: "Which action may be included in first aid for a suspected head injury?",
            options: [
              "Maintaining airway and breathing",
              "Massaging the scalp firmly",
              "Ignoring response levels if breathing is normal",
              "Tilting the head back repeatedly",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.2-3",
            question: "Why should response levels be monitored in a casualty with suspected head injury?",
            options: [
              "To identify deterioration",
              "To check their memory only",
              "To estimate pain tolerance",
              "To avoid calling 999/112",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.2-4",
            question: "First aid for a suspected head injury may include dealing with:",
            options: [
              "Fluid loss",
              "Sprains only",
              "Toothache",
              "Minor bruising only",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.3",
        questions: [
          {
            id: "faw-b-3.3-1",
            question: "What is a key first aid action for suspected spinal injury?",
            options: [
              "Encourage the casualty to sit up",
              "Keep the head and neck in-line",
              "Rotate the head to check movement",
              "Massage the neck",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-3.3-2",
            question: "What emergency action may be required for a suspected spinal injury?",
            options: [
              "Call 999/112",
              "Call 111 only in all cases",
              "Wait for a manager",
              "Arrange a taxi first",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.3-3",
            question: "If the airway is at risk in a casualty with suspected spinal injury, first aid may include:",
            options: [
              "Safe methods of placing the casualty into a recovery position while protecting the spine",
              "Leaving them flat without airway management",
              "Forcing them to stand",
              "Ignoring breathing",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.3-4",
            question: "Which statement best matches spinal injury first aid?",
            options: [
              "Airway takes priority, while protecting the spine as far as possible",
              "Spinal alignment is always more important than breathing",
              "Movement is encouraged to test injury severity",
              "Recovery position is never used in any circumstance",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.1",
        questions: [
          {
            id: "faw-b-4.1-1",
            question: "First aid for suspected fractured ribs may include:",
            options: [
              "Calling 999/112 and casualty positioning",
              "Binding the chest tightly",
              "Forcing deep breathing exercises",
              "Lying the casualty flat if they are breathless",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-4.1-2",
            question: "Which may be included in first aid for suspected rib fracture?",
            options: [
              "Supporting the injury",
              "Massaging the ribs",
              "Applying a tourniquet",
              "Giving food and drink",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-4.1-3",
            question: "For a penetrating chest injury, first aid may include:",
            options: [
              "Covering the wound completely with an airtight dressing from all sides",
              "Controlling bleeding around the wound without covering the wound",
              "Packing the wound deeply with dressings",
              "Pressing directly over the hole to seal it completely",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-4.1-4",
            question: "What is an important principle for a suspected sucking chest wound?",
            options: [
              "Leave the wound open to fresh air",
              "Cover the wound tightly with thick padding",
              "Apply ice directly over the wound",
              "Elevate both legs immediately",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "5.1",
        questions: [
          {
            id: "faw-b-5.1-1",
            question: "Which factor helps determine the severity of a burn or scald?",
            options: [
              "Burn/scald size",
              "Hair colour",
              "Time of day",
              "Handedness",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.1-2",
            question: "Which combination is relevant when assessing burn/scald severity?",
            options: [
              "Cause, depth and location",
              "Occupation, travel history and height",
              "Appetite, blood group and postcode",
              "Temperature outside and weather forecast",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.1-3",
            question: "Why is the casualty’s age relevant when assessing burns/scalds?",
            options: [
              "Age can affect risk and severity assessment",
              "It only matters for paperwork",
              "It is unrelated to burn management",
              "It is only relevant in electrical burns",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.1-4",
            question: "Which of the following is part of recognising burn severity?",
            options: [
              "Assessing cause, age, size, depth and location",
              "Checking whether the casualty has eaten",
              "Measuring blood pressure only",
              "Asking about medication first",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "5.2",
        questions: [
          {
            id: "faw-b-5.2-1",
            question: "For a dry/wet heat burn, which action is appropriate?",
            options: [
              "Cooling the burn and removing jewellery/loose clothing where possible",
              "Applying butter",
              "Bursting blisters",
              "Covering before cooling",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.2-2",
            question: "First aid for a chemical burn may include:",
            options: [
              "Brushing away dry/powder chemicals before irrigation",
              "Neutralising with another chemical",
              "Applying ointment immediately",
              "Covering tightly before washing",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.2-3",
            question: "When treating a chemical burn involving the face or eyes, priority should be given to:",
            options: [
              "Cooling with ice",
              "Treating the face/eyes urgently and irrigating appropriately",
              "Bandaging both eyes closed first",
              "Waiting to identify the exact chemical before doing anything",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-5.2-4",
            question: "For an electrical burn, the first aider should first:",
            options: [
              "Touch the casualty to check responsiveness",
              "Ensure it is safe to approach/touch the casualty",
              "Apply ice to the burn",
              "Move metal objects nearby",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "6.1",
        questions: [
          {
            id: "faw-b-6.1-1",
            question: "First aid for dust in the eye may include:",
            options: [
              "Irrigation with clean water",
              "Rubbing the eye vigorously",
              "Covering both eyes immediately",
              "Using tweezers to remove particles from the eyeball",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-6.1-2",
            question: "When irrigating an eye, why should water run away from the good eye?",
            options: [
              "To avoid contaminating the unaffected eye",
              "To make irrigation faster",
              "To improve vision immediately",
              "To reduce blinking",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-6.1-3",
            question: "For a chemical in the eye, first aid may include:",
            options: [
              "Irrigation with large volumes of clean water (unless contraindicated) and calling 999/112",
              "Covering the eye without irrigation",
              "Rubbing the eye to remove chemical residue",
              "Waiting for the pain to settle",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-6.1-4",
            question: "For an embedded object in the eye, first aid may include:",
            options: [
              "Removing the object carefully with fingers",
              "Covering the injured eye and arranging urgent medical help",
              "Irrigating until the object falls out",
              "Asking the casualty to blink rapidly",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "7.1",
        questions: [
          {
            id: "faw-b-7.1-1",
            question: "Which is a recognised route for poison to enter the body?",
            options: [
              "Ingested (swallowed)",
              "Thinking about poison",
              "Looking at poison",
              "Hearing about poison",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-7.1-2",
            question: "Which route describes poison entering through breathing in fumes?",
            options: [
              "Injected",
              "Absorbed",
              "Inhalation",
              "Ingested",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-7.1-3",
            question: "A substance entering through the skin is described as:",
            options: [
              "Injected",
              "Absorbed",
              "Inhaled",
              "Ingested",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-7.1-4",
            question: "Which route describes poison entering directly into skin tissue, muscle or blood vessels?",
            options: [
              "Inhaled",
              "Ingested",
              "Injected",
              "Absorbed",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "7.2",
        questions: [
          {
            id: "faw-b-7.2-1",
            question: "What is an important first action in suspected poisoning?",
            options: [
              "Ensure your own safety",
              "Give food immediately",
              "Induce vomiting",
              "Leave the casualty alone",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-7.2-2",
            question: "For a corrosive substance on the skin, first aid may include:",
            options: [
              "Diluting and washing away with water",
              "Covering with a dry dressing only",
              "Rubbing the skin to remove the chemical",
              "Applying ointment first",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-7.2-3",
            question: "For a swallowed corrosive substance, first aid may include (if sufficiently responsive):",
            options: [
              "Rinsing the mouth, then giving frequent sips of milk or water",
              "Forcing vomiting",
              "Giving alcohol",
              "Lying flat and waiting",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-7.2-4",
            question: "In suspected sudden poisoning, first aid may include:",
            options: [
              "Calling 999/112, protecting airway and breathing, and resuscitation if necessary using PPE/barrier devices",
              "Giving unknown antidotes from a first aid kit",
              "Delaying help until the substance is identified exactly",
              "Encouraging vigorous exercise",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "8.1",
        questions: [
          {
            id: "faw-b-8.1-1",
            question: "Which feature may indicate anaphylaxis affecting the airway?",
            options: [
              "Swelling of the tongue, lips or throat",
              "Bruise on the arm",
              "Nosebleed",
              "Ear pain",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.1-2",
            question: "Which breathing problem may suggest anaphylaxis?",
            options: [
              "Difficult, wheezy breathing or tight chest",
              "Slow breathing during sleep",
              "Hiccups after eating",
              "Mild cough only",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.1-3",
            question: "Which circulation signs may occur in anaphylaxis?",
            options: [
              "Pale, cold clammy skin and fast pulse",
              "Warm dry skin and slow pulse",
              "High temperature and rash only",
              "Earache and toothache",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.1-4",
            question: "Which statement best describes anaphylaxis onset?",
            options: [
              "Usually slow and mild over several weeks",
              "Rapid onset and rapid progression of a life-threatening problem",
              "Only affects the skin",
              "Never affects breathing",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "8.2",
        questions: [
          {
            id: "faw-b-8.2-1",
            question: "What is a key first aid action for suspected anaphylaxis?",
            options: [
              "Call 999/112",
              "Give food and drink",
              "Lay flat in all cases regardless of breathing difficulty",
              "Wait to see if symptoms settle completely",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.2-2",
            question: "First aid for anaphylaxis may include:",
            options: [
              "Assisting the casualty to use their adrenaline auto-injector",
              "Giving aspirin",
              "Applying a cold compress to the chest only",
              "Forcing them to walk around",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.2-3",
            question: "Which is included in first aid for anaphylaxis?",
            options: [
              "Correct casualty positioning",
              "Tight bandaging of both legs",
              "Giving milk",
              "Delaying emergency help until after the auto-injector works",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.2-4",
            question: "If the casualty with suspected anaphylaxis becomes unresponsive and stops breathing normally, the first aider should:",
            options: [
              "Monitor only",
              "Begin resuscitation as required",
              "Give another drink",
              "Sit them upright unsupported",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "8.3",
        questions: [
          {
            id: "faw-b-8.3-1",
            question: "For assessment, the adrenaline auto-injector demonstration must be completed using:",
            options: [
              "A live auto-injector",
              "A training device",
              "A pen torch",
              "A syringe with water",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-8.3-2",
            question: "Why should a live auto-injector not be used for demonstration in this assessment?",
            options: [
              "Because the assessment requires a training device only",
              "Because live auto-injectors are larger",
              "Because training devices are more expensive",
              "Because live auto-injectors do not contain adrenaline",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.3-3",
            question: "What is the purpose of demonstrating use of a training auto-injector?",
            options: [
              "To assess safe and correct technique without using a live device",
              "To test blood glucose",
              "To replace emergency services",
              "To practise injections on another learner",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.3-4",
            question: "Which statement is correct for this criterion?",
            options: [
              "The learner may demonstrate on another learner using a live device",
              "The learner must demonstrate use of a training device, not a live auto-injector",
              "The learner only needs to describe it verbally",
              "The learner must inject themselves with a live device",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "9.1",
        questions: [
          {
            id: "faw-b-9.1-1",
            question: "Which set of signs may indicate a suspected heart attack?",
            options: [
              "Crushing chest pain, shortness of breath, pale/grey/sweaty skin",
              "Rash, itching and swelling only",
              "Sudden facial droop and slurred speech only",
              "Localised wrist pain and bruising",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-9.1-2",
            question: "Which tool is commonly used to recognise a suspected stroke?",
            options: [
              "SAMPLE",
              "FAST",
              "DRABC",
              "RICE",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-9.1-3",
            question: "Which pattern may be seen in an epileptic seizure?",
            options: [
              "Aura, tonic phase, clonic phase, recovery phase",
              "FAST, AVPU, SAMPLE, DRABC",
              "Rest, ice, compression, elevation",
              "Inhalation, ingestion, absorption, injection",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-9.1-4",
            question: "Which signs may suggest a diabetic hypoglycaemic emergency?",
            options: [
              "Fast onset, lowered response, pale cold sweaty skin",
              "Slow onset over weeks with rash",
              "Crushing chest pain only",
              "Severe back pain after lifting",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "9.2",
        questions: [
          {
            id: "faw-b-9.2-1",
            question: "First aid for a suspected heart attack may include:",
            options: [
              "Correct casualty positioning, calling 999/112, calming and reassurance",
              "Forcing the casualty to walk",
              "Giving food immediately",
              "Lying the casualty flat without support in all cases",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-9.2-2",
            question: "If indicated for a suspected heart attack, the first aider may assist the casualty to take:",
            options: [
              "Aspirin",
              "Antibiotics",
              "Insulin",
              "Adrenaline auto-injector",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-9.2-3",
            question: "First aid for a suspected stroke may include:",
            options: [
              "Maintaining airway and breathing, correct positioning, and calling 999/112",
              "Giving sugary drinks immediately",
              "Encouraging vigorous exercise",
              "Waiting one hour to reassess",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-9.2-4",
            question: "Which option correctly matches one of the listed major illness first aid actions?",
            options: [
              "Asthma attack: assist with reliever inhaler and spacer, calm and reassure, determine when to call 999/112",
              "Seizure: restrain the casualty and place objects in the mouth",
              "Hypoglycaemia: give glucose to all casualties regardless of response level",
              "Stroke: give aspirin as standard before calling 999/112",
            ],
            correctAnswer: 0,
          },
        ],
      },
    ],
    pfa: [
      {
        ac: "1.1",
        questions: [
          {
            id: "pfa-a-1.1-1",
            question: "Which of the following is a key responsibility of a paediatric first aider?",
            options: [
              "Prescribing medicines for children",
              "Assessing an incident and prioritising treatment",
              "Diagnosing medical conditions",
              "Deciding hospital discharge",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-1.1-2",
            question: "Which task is part of a paediatric first aider’s role after giving first aid?",
            options: [
              "Posting details online for parents",
              "Recording incidents and actions taken",
              "Destroying notes immediately",
              "Waiting for a manager to remember events",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-1.1-3",
            question: "A paediatric first aider’s responsibilities may include:",
            options: [
              "Safe use of available equipment and knowledge of paediatric first aid contents",
              "Performing X-rays",
              "Issuing prescriptions",
              "Giving any medicine without instruction",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-1.1-4",
            question: "Which is an appropriate responsibility following a distressing paediatric incident?",
            options: [
              "Ignoring emotional impact completely",
              "Dealing with post-incident stress appropriately",
              "Discussing the child’s details publicly",
              "Blaming colleagues",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.2",
        questions: [
          {
            id: "pfa-a-1.2-1",
            question: "What is the most appropriate way to reduce infection risk during paediatric first aid?",
            options: [
              "Use PPE and practise good hand hygiene",
              "Reuse gloves if they look clean",
              "Avoid dressings to save time",
              "Wash hands only at the end of the day",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
              "Barrier device",
              "Ice pack",
              "Cotton wool",
              "Sling",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-1.2-3",
            question: "How should contaminated first aid waste be handled?",
            options: [
              "Left beside the casualty",
              "Disposed of safely and appropriately",
              "Rinsed and reused",
              "Put in a pocket for later",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-1.2-4",
            question: "To minimise infection risk to self and others, a paediatric first aider should:",
            options: [
              "Leave their own cuts uncovered",
              "Cover their own cuts and use appropriate dressings",
              "Share PPE between casualties",
              "Avoid hand cleaning after removing gloves",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.3",
        questions: [
          {
            id: "pfa-a-1.3-1",
            question: "For paediatric first aid treatment, an infant is classed as:",
            options: [
              "Under 6 months old",
              "Under 1 year old",
              "1 to 5 years old",
              "Under 2 years old",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-1.3-2",
            question: "For paediatric first aid treatment, a child is classed as:",
            options: [
              "1 to 12 years only",
              "1 to 16 years only",
              "1 to 18 years old",
              "2 to 18 years old",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-1.3-3",
            question: "Which statement correctly differentiates infant and child for first aid purposes?",
            options: [
              "Infant = under 1 year; child = 1 to 18 years",
              "Infant = under 2 years; child = 2 to 16 years",
              "Infant = under 1 year; child = 1 to 12 years",
              "Infant = newborn only; child = over 5 years",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-1.3-4",
            question: "Why is it important to differentiate between an infant and a child in first aid?",
            options: [
              "Because treatment approaches and techniques may differ",
              "Because only children can receive first aid",
              "Because infants do not require emergency help",
              "Because recovery position is never used for children",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.1",
        questions: [
          {
            id: "pfa-a-2.1-1",
            question: "What is the main purpose of a scene survey?",
            options: [
              "To identify hazards and make the area as safe as possible",
              "To diagnose the casualty’s illness",
              "To clean the area first",
              "To complete paperwork before treatment",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.1-2",
            question: "Which action is part of a scene survey?",
            options: [
              "Checking for further danger",
              "Giving medication immediately",
              "Moving every casualty straight away",
              "Starting CPR on everyone",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
              "The number of casualties and what happened",
              "The casualty’s school records",
              "The family’s home address history",
              "The child’s favourite food",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.1-4",
            question: "During a scene survey, a paediatric first aider may need to:",
            options: [
              "Prioritise treatment and delegate tasks",
              "Wait for emergency services before doing anything",
              "Treat the noisiest casualty first only",
              "Ignore bystanders completely",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.2",
        questions: [
          {
            id: "pfa-a-2.2-1",
            question: "What is the correct primary survey sequence listed in the indicative content?",
            options: [
              "Response, Airway, Breathing, Circulation, Danger",
              "Danger, Response, Airway, Breathing, Circulation",
              "Airway, Breathing, Circulation, Danger, Response",
              "Danger, Airway, Response, Breathing, Circulation",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
              "Circulation",
              "Response",
              "Breathing",
              "Temperature",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-2.2-3",
            question: "In the DRABC sequence, what follows Response?",
            options: [
              "Airway",
              "Circulation",
              "Colour",
              "Pulse only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.2-4",
            question: "Why is a primary survey used?",
            options: [
              "To identify life-threatening problems in a structured order",
              "To replace a head to toe survey",
              "To diagnose all injuries fully",
              "To complete records",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.3",
        questions: [
          {
            id: "pfa-a-2.3-1",
            question: "Which is an appropriate way to summon assistance in an emergency?",
            options: [
              "Shout for help",
              "Wait quietly",
              "Send a social message only",
              "Leave without telling anyone",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.3-2",
            question: "What is an appropriate method for contacting emergency services urgently?",
            options: [
              "Call 999/112 via speakerphone or ask a bystander to call",
              "Call only 111 for all emergencies",
              "Wait until treatment is finished",
              "Ask permission before every emergency call",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.3-3",
            question: "If alone, a paediatric first aider may need to leave the casualty in order to:",
            options: [
              "Get a drink",
              "Call 999/112 when no other option is available",
              "Avoid the incident",
              "Find paperwork",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
              "NHS 111",
              "DVLA",
              "HMRC",
              "Citizens Advice",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.1",
        questions: [
          {
            id: "pfa-a-3.1-1",
            question: "CPR should be started when an infant or child is unresponsive and:",
            options: [
              "Breathing normally",
              "Not breathing or not breathing normally",
              "Crying loudly",
              "Sleeping",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.1-2",
            question: "Which breathing pattern is specifically included as a reason to start CPR?",
            options: [
              "Fast breathing after play",
              "Agonal breathing (not breathing normally)",
              "Snoring while sleeping",
              "Hiccups",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.1-3",
            question: "An unresponsive child is making occasional gasping sounds. What should the first aider recognise?",
            options: [
              "Normal breathing has returned",
              "This may be agonal breathing and CPR may be required",
              "The child is just tired",
              "CPR is never used in children",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.1-4",
            question: "Which statement best matches the indicative content for paediatric CPR?",
            options: [
              "Start CPR only if there is no pulse",
              "Start CPR when unresponsive and not breathing or not breathing normally",
              "Start CPR for all sleeping infants",
              "Start CPR only after 10 minutes of observation",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.2",
        questions: [
          {
            id: "pfa-a-3.2-1",
            question: "Paediatric CPR demonstration must include how many initial rescue breaths?",
            options: [
              "2",
              "3",
              "5",
              "10",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-3.2-2",
            question: "What compression rate should be used during paediatric CPR?",
            options: [
              "60 to 80 per minute",
              "80 to 100 per minute",
              "100 to 120 per minute",
              "120 to 140 per minute",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-3.2-3",
            question: "Which statement about paediatric rescue breaths is correct?",
            options: [
              "Blow steadily for about 1 second to make the chest rise",
              "Blow as hard as possible",
              "Rescue breaths are not used in paediatric CPR",
              "Take 20 seconds to deliver 2 breaths",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.2-4",
            question: "When an AED is available during paediatric CPR, the first aider should:",
            options: [
              "Ignore it and continue CPR only",
              "Follow AED instructions and place pads correctly",
              "Wait for a doctor before turning it on",
              "Remove pads if the casualty moves",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.3",
        questions: [
          {
            id: "pfa-a-3.3-1",
            question: "When is the recovery position usually appropriate for an infant or child?",
            options: [
              "When unresponsive, breathing normally and not needing CPR",
              "When not breathing normally",
              "During severe choking while conscious",
              "When fully alert and walking",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.3-2",
            question: "Which casualty may still need recovery position despite injury?",
            options: [
              "A casualty whose airway is at risk from fluids",
              "A fully alert casualty with a bruise",
              "A casualty who is eating and drinking",
              "A casualty walking normally",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.3-3",
            question: "An infant or child with lowered response, normal breathing and no need for CPR should usually be:",
            options: [
              "Sat upright unsupported",
              "Placed in the recovery position",
              "Given food",
              "Started on CPR",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.3-4",
            question: "Why might an injured infant or child be placed in the recovery position?",
            options: [
              "To avoid calling 999/112",
              "If the airway is at risk or the first aider needs to leave to get help",
              "To stop all bleeding",
              "To wake them up faster",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.4",
        questions: [
          {
            id: "pfa-a-3.4-1",
            question: "What is the main aim of the recovery position?",
            options: [
              "To make the casualty sleep",
              "To maintain a stable, open, draining airway",
              "To avoid monitoring breathing",
              "To reduce swelling",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.4-2",
            question: "For an infant, placing into the recovery position may include:",
            options: [
              "Holding the infant in a position that maintains an open, draining airway",
              "Lying the infant flat on their back without checks",
              "Sitting the infant upright unsupported",
              "Leaving the infant in a buggy",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
              "Every 5 minutes",
              "Onto the opposite side every 30 minutes",
              "Only if they wake up",
              "Only when parents arrive",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.4-4",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
              "Airway and breathing should be continually monitored",
              "No further checks are needed after positioning",
              "Breathing checks are only needed every hour",
              "Monitoring is only for children, not infants",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.5",
        questions: [
          {
            id: "pfa-a-3.5-1",
            question: "Why must breathing be monitored continually in the recovery position?",
            options: [
              "To identify cardiac arrest immediately if it occurs",
              "To reduce bruising",
              "To help the casualty sleep",
              "To avoid moving them again",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.5-2",
            question: "What should the paediatric first aider continually check?",
            options: [
              "Normal breathing",
              "Hair colour",
              "Appetite",
              "Weight",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.5-3",
            question: "If an infant or child in the recovery position stops breathing normally, the first aider should:",
            options: [
              "Continue to monitor",
              "Reassess and start CPR as appropriate",
              "Give water",
              "Place on their front",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
              "Detect deterioration quickly",
              "Complete paperwork",
              "Reassure bystanders only",
              "Avoid contacting emergency services",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.6",
        questions: [
          {
            id: "pfa-a-3.6-1",
            question: "During a generalised seizure, the first aider should:",
            options: [
              "Restrain the casualty",
              "Keep the casualty safe by removing dangers",
              "Put something in the mouth",
              "Force them upright",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.6-2",
            question: "What should be noted during a seizure?",
            options: [
              "School year",
              "Time started and duration",
              "Eye colour",
              "Favourite food",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
              "Offer food immediately",
              "Open the airway and check breathing",
              "Sit the casualty up at once",
              "Leave them alone",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
              "Determining when to call 999/112",
              "Preventing all movement by holding them down",
              "Giving a drink during the seizure",
              "Putting fingers in the mouth",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.1",
        questions: [
          {
            id: "pfa-a-4.1-1",
            question: "Which sign suggests mild choking in an infant or child?",
            options: [
              "Able to cough, cry/speak and breathe",
              "Unconsciousness",
              "Unable to breathe",
              "Silent distress only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
              "Effective cough and normal speech/cry",
              "Unable to cough effectively and unable to speak or cry",
              "Mild throat irritation only",
              "Sneezing",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-4.1-3",
            question: "Which of the following may indicate severe choking?",
            options: [
              "Visible distress and struggling to breathe",
              "Talking clearly",
              "Drinking normally",
              "Hiccups after eating",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-4.1-4",
            question: "Which sign may occur in severe choking?",
            options: [
              "Unconsciousness",
              "Strong effective coughing",
              "Normal breathing",
              "Playing normally",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.2",
        questions: [
          {
            id: "pfa-a-4.2-1",
            question: "What is the first action for mild choking when the infant/child is coughing effectively?",
            options: [
              "Encourage them to cough",
              "Give abdominal thrusts immediately",
              "Start CPR",
              "Give water",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-4.2-2",
            question: "If severe choking is present, what should the first aider give first?",
            options: [
              "Up to 5 back blows",
              "5 rescue breaths",
              "A drink",
              "A cold compress",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-4.2-3",
            question: "If back blows do not clear the obstruction, what may be given next?",
            options: [
              "Up to 5 abdominal thrusts (or chest thrusts for infants)",
              "Blind finger sweeps",
              "Food to swallow",
              "A nose clip",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-4.2-4",
            question: "If the infant or child becomes unconscious during choking, the first aider should:",
            options: [
              "Wait for recovery",
              "Call 999/112 when required and start CPR",
              "Continue back blows only",
              "Sit them upright",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "5.1",
        questions: [
          {
            id: "pfa-a-5.1-1",
            question: "Which description best matches arterial bleeding?",
            options: [
              "Blood trickles slowly",
              "Blood spurts in time with the heartbeat and may be under pressure",
              "Blood is dry around the wound",
              "No visible bleeding",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-5.1-2",
            question: "Why is severe arterial bleeding life-threatening?",
            options: [
              "It always bruises badly",
              "Rapid blood loss can occur",
              "It is always painful",
              "It always stops quickly",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
              "Blood flows profusely from the wound",
              "Blood trickles from a graze",
              "Blood spurts with the heartbeat only",
              "Blood dries instantly",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
              "It is usually life-threatening",
              "Blood trickles and is not normally life-threatening",
              "It always needs a tourniquet",
              "It spurts under pressure",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "5.2",
        questions: [
          {
            id: "pfa-a-5.2-1",
            question: "Which approach helps reduce infection risk when treating external bleeding?",
            options: [
              "Aseptic technique where possible",
              "Bare hands on the wound",
              "Reusing dressings",
              "Ignoring contamination",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-5.2-2",
            question: "Which action is appropriate when managing paediatric external bleeding?",
            options: [
              "Sit or lay the casualty and examine the wound",
              "Make them stand and walk",
              "Delay treatment until records are completed",
              "Give food first",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
              "Apply direct pressure onto (or into) the wound and dress it",
              "Massage around the wound",
              "Apply heat before pressure",
              "Leave the wound uncovered",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-5.2-4",
            question: "Which may be included in catastrophic bleeding treatment?",
            options: [
              "Wound packing or tourniquet application",
              "Ice pack only",
              "Plaster only",
              "Elevation only",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "6.1",
        questions: [
          {
            id: "pfa-a-6.1-1",
            question: "Which is a common sign of hypovolaemic shock?",
            options: [
              "Pale, clammy skin",
              "Warm flushed skin",
              "Slow deep breathing",
              "Reduced pulse rate",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.1-2",
            question: "Which breathing pattern may suggest shock?",
            options: [
              "Fast, shallow breathing",
              "Slow breathing during sleep",
              "Hiccups",
              "Yawning",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
              "Rise in pulse rate",
              "Pulse always drops",
              "No pulse change ever",
              "Pulse becomes normal immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.1-4",
            question: "Which symptom may indicate shock when upright?",
            options: [
              "Dizziness or passing out when sitting or standing",
              "Sneezing",
              "Earache",
              "Toothache",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "6.2",
        questions: [
          {
            id: "pfa-a-6.2-1",
            question: "What is a key first aid priority in hypovolaemic shock?",
            options: [
              "Treat the cause, such as bleeding",
              "Give food and drink immediately",
              "Encourage walking",
              "Apply heat directly to skin",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
              "Correct casualty positioning and keeping them warm",
              "Sitting upright in all cases",
              "Giving alcohol",
              "Delaying help",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.2-3",
            question: "What emergency action may be required for a child or infant in shock?",
            options: [
              "Call 999/112",
              "Call school office only",
              "Wait an hour",
              "Call 111 instead of 999/112 in all cases",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.2-4",
            question: "Which combination best matches first aid for hypovolaemic shock?",
            options: [
              "Treat cause, position casualty, keep warm, call 999/112",
              "Give water, sit upright, monitor only",
              "Encourage movement, cool casualty, delay help",
              "Ignore bleeding and observe",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "7.1",
        questions: [
          {
            id: "pfa-a-7.1-1",
            question: "What may be included in first aid for a bite?",
            options: [
              "Irrigation, dressing and seeking medical advice",
              "Abdominal thrusts",
              "Heat and massage",
              "Ignoring if the skin is broken",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-7.1-2",
            question: "What may be included in first aid for a sting?",
            options: [
              "Scraping off the sting and applying an ice pack",
              "Squeezing the sting repeatedly",
              "Covering tightly with a hot dressing",
              "Ignoring allergy symptoms",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-7.1-3",
            question: "If a sting is in the mouth, first aid may include:",
            options: [
              "Giving sips of cold water and monitoring for allergic reaction",
              "Giving hot drinks",
              "Lying flat immediately and sleeping",
              "Scraping the tongue with a spoon",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-7.1-4",
            question: "Which advice is appropriate for a nosebleed in a child?",
            options: [
              "Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
              "Head back, lie flat, swallow blood",
              "Blow the nose repeatedly",
              "Put tissue high into nose and tilt head back",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "extra",
        questions: [
          {
            id: "pfa-a-extra-1",
            question: "For paediatric CPR, after the initial rescue breaths, the compression to ventilation ratio is:",
            options: [
              "15:2",
              "20:2",
              "30:2",
              "10:1",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-extra-2",
            question: "Which statement is correct for choking first aid in infants?",
            options: [
              "Use abdominal thrusts instead of chest thrusts",
              "Use chest thrusts rather than abdominal thrusts",
              "Give only rescue breaths",
              "Skip back blows",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-extra-3",
            question: "For a bump or bruise in a child, appropriate first aid may include:",
            options: [
              "A cold compress for 10 minutes",
              "Applying heat immediately",
              "Tight bandaging for one hour",
              "Cutting the skin to release pressure",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-extra-4",
            question: "For a small splinter in a child (visible and easy to remove), the correct sequence is:",
            options: [
              "Clean area, remove with tweezers, dress",
              "Squeeze hard, leave open, monitor",
              "Cut skin with scissors, remove, bandage",
              "Cover and ignore",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "1.1",
        questions: [
          {
            id: "pfa-b-1.1-1",
            question: "Which sign may indicate a suspected fracture or dislocation?",
            options: [
              "Deformity",
              "Hiccups",
              "Earache",
              "Sneezing",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-1.1-2",
            question: "Which finding may suggest a sprain or strain?",
            options: [
              "Swelling or bruising",
              "Slurred speech",
              "Wheezing",
              "Rash",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-1.1-3",
            question: "Which term describes a grating sensation that may be present with a bone injury?",
            options: [
              "Cyanosis",
              "Crepitus",
              "Pallor",
              "Anaphylaxis",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-1.1-4",
            question: "Which combination best supports suspicion of a fracture/dislocation?",
            options: [
              "Pain, loss of power, unnatural movement",
              "Itching, rash, sneezing",
              "Nausea, diarrhoea, cramps",
              "Wheeze, cough, chest tightness",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "1.2",
        questions: [
          {
            id: "pfa-b-1.2-1",
            question: "What is an appropriate first aid action for a suspected fracture or dislocation?",
            options: [
              "Encourage movement to test the joint",
              "Immobilise the injury",
              "Massage the area firmly",
              "Apply heat immediately",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-1.2-2",
            question: "Which may be appropriate for a suspected fracture or dislocation?",
            options: [
              "Call 999/112 or arrange transport to hospital",
              "Ignore it if the child stops crying",
              "Give food and monitor only",
              "Ask the casualty to stretch it",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-1.2-3",
            question: "Which set of actions matches sprain/strain first aid in the indicative content?",
            options: [
              "Rest, Ice, Compression/comfortable support, Elevation",
              "Heat, Massage, Exercise, Elevation",
              "Rest, Aspirin, Heat, Stretching",
              "Cooling, Splinting, CPR, Elevation",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-1.2-4",
            question: "Which is appropriate first aid for a suspected sprain or strain?",
            options: [
              "Rest and ice with comfortable support and elevation",
              "Vigorous movement to prevent stiffness",
              "Immediate deep massage",
              "Tight tourniquet application",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "1.3",
        questions: [
          {
            id: "pfa-b-1.3-1",
            question: "Which sling is commonly used to support an injured forearm?",
            options: [
              "Elevated sling",
              "Support sling",
              "Pelvic sling",
              "Head sling",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-1.3-2",
            question: "Which sling is commonly used to raise and support an upper limb injury?",
            options: [
              "Support sling",
              "Elevated sling",
              "Compression wrap",
              "Collar only",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-1.3-3",
            question: "What must be demonstrated for this criterion?",
            options: [
              "Support sling only",
              "Elevated sling only",
              "Both a support sling and an elevated sling",
              "A sling and a tourniquet",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-1.3-4",
            question: "When applying a sling, the first aider should check:",
            options: [
              "Circulation to the fingers remains adequate",
              "The sling is tied as tightly as possible",
              "The hand is hidden completely",
              "The casualty cannot move fingers at all",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.1",
        questions: [
          {
            id: "pfa-b-2.1-1",
            question: "What is an important factor in recognising a suspected head injury?",
            options: [
              "Mechanism of injury",
              "Shoe size",
              "Favourite food",
              "Handwriting",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.1-2",
            question: "Recognition of suspected head injury may include checking:",
            options: [
              "Signs and symptoms and conscious levels",
              "Last meal only",
              "Medication only",
              "Hair colour",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.1-3",
            question: "Which may indicate a suspected spinal injury?",
            options: [
              "Pain or tenderness in the neck or back",
              "Mild rash on the arm",
              "Hiccuping",
              "Nosebleed only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.1-4",
            question: "The learner is not expected to differentiate between which head injury conditions?",
            options: [
              "Concussion, compression and skull fracture",
              "Asthma and anaphylaxis",
              "Stroke and seizure",
              "Sprain and strain",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.2",
        questions: [
          {
            id: "pfa-b-2.2-1",
            question: "An important first aid action for a suspected head injury is:",
            options: [
              "Determining when to call 999/112",
              "Giving food and drink",
              "Encouraging running",
              "Applying heat",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.2-2",
            question: "Which may be included in head injury first aid?",
            options: [
              "Maintaining airway and breathing",
              "Massaging the scalp",
              "Ignoring response levels if talking",
              "Forcing the casualty to stand",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.2-3",
            question: "Why should response levels be monitored in a head injury casualty?",
            options: [
              "To identify deterioration",
              "To test memory for schoolwork",
              "To decide appetite",
              "To avoid calling 999/112",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.2-4",
            question: "Head injury first aid may include dealing with:",
            options: [
              "Fluid loss",
              "Earwax",
              "Tooth decay",
              "Minor grazes only",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.3",
        questions: [
          {
            id: "pfa-b-2.3-1",
            question: "What is a key action in suspected spinal injury first aid?",
            options: [
              "Keep the head and neck in-line",
              "Twist the neck to check movement",
              "Sit the casualty upright quickly",
              "Massage the neck",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.3-2",
            question: "Which emergency action may be required for a suspected spinal injury?",
            options: [
              "Call 999/112",
              "Call 111 only in all cases",
              "Wait for parents only",
              "Arrange a taxi before assessment",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.3-3",
            question: "If the airway is at risk, first aid may include:",
            options: [
              "A safe method of recovery position while protecting the spine",
              "Leaving the airway unmanaged",
              "Sitting the casualty up",
              "Ignoring breathing if movement is painful",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.3-4",
            question: "Which statement best matches suspected spinal injury first aid?",
            options: [
              "Airway and breathing are managed while protecting the spine as far as possible",
              "Spinal alignment always takes priority over breathing",
              "Movement is encouraged to test injury",
              "Recovery position is never used under any circumstances",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.1",
        questions: [
          {
            id: "pfa-b-3.1-1",
            question: "For a small particle of dust in the eye, first aid may include:",
            options: [
              "Washing it out with clean water",
              "Rubbing the eye firmly",
              "Using tweezers on the eyeball",
              "Covering both eyes immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-3.1-2",
            question: "When irrigating the eye, why should the water run away from the good eye?",
            options: [
              "To avoid contaminating the unaffected eye",
              "To improve vision quickly",
              "To make the casualty blink less",
              "To stop tears forming",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-3.1-3",
            question: "A foreign body in the ear or nose (for example a marble) should usually be managed by:",
            options: [
              "Safe removal with a cotton bud",
              "Transport to hospital for safe removal",
              "Pushing it further in to grip it",
              "Irrigating the ear/nose with force",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-3.1-4",
            question: "Which statement is correct about foreign bodies in the ear or nose?",
            options: [
              "They should always be removed by the first aider immediately",
              "Hospital removal may be required for safe removal",
              "The child should blow hard repeatedly until it comes out",
              "It is safe to probe with tweezers in all cases",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.2",
        questions: [
          {
            id: "pfa-b-3.2-1",
            question: "For an embedded object in the eye, first aid may include:",
            options: [
              "Covering the injured eye",
              "Removing the object with fingers",
              "Rubbing the eye to dislodge it",
              "Irrigating until the object falls out",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-3.2-2",
            question: "Why may the good eye also need to be covered when there is an embedded object?",
            options: [
              "To reduce movement of the injured eye",
              "To improve hearing",
              "To stop sneezing",
              "To reduce temperature",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-3.2-3",
            question: "For a chemical in the eye, first aid may include:",
            options: [
              "Irrigation with large volumes of clean water (unless contraindicated)",
              "Covering the eye without irrigation",
              "Applying ointment first",
              "Waiting for pain to settle",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-3.2-4",
            question: "Which action may be required for serious eye injury (embedded object/chemical)?",
            options: [
              "Call 999/112 or arrange transport to hospital",
              "Give food and observe only",
              "Ask the child to keep blinking",
              "Use a dry tissue to clean the eye",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.1",
        questions: [
          {
            id: "pfa-b-4.1-1",
            question: "Which signs may indicate a diabetic hypoglycaemic emergency?",
            options: [
              "Fast onset, pale cold sweaty skin, lowered response",
              "Slow onset over weeks with dry skin",
              "Rash and wheeze only",
              "Ear pain and sore throat",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-4.1-2",
            question: "Which signs may indicate an asthma attack?",
            options: [
              "Wheezy breathing and difficulty speaking",
              "Deformity and crepitus",
              "Slurred speech and facial droop only",
              "Nosebleed and bruising",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-4.1-3",
            question: "Which may suggest an allergic reaction (not necessarily anaphylaxis)?",
            options: [
              "Red, itchy, raised rash (hives) and swelling",
              "Crushing chest pain",
              "Severe back pain",
              "Bone deformity",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-4.1-4",
            question: "Which sign is specifically associated with meningitis in infants?",
            options: [
              "Tense or bulging soft spot on the head",
              "Crepitus in the arm",
              "Blue fingernails only after running",
              "Swollen ankle",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.2",
        questions: [
          {
            id: "pfa-b-4.2-1",
            question: "For a diabetic hypoglycaemic emergency in a conscious child with sufficient response, first aid may include:",
            options: [
              "Giving 10g of glucose",
              "Giving insulin",
              "Withholding all food and drink",
              "Forcing exercise",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-4.2-2",
            question: "First aid for an asthma attack may include:",
            options: [
              "Assisting with a reliever inhaler and spacer, and calming/reassuring",
              "Lying flat immediately in all cases",
              "Giving food",
              "Applying a sling",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-4.2-3",
            question: "First aid for an allergic reaction may include:",
            options: [
              "Moving the casualty away from the trigger and monitoring for anaphylaxis",
              "Giving aspirin",
              "Encouraging vigorous exercise",
              "Ignoring mild symptoms",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-4.2-4",
            question: "Which action is appropriate for suspected meningitis or febrile convulsion concerns?",
            options: [
              "Call 999/112 when indicated and monitor airway/breathing",
              "Delay help until a rash appears",
              "Cool aggressively with ice baths",
              "Give food during a seizure",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "5.1",
        questions: [
          {
            id: "pfa-b-5.1-1",
            question: "Which sign may indicate extreme cold (hypothermia)?",
            options: [
              "Shivering followed by increasing stiffness as cooling worsens",
              "Hot dry flushed skin with no sweating",
              "Raised itchy rash",
              "Wheezing only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-5.1-2",
            question: "Which may indicate heat exhaustion?",
            options: [
              "Pale, sweaty skin with nausea or vomiting",
              "Cold rigid limbs and severe shivering only",
              "Deformity and crepitus",
              "Bulging fontanelle",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-5.1-3",
            question: "Which sign is more suggestive of heat stroke than heat exhaustion?",
            options: [
              "Hot, dry, flushed skin with no sweating",
              "Mild sweating after exercise",
              "Small bruise",
              "Runny nose",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "5.2",
        questions: [
          {
            id: "pfa-b-5.2-1",
            question: "First aid for hypothermia may include:",
            options: [
              "Replacing wet clothing with dry garments and wrapping in warm blankets",
              "Rubbing the skin vigorously",
              "Giving alcohol",
              "Cooling with cold water",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-5.2-2",
            question: "Which may be included in hypothermia first aid?",
            options: [
              "Covering the head and maintaining airway and breathing",
              "Leaving the casualty exposed to fresh air",
              "Forcing exercise",
              "Applying ice packs",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-5.2-3",
            question: "First aid for heat exhaustion may include:",
            options: [
              "Moving to a cool shaded area and rehydrating with water/ORS",
              "Wrapping in blankets",
              "Giving hot drinks",
              "Encouraging running to cool down",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-5.2-4",
            question: "What is a key action for suspected heat stroke?",
            options: [
              "Call 999/112 and start rapid cooling using the fastest method possible",
              "Give a warm drink and observe",
              "Delay cooling until ambulance arrives",
              "Keep the casualty in the heat source",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "6.1",
        questions: [
          {
            id: "pfa-b-6.1-1",
            question: "If electricity is still live, the first aider should:",
            options: [
              "Prevent anyone from approaching the casualty",
              "Touch the casualty quickly to assess response",
              "Start CPR immediately regardless of danger",
              "Pour water over the source",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.1-2",
            question: "What should be done before approaching a casualty involved in an electrical incident?",
            options: [
              "Take safe steps to isolate the power",
              "Move the casualty by hand",
              "Apply a burn dressing first",
              "Ask the casualty to stand up",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.1-3",
            question: "When is it safe to approach the casualty after an electrical incident?",
            options: [
              "Only once the scene is safe",
              "As soon as they stop moving",
              "Immediately if a parent is present",
              "After calling 111 only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.1-4",
            question: "Which statement best matches safe electrical incident management?",
            options: [
              "Scene safety and power isolation come before casualty contact",
              "Casualty contact comes before scene safety",
              "Water is always used to stop electrical danger",
              "Metal objects are safest for moving cables",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "6.2",
        questions: [
          {
            id: "pfa-b-6.2-1",
            question: "After the scene is made safe, first aid for electric shock may include:",
            options: [
              "Checking airway and breathing",
              "Giving food immediately",
              "Encouraging walking",
              "Ignoring burns",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.2-2",
            question: "Which may be required after an electric shock?",
            options: [
              "Resuscitation",
              "A sling only",
              "Nosebleed treatment",
              "Heat pack application",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.2-3",
            question: "First aid after electric shock may include treating:",
            options: [
              "Burns and other injuries",
              "Earwax only",
              "Toothache only",
              "Splinters only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.2-4",
            question: "What emergency action may be needed for an electric shock casualty?",
            options: [
              "Call 999/112",
              "Call 111 in all cases instead",
              "Wait one hour to reassess",
              "Send them back to play",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "7.1",
        questions: [
          {
            id: "pfa-b-7.1-1",
            question: "Which factor helps determine the severity of a burn or scald?",
            options: [
              "Burn/scald size",
              "Hair colour",
              "Time of day",
              "Favourite drink",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-7.1-2",
            question: "Which combination is relevant when assessing burn severity?",
            options: [
              "Cause, depth and location",
              "Job title, postcode and height",
              "Appetite, handwriting and shoe size",
              "Time since last meal only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-7.1-3",
            question: "Why is the casualty’s age relevant in burn/scald assessment?",
            options: [
              "It can affect severity and risk assessment",
              "It is only for paperwork",
              "It is unrelated to treatment decisions",
              "It only matters in adults",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-7.1-4",
            question: "Which list matches the indicative content for burn/scald severity recognition?",
            options: [
              "Cause, age, size, depth, location",
              "Colour, mood, appetite, height, weight",
              "Time, day, weather, season, clothing",
              "Speech, pulse, blood group, diet, school year",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "7.2",
        questions: [
          {
            id: "pfa-b-7.2-1",
            question: "For dry/wet heat burns, what cooling time is indicated?",
            options: [
              "5 minutes",
              "10 minutes",
              "20 minutes",
              "30 seconds",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-7.2-2",
            question: "During first aid for a burn/scald, what should be removed if possible?",
            options: [
              "Jewellery and loose clothing",
              "Stuck clothing only",
              "Blisters",
              "Dressings already applied",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-7.2-3",
            question: "First aid for a chemical burn may include:",
            options: [
              "Brushing away dry/powder chemicals and irrigating with copious water (unless contraindicated)",
              "Neutralising with another chemical",
              "Covering tightly before irrigation",
              "Applying ointment immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-7.2-4",
            question: "For an electrical burn, first aid may include:",
            options: [
              "Ensuring safe approach, checking DRABC, and cooling burns",
              "Touching the casualty before power is isolated",
              "Ignoring airway and breathing",
              "Applying heat packs to burns",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "8.1",
        questions: [
          {
            id: "pfa-b-8.1-1",
            question: "Which is a recognised route for poison to enter the body?",
            options: [
              "Ingested (swallowed)",
              "Seeing the substance",
              "Hearing about it",
              "Thinking about it",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-8.1-2",
            question: "Which route describes breathing in poisonous fumes?",
            options: [
              "Injected",
              "Inhalation",
              "Absorbed",
              "Ingested",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-8.1-3",
            question: "A poisonous substance entering through the skin is described as:",
            options: [
              "Absorbed",
              "Inhaled",
              "Ingested",
              "Injected",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-8.1-4",
            question: "Which route describes poison entering directly into tissue, muscle or blood vessels?",
            options: [
              "Inhaled",
              "Injected",
              "Swallowed",
              "Absorbed",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "8.2",
        questions: [
          {
            id: "pfa-b-8.2-1",
            question: "What is an important first action in suspected poisoning?",
            options: [
              "Ensure your own safety",
              "Force the casualty to vomit",
              "Give food immediately",
              "Leave the casualty alone",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-8.2-2",
            question: "For corrosive poison on the skin, first aid may include:",
            options: [
              "Diluting and washing away with water",
              "Covering with dry dressing only",
              "Scrubbing the skin firmly",
              "Applying ointment first",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-8.2-3",
            question: "For swallowed corrosive poison, and if sufficiently responsive, first aid may include:",
            options: [
              "Rinsing the mouth and giving frequent sips of milk or water",
              "Inducing vomiting",
              "Giving fizzy drinks",
              "Lying flat with no monitoring",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-8.2-4",
            question: "Which may be included in poisoning first aid?",
            options: [
              "Call 999/112, protect airway/breathing, and resuscitate if necessary using PPE/barrier devices",
              "Delay help until the exact poison is confirmed",
              "Give an unknown antidote",
              "Encourage exercise",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "9.1",
        questions: [
          {
            id: "pfa-b-9.1-1",
            question: "Which feature may indicate anaphylaxis affecting the airway?",
            options: [
              "Swelling of the tongue, lips or throat",
              "Bruise on the shin",
              "Earache",
              "Small cut",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-9.1-2",
            question: "Which breathing problem may suggest anaphylaxis?",
            options: [
              "Difficult, wheezy breathing or tight chest",
              "Hiccups after food",
              "Quiet sleep breathing",
              "Sneezing only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-9.1-3",
            question: "Which circulation signs may occur in anaphylaxis?",
            options: [
              "Pale, cold clammy skin and fast pulse",
              "Warm dry skin and slow pulse",
              "Local swelling only",
              "Ear pain and dizziness only",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "9.2",
        questions: [
          {
            id: "pfa-b-9.2-1",
            question: "What is a key first aid action for suspected anaphylaxis?",
            options: [
              "Call 999/112",
              "Give food and drink",
              "Wait to see if symptoms settle fully",
              "Encourage walking",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-9.2-2",
            question: "First aid for anaphylaxis may include:",
            options: [
              "Assisting the casualty to use their adrenaline auto-injector",
              "Giving aspirin",
              "Applying a sling",
              "Giving milk",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-9.2-3",
            question: "Which is included in first aid for anaphylaxis?",
            options: [
              "Correct casualty positioning",
              "Tight bandaging of both legs",
              "Delaying emergency help",
              "Cooling the casualty with ice only",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-9.2-4",
            question: "If the casualty becomes unresponsive and is not breathing normally, the first aider should:",
            options: [
              "Begin resuscitation as required",
              "Wait for the auto-injector to work",
              "Sit them upright unsupported",
              "Give a drink",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "9.3",
        questions: [
          {
            id: "pfa-b-9.3-1",
            question: "For assessment, the adrenaline auto-injector demonstration must use:",
            options: [
              "A live auto-injector",
              "A training device",
              "A syringe and water",
              "A pen torch",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-9.3-2",
            question: "Why should a live auto-injector not be used for demonstration?",
            options: [
              "The assessment requires a training device only",
              "Training devices are stronger",
              "Live devices do not contain adrenaline",
              "Live devices cannot be held safely",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-9.3-3",
            question: "Which statement is correct for this criterion?",
            options: [
              "The learner must demonstrate with a training device, not a live auto-injector",
              "Verbal description only is always enough",
              "A live device may be used on another learner",
              "The learner must self-inject",
            ],
            correctAnswer: 0,
          },
        ],
      },
    ],
  },
};
