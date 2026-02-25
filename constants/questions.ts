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

export function getShuffledQuestions(subjectId: string, topicId: string): Question[] {
  const data = QUESTION_BANK[subjectId]?.[topicId];
  if (!data || data.length === 0) return [];

  if (isACGrouped(data)) {
    const selected: Question[] = [];
    for (const group of data) {
      const randomIndex = Math.floor(Math.random() * group.questions.length);
      selected.push({ ...group.questions[randomIndex], options: [...group.questions[randomIndex].options] });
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
        id: "efaw-1",
        question: "What is the primary purpose of the recovery position?",
        options: [
          "To maintain an open airway",
          "To reduce blood pressure",
          "To prevent hypothermia",
          "To immobilise the spine",
        ],
        correctAnswer: 0,
      },
      {
        id: "efaw-2",
        question: "How many rescue breaths should be given before starting chest compressions on an adult?",
        options: [
          "5",
          "2",
          "3",
          "1",
        ],
        correctAnswer: 1,
      },
      {
        id: "efaw-3",
        question: "What is the correct ratio of chest compressions to rescue breaths for adult CPR?",
        options: [
          "15:2",
          "15:1",
          "30:2",
          "30:1",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-4",
        question: "When treating a severe burn, what should you do first?",
        options: [
          "Apply a dry sterile dressing",
          "Apply butter or cream to the burn",
          "Cool the burn with running cold water for at least 20 minutes",
          "Pop any blisters that have formed",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-5",
        question: "What does the acronym AED stand for?",
        options: [
          "Automatic Emergency Device",
          "Automated External Defibrillator",
          "Advanced Emergency Defibrillator",
          "Automatic External Device",
        ],
        correctAnswer: 1,
      },
      {
        id: "efaw-6",
        question: "What is the first thing you should do when you arrive at an emergency scene?",
        options: [
          "Call an ambulance immediately",
          "Begin CPR on the casualty",
          "Check for danger to yourself and others",
          "Ask bystanders what happened",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-7",
        question: "How deep should chest compressions be on an adult during CPR?",
        options: [
          "2-3 cm",
          "5-6 cm",
          "7-8 cm",
          "3-4 cm",
        ],
        correctAnswer: 1,
      },
      {
        id: "efaw-8",
        question: "What is the recommended rate of chest compressions per minute for adult CPR?",
        options: [
          "60-80 per minute",
          "80-100 per minute",
          "100-120 per minute",
          "120-140 per minute",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-9",
        question: "Which of the following is a sign of a severe allergic reaction (anaphylaxis)?",
        options: [
          "Mild itching on one arm",
          "Slight headache",
          "Difficulty breathing and swelling of the throat",
          "A small localised rash",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-10",
        question: "What should you do if a casualty is choking and becomes unconscious?",
        options: [
          "Continue with abdominal thrusts",
          "Place them in the recovery position",
          "Lower them to the ground and begin CPR",
          "Give them water to drink",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-11",
        question: "How long should you cool a burn under cold running water?",
        options: [
          "5 minutes",
          "10 minutes",
          "20 minutes",
          "30 minutes",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-12",
        question: "What is the correct treatment for a nosebleed?",
        options: [
          "Tilt the head back and pinch the bridge of the nose",
          "Lean forward and pinch the soft part of the nose for at least 10 minutes",
          "Lie the casualty down flat",
          "Pack the nose with cotton wool",
        ],
        correctAnswer: 1,
      },
      {
        id: "efaw-13",
        question: "Which type of bleeding is most life-threatening?",
        options: [
          "Capillary bleeding",
          "Venous bleeding",
          "Arterial bleeding",
          "Internal bruising",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-14",
        question: "What number should you call for emergency services in the UK?",
        options: [
          "911",
          "112",
          "999",
          "Both 999 and 112",
        ],
        correctAnswer: 3,
      },
      {
        id: "efaw-15",
        question: "What should you do if you suspect a casualty has a spinal injury?",
        options: [
          "Roll them into the recovery position immediately",
          "Keep them still and support their head and neck",
          "Help them sit up slowly",
          "Give them a warm drink",
        ],
        correctAnswer: 1,
      },
      {
        id: "efaw-16",
        question: "What is the first action for treating a casualty who is in shock?",
        options: [
          "Give them food and water",
          "Lay them down, raise their legs, and keep them warm",
          "Sit them upright",
          "Apply cold compresses to their forehead",
        ],
        correctAnswer: 1,
      },
      {
        id: "efaw-17",
        question: "How should you treat a suspected fracture?",
        options: [
          "Try to push the bone back into place",
          "Apply heat to the area",
          "Immobilise the injury and seek medical help",
          "Massage the affected area",
        ],
        correctAnswer: 2,
      },
      {
        id: "efaw-18",
        question: "When using an AED, what should you do before delivering a shock?",
        options: [
          "Pour water on the chest",
          "Ensure nobody is touching the casualty",
          "Remove the pads and reposition them",
          "Continue chest compressions during the shock",
        ],
        correctAnswer: 1,
      },
      {
        id: "efaw-19",
        question: "What does DRABC stand for in the primary survey?",
        options: [
          "Danger, Response, Airway, Breathing, Circulation",
          "Danger, Recovery, Assess, Breathing, CPR",
          "Detect, Respond, Airway, Breathe, Call",
          "Danger, Rest, Airway, Blood, Consciousness",
        ],
        correctAnswer: 0,
      },
      {
        id: "efaw-20",
        question: "What is the main risk of leaving an unconscious breathing casualty on their back?",
        options: [
          "They may get cold",
          "Their tongue or vomit could block their airway",
          "Their blood pressure will drop",
          "They may develop a headache",
        ],
        correctAnswer: 1,
      },
    ],
    epfa: [
      {
        id: "epfa-1",
        question: "What is the correct ratio of chest compressions to rescue breaths for infant CPR by a single rescuer?",
        options: [
          "15:2",
          "30:2",
          "5:1",
          "10:2",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-2",
        question: "At what age does a child become classified as an adult for CPR purposes?",
        options: [
          "12 years",
          "16 years",
          "Puberty",
          "18 years",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-3",
        question: "How should you open the airway of an infant?",
        options: [
          "Head tilt with significant extension",
          "Head in a neutral position with slight chin lift",
          "Jaw thrust only",
          "Lift the chin without tilting the head at all",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-4",
        question: "What is the recommended technique for giving rescue breaths to an infant?",
        options: [
          "Mouth-to-mouth only",
          "Mouth-to-nose only",
          "Mouth-to-mouth-and-nose",
          "Use a bag-valve mask only",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-5",
        question: "A 2-year-old child is choking and conscious but unable to cough effectively. What should you do first?",
        options: [
          "Perform abdominal thrusts",
          "Give up to 5 back blows between the shoulder blades",
          "Attempt to sweep the object from the mouth",
          "Begin CPR immediately",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-6",
        question: "How many back blows should you give a choking infant before moving to chest thrusts?",
        options: [
          "3",
          "10",
          "5",
          "1",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-7",
        question: "What position should a choking infant be placed in when delivering back blows?",
        options: [
          "Sitting upright on your knee",
          "Face down along your forearm with head lower than chest",
          "Lying flat on their back on a table",
          "Held upside down by the ankles",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-8",
        question: "What is a febrile convulsion?",
        options: [
          "A seizure caused by a head injury",
          "A seizure caused by a rapid rise in body temperature",
          "A seizure caused by low blood sugar",
          "A seizure caused by dehydration",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-9",
        question: "What is the most important action during a febrile convulsion?",
        options: [
          "Cool the child rapidly with cold water",
          "Place something in the child's mouth to prevent biting",
          "Protect the child from injury and call for medical help",
          "Restrain the child to prevent movement",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-10",
        question: "Which of the following is a characteristic sign of meningitis in a child?",
        options: [
          "Persistent coughing",
          "A non-blanching rash (glass test positive)",
          "Swollen ankles",
          "Increased appetite",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-11",
        question: "How should you check for meningitis rash using the glass test?",
        options: [
          "Shine a light through the skin",
          "Press a clear glass firmly against the rash to see if it fades",
          "Apply ice to the rash and observe",
          "Rub the rash to see if it disappears",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-12",
        question: "What depth should chest compressions be for an infant during CPR?",
        options: [
          "About 1 cm",
          "About 4 cm (approximately one-third of the depth of the chest)",
          "About 5-6 cm",
          "About 2 cm",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-13",
        question: "When performing chest compressions on an infant, which technique should you use?",
        options: [
          "Heel of one hand on the centre of the chest",
          "Two fingers placed on the lower half of the breastbone",
          "Both hands interlocked on the breastbone",
          "One fist pressed into the abdomen",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-14",
        question: "A child has croup. Which of the following is a typical symptom?",
        options: [
          "High-pitched wheeze on breathing out",
          "A barking cough and stridor",
          "Productive cough with green sputum",
          "Silent chest with no air movement",
        ],
        correctAnswer: 1,
      },
      {
        id: "epfa-15",
        question: "What should you do if a child has a severe asthma attack and their reliever inhaler is not working?",
        options: [
          "Give them a hot drink to relax the airways",
          "Lay them flat on their back",
          "Call 999 and help them sit upright in a comfortable position",
          "Encourage them to run around to open the airways",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-16",
        question: "At what temperature is a child generally considered to have a fever?",
        options: [
          "35.5°C or above",
          "36.5°C or above",
          "38°C or above",
          "40°C or above",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-17",
        question: "What is the correct first aid treatment for a child who has swallowed a harmful substance?",
        options: [
          "Make the child vomit immediately",
          "Give the child milk to neutralise the poison",
          "Call 999, do not induce vomiting, and try to identify the substance",
          "Give the child large amounts of water",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-18",
        question: "How should you position an unresponsive breathing child?",
        options: [
          "Sitting upright supported by pillows",
          "Lying flat on their back",
          "In the recovery position on their side",
          "Lying face down (prone position)",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-19",
        question: "Which of the following is a sign of severe dehydration in a child?",
        options: [
          "Increased urination",
          "Flushed, warm skin",
          "Sunken eyes and dry mouth with no tears when crying",
          "Excessive sweating",
        ],
        correctAnswer: 2,
      },
      {
        id: "epfa-20",
        question: "For a child aged 1-12, what technique is used for choking relief after back blows are ineffective?",
        options: [
          "Chest thrusts only",
          "Abdominal thrusts (Heimlich manoeuvre)",
          "Finger sweeps of the mouth",
          "Blowing into the child's mouth",
        ],
        correctAnswer: 1,
      },
    ],
    faw: [
      {
        id: "faw-1",
        question: "What are the signs and symptoms of a heart attack?",
        options: [
          "Sudden sharp pain in the leg and dizziness",
          "Central crushing chest pain, possibly radiating to the jaw and left arm, with shortness of breath",
          "Severe headache with blurred vision",
          "Pain in the lower back and nausea",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-2",
        question: "What does the acronym FAST stand for in relation to stroke recognition?",
        options: [
          "First Aid Stroke Treatment",
          "Face, Arms, Speech, Time",
          "Find, Assess, Support, Treat",
          "Fast Action Saves Time",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-3",
        question: "A worker is having a severe asthma attack. What is the correct first aid?",
        options: [
          "Lay them down and elevate their legs",
          "Help them sit upright, assist with their reliever inhaler, and call 999 if no improvement",
          "Give them a paper bag to breathe into",
          "Encourage them to take deep breaths and walk around",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-4",
        question: "A diabetic colleague becomes confused, pale, and sweaty. What condition do you suspect and what should you do?",
        options: [
          "Hyperglycaemia – give them insulin immediately",
          "Hypoglycaemia – give them a sugary drink or glucose tablets if conscious",
          "A stroke – call 999 immediately without giving anything",
          "Food poisoning – make them vomit",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-5",
        question: "What is the minimum first aid provision required in a low-risk workplace with fewer than 25 employees?",
        options: [
          "A fully trained first aider and a first aid room",
          "An appointed person and a suitably stocked first aid kit",
          "Two qualified first aiders on every shift",
          "Only a telephone to call emergency services",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-6",
        question: "Which legislation governs first aid provision in the workplace in the UK?",
        options: [
          "The First Aid at Work Act 1998",
          "The Health and Safety at Work etc. Act 1974 and the Health and Safety (First Aid) Regulations 1981",
          "The Workplace Safety Directive 2005",
          "The Employment Rights Act 1996",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-7",
        question: "What should you do if a chemical splashes into a worker's eye?",
        options: [
          "Rub the eye to remove the chemical",
          "Cover the eye with a dry pad and seek medical help",
          "Flush the eye with clean water for at least 20 minutes, ensuring runoff flows away from the unaffected eye",
          "Apply an eye ointment from the first aid kit",
        ],
        correctAnswer: 2,
      },
      {
        id: "faw-8",
        question: "A colleague has an embedded object in a wound. What is the correct treatment?",
        options: [
          "Remove the object and apply direct pressure",
          "Leave the object in place, apply pressure around it, and build up padding either side",
          "Push the object in further to stop the bleeding",
          "Pull the object out and apply a tourniquet above the wound",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-9",
        question: "What is the primary danger of a head injury?",
        options: [
          "Bruising to the face",
          "Compression of the brain due to swelling or bleeding inside the skull",
          "Temporary loss of hearing",
          "Skin infection at the wound site",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-10",
        question: "A worker has been electrocuted. What should you do first?",
        options: [
          "Pull them away from the electrical source with your bare hands",
          "Ensure the power source is isolated before approaching the casualty",
          "Pour water on them to disperse the electricity",
          "Begin CPR immediately without checking the scene",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-11",
        question: "What is the purpose of a workplace accident book?",
        options: [
          "To record all staff working hours",
          "To document workplace accidents and incidents as required by law",
          "To record first aid kit stock levels only",
          "To log staff complaints about working conditions",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-12",
        question: "Under RIDDOR, which of the following must be reported to the HSE?",
        options: [
          "Any minor cut treated with a plaster",
          "A workplace fatality, specified injury, or an injury causing more than 7 days' incapacitation",
          "Any first aid treatment given in the workplace",
          "Only injuries that result in hospitalisation for more than 48 hours",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-13",
        question: "What are the signs of internal bleeding?",
        options: [
          "Visible bright red bleeding from a wound",
          "Pale, cold, clammy skin; rapid weak pulse; tenderness or rigidity of the abdomen",
          "High fever and rash",
          "Swollen joints and bruised fingernails only",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-14",
        question: "How should you treat a casualty who has inhaled toxic fumes?",
        options: [
          "Move them into the contaminated area so they can acclimatise",
          "Remove them to fresh air if safe to do so, monitor breathing, and call 999",
          "Give them a drink of water and tell them to rest",
          "Make them breathe into a paper bag",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-15",
        question: "What is crush injury syndrome?",
        options: [
          "A bruise caused by a minor impact",
          "A life-threatening condition where toxins released from crushed muscle tissue can cause kidney failure and cardiac arrest upon release of compression",
          "A type of fracture caused by heavy lifting",
          "Swelling caused by repetitive strain injury",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-16",
        question: "A worker is having a seizure. What should you do?",
        options: [
          "Restrain them to stop the convulsions",
          "Place something in their mouth to prevent them biting their tongue",
          "Protect them from injury, do not restrain, and time the seizure; call 999 if it lasts more than 5 minutes",
          "Pour cold water on their face to bring them round",
        ],
        correctAnswer: 2,
      },
      {
        id: "faw-17",
        question: "Which of the following is a sign of hypothermia?",
        options: [
          "Hot, flushed skin and excessive sweating",
          "Shivering, confusion, slurred speech, and slow breathing",
          "Rapid pulse and high blood pressure",
          "Localised pain in the fingers only",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-18",
        question: "What is the correct treatment for a suspected spinal injury in the workplace?",
        options: [
          "Help the casualty stand up and walk to the first aid room",
          "Keep the casualty still, support the head and neck in line with the body, and call 999",
          "Roll them onto their front immediately",
          "Give them pain relief medication from the first aid kit",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-19",
        question: "What is anaphylaxis and how should it be treated?",
        options: [
          "A mild allergic reaction treated with antihistamines only",
          "A severe life-threatening allergic reaction treated with an adrenaline auto-injector and calling 999",
          "A type of asthma attack treated with a blue inhaler",
          "A panic attack treated by breathing into a paper bag",
        ],
        correctAnswer: 1,
      },
      {
        id: "faw-20",
        question: "When should a first aider consider using a tourniquet?",
        options: [
          "For any minor wound that is bleeding",
          "Only in cases of catastrophic limb bleeding that cannot be controlled by direct pressure",
          "Whenever a fracture is suspected",
          "For all arterial bleeds regardless of severity",
        ],
        correctAnswer: 1,
      },
    ],
    pfa: [
      {
        id: "pfa-1",
        question: "What is the correct compression depth for infant CPR?",
        options: [
          "At least 5 cm",
          "About 4 cm (one-third of chest depth)",
          "About 1-2 cm",
          "About 6 cm",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-2",
        question: "How many initial rescue breaths should be given to an unresponsive, non-breathing child before starting compressions?",
        options: [
          "2",
          "5",
          "10",
          "3",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-3",
        question: "What is the correct CPR ratio for a child when performed by two healthcare rescuers?",
        options: [
          "30:2",
          "15:2",
          "5:1",
          "10:1",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-4",
        question: "A 6-month-old baby is choking and unable to cry. After back blows are ineffective, what should you do next?",
        options: [
          "Perform abdominal thrusts",
          "Give chest thrusts using two fingers on the breastbone",
          "Attempt blind finger sweeps",
          "Turn the infant upside down and shake them",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-5",
        question: "What is the normal resting respiratory rate for an infant (under 1 year)?",
        options: [
          "12-20 breaths per minute",
          "30-40 breaths per minute",
          "8-12 breaths per minute",
          "50-60 breaths per minute",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-6",
        question: "A child has a severe allergic reaction with facial swelling and difficulty breathing. What should you do?",
        options: [
          "Give them an antihistamine tablet and wait",
          "Call 999, use their adrenaline auto-injector if available, and help them into a comfortable position",
          "Give them a cold drink to reduce the swelling",
          "Place them flat on their back with legs elevated",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-7",
        question: "How should you cool a burn on a child?",
        options: [
          "Apply ice directly to the burn",
          "Cool under cool running water for at least 20 minutes",
          "Apply butter or toothpaste to the burn",
          "Wrap tightly in cling film immediately without cooling",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-8",
        question: "What percentage of body surface area does a child's head represent compared to an adult?",
        options: [
          "The same as an adult (9%)",
          "A larger proportion (up to 18%)",
          "A smaller proportion (about 5%)",
          "It depends on the child's weight, not age",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-9",
        question: "What is the glass test used to check for?",
        options: [
          "Broken bones",
          "A non-blanching rash that may indicate meningitis or septicaemia",
          "The level of consciousness",
          "The severity of a burn",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-10",
        question: "What should you do if a child has a febrile convulsion that lasts longer than 5 minutes?",
        options: [
          "Place them in a cold bath",
          "Call 999, protect them from injury, and do not restrain them",
          "Give them medication to reduce their temperature",
          "Hold them tightly until the convulsion stops",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-11",
        question: "What is croup and what are its main symptoms?",
        options: [
          "A bacterial skin infection causing a red rash",
          "A viral infection causing swelling of the upper airway, with a barking cough, stridor, and hoarseness",
          "A fungal infection causing white patches in the mouth",
          "A digestive illness causing severe vomiting and diarrhoea",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-12",
        question: "What is the most common cause of cardiac arrest in children?",
        options: [
          "A primary heart condition",
          "Respiratory failure leading to hypoxia",
          "Electrocution",
          "Severe allergic reaction",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-13",
        question: "How should you treat a child with a suspected fracture of the forearm?",
        options: [
          "Attempt to realign the bone",
          "Immobilise the arm with padding and a sling, and seek medical attention",
          "Apply heat to the injured area",
          "Encourage the child to move the arm to test for pain",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-14",
        question: "An infant is unresponsive. How should you check for breathing?",
        options: [
          "Place your ear near the nose and look at the stomach for movement",
          "Look, listen, and feel for normal breathing for no more than 10 seconds",
          "Check their pulse for 30 seconds",
          "Shake them vigorously to stimulate breathing",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-15",
        question: "What is the recovery position used for in paediatric first aid?",
        options: [
          "To treat a choking child",
          "To maintain an open airway in an unresponsive breathing child",
          "To splint a broken leg",
          "To stop bleeding from a wound",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-16",
        question: "Which childhood illness is characterised by a high-pitched inspiratory whoop?",
        options: [
          "Measles",
          "Whooping cough (pertussis)",
          "Chickenpox",
          "Mumps",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-17",
        question: "A child has swallowed a button battery. What should you do?",
        options: [
          "Give them bread to eat to help pass the battery",
          "Call 999 immediately as button batteries can cause severe internal burns",
          "Make them vomit to bring the battery up",
          "Wait and see if they develop symptoms",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-18",
        question: "What is the correct dose of adrenaline auto-injector for a child weighing between 15-30 kg?",
        options: [
          "150 micrograms (junior auto-injector)",
          "300 micrograms (adult auto-injector)",
          "500 micrograms",
          "50 micrograms",
        ],
        correctAnswer: 0,
      },
      {
        id: "pfa-19",
        question: "How should you manage a child with a nosebleed?",
        options: [
          "Tilt their head back and plug the nose with cotton wool",
          "Sit them forward, pinch the soft part of the nose for at least 10 minutes",
          "Lay them flat and apply ice to the forehead",
          "Tell them to blow their nose hard to clear the blood",
        ],
        correctAnswer: 1,
      },
      {
        id: "pfa-20",
        question: "What are the signs of severe dehydration in an infant?",
        options: [
          "Frequent wet nappies and active behaviour",
          "Sunken fontanelle, dry mouth, fewer wet nappies, and drowsiness",
          "Excessive drooling and runny nose",
          "Swollen abdomen and vomiting only",
        ],
        correctAnswer: 1,
      },
    ],
  },
};
