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
    const meta = TOPIC_META[`${subjectId}:${topicId}`];
    if (meta?.questionsPerBank) return meta.questionsPerBank;
    return data.length;
  }
  return (data as Question[]).length;
}

const TOPIC_META: Record<string, { questionsPerBank?: number }> = {
  "first-aid:pfa": { questionsPerBank: 40 },
};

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
    const meta = TOPIC_META[`${subjectId}:${topicId}`];
    const maxQ = meta?.questionsPerBank;
    const shuffled = shuffleArray(selected);
    if (maxQ && shuffled.length > maxQ) {
      return shuffled.slice(0, maxQ);
    }
    return shuffled;
  }

  return shuffleArray((data as Question[]).map((q) => ({
    ...q,
    options: [...q.options],
  })));
}

export const QUESTION_BANK: QuestionBank = {
  construction: {
      hscon: [
        {
        ac: "1.1",
        questions: [
          {
            id: "hscon-1_1-1",
            question: "What is the main purpose of a risk assessment?",
            options: [
              "To allocate job roles",
              "To record attendance",
              "To identify hazards and control risks",
              "To order equipment",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_1-2",
            question: "What is the main purpose of a method statement?",
            options: [
              "To outline how work will be carried out safely",
              "To advertise site rules",
              "To record payroll details",
              "To replace all training",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_1-3",
            question: "Which statement best describes the difference between a risk assessment and a method statement?",
            options: [
              "Risk assessments identify hazards; method statements explain safe working steps and controls",
              "They are exactly the same thing",
              "Risk assessments list staff names; method statements list wages",
              "Risk assessments are optional; method statements are legal permits",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_1-4",
            question: "Why are risk assessments and method statements used together?",
            options: [
              "To identify risks and explain safe controls for the task",
              "To plan holidays and shifts",
              "To avoid supervision on site",
              "To increase paperwork only",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "1.2",
        questions: [
          {
            id: "hscon-1_2-1",
            question: "Why must employers carry out suitable health and safety risk assessments?",
            options: [
              "It is optional guidance only",
              "It is a legal requirement",
              "It is only needed after an accident",
              "It is only for large companies",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_2-2",
            question: "Who is generally responsible for ensuring risk assessments are in place at work?",
            options: [
              "Members of the public",
              "Delivery drivers",
              "Visitors",
              "Employers",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-1_2-3",
            question: "Which statement is correct about method statements in construction safety?",
            options: [
              "They are only used for payroll",
              "They help demonstrate planned safe systems of work",
              "They remove the need for competence",
              "They are only for office tasks",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_2-4",
            question: "What is a key legal expectation regarding workplace risk control?",
            options: [
              "Controls are only needed after enforcement action",
              "Hazards should be ignored if work is urgent",
              "Only workers decide controls individually",
              "Risks should be assessed and controlled appropriately",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "1.3",
        questions: [
          {
            id: "hscon-1_3-1",
            question: "Which is a common cause of work-related fatalities in construction?",
            options: [
              "Fall from height",
              "Paper cuts",
              "Mild sunburn",
              "Keyboard strain",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_3-2",
            question: "Which is a common cause of work-related fatality mentioned in guidance?",
            options: [
              "Eyestrain",
              "Hay fever",
              "Ear infection",
              "Hit by vehicles",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-1_3-3",
            question: "Which is a common cause of work-related injury?",
            options: [
              "Wearing clean gloves",
              "Eating lunch too quickly",
              "Taking breaks",
              "Slips, trips and falls",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-1_3-4",
            question: "Which activity is commonly linked to work-related injuries?",
            options: [
              "Signing in at reception",
              "Reading site signs",
              "Incorrect manual handling",
              "Wearing PPE",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "1.4",
        questions: [
          {
            id: "hscon-1_4-1",
            question: "What is a likely implication of failing to prevent workplace accidents?",
            options: [
              "Lower training needs",
              "Faster promotions",
              "Increased injuries and harm",
              "Improved morale",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_4-2",
            question: "What can poor health and safety control lead to for a business?",
            options: [
              "Fewer delays in all cases",
              "Lost time and disruption",
              "Reduced need for supervision",
              "Guaranteed profit",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_4-3",
            question: "What may happen if ill health at work is not prevented?",
            options: [
              "Site rules become simpler",
              "PPE becomes unnecessary",
              "Workers may suffer long-term health problems",
              "Risk assessments are no longer needed",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_4-4",
            question: "Which is a possible consequence of poor accident prevention?",
            options: [
              "Less need to report incidents",
              "Damage to people, property and reputation",
              "Reduced insurance requirements",
              "Better public confidence",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.5",
        questions: [
          {
            id: "hscon-1_5-1",
            question: "In health and safety, what is an accident?",
            options: [
              "An unplanned event causing injury or damage",
              "A hazard that has not happened yet",
              "A planned event",
              "A risk assessment error only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_5-2",
            question: "What is a near miss?",
            options: [
              "A permit to work",
              "A hazard warning sign",
              "An event that caused serious injury",
              "An unplanned event that could have caused harm but did not",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-1_5-3",
            question: "What is a hazard?",
            options: [
              "Anything with the potential to cause harm",
              "A person supervising work",
              "The chance of harm happening",
              "A completed accident report",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_5-4",
            question: "What does competence mean in health and safety?",
            options: [
              "Working quickly without supervision",
              "Experience, knowledge and ability to do a task safely",
              "Having worked on one site before",
              "Owning PPE",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.6",
        questions: [
          {
            id: "hscon-1_6-1",
            question: "Which is a typical risk linked to poor storage of materials?",
            options: [
              "Collapse of stacked materials",
              "Lower fire risk",
              "Better access routes",
              "Improved segregation",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_6-2",
            question: "Which is a typical risk linked to services on site?",
            options: [
              "Smoother vehicle movement",
              "Improved trench access",
              "Reduced flooding risk",
              "Fractured gas pipe",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-1_6-3",
            question: "Which is a typical risk linked to wastes in construction?",
            options: [
              "Better water quality",
              "Oil leaking into soil",
              "Reduced contamination",
              "Improved air quality",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_6-4",
            question: "Which is a typical risk linked to work activities?",
            options: [
              "Improved welfare provision",
              "Reduced need for supervision",
              "Exposure to noise/vibration causing ill health",
              "Better housekeeping",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "1.7",
        questions: [
          {
            id: "hscon-1_7-1",
            question: "Why is it important to report near misses?",
            options: [
              "To increase blame",
              "To avoid training",
              "To replace inspections",
              "To identify hazards before someone is harmed",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-1_7-2",
            question: "Why should accidents be reported?",
            options: [
              "To support investigation and corrective action",
              "To reduce supervision",
              "To avoid records being kept",
              "To delay work",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_7-3",
            question: "What can reporting accidents and near misses help improve?",
            options: [
              "Fuel costs only",
              "Health and safety performance",
              "Pay rates",
              "Staff uniforms",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_7-4",
            question: "What is a key reason for reporting incidents promptly?",
            options: [
              "It guarantees no repeat incidents",
              "Details are more likely to be accurate",
              "It removes the need for witnesses",
              "It prevents all legal duties automatically",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "1.8",
        questions: [
          {
            id: "hscon-1_8-1",
            question: "What is a typical step in accident reporting?",
            options: [
              "Report the incident to a supervisor/manager",
              "Tell a friend only",
              "Wait until the end of the month",
              "Post it on social media",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_8-2",
            question: "What should accident reporting usually include?",
            options: [
              "Payroll information",
              "Personal opinions only",
              "Rumours from other workers",
              "Key facts about what happened and who was involved",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-1_8-3",
            question: "When should an accident normally be reported?",
            options: [
              "Only at annual review",
              "Within the required workplace timescale",
              "Only if emergency services attend",
              "Whenever convenient weeks later",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_8-4",
            question: "Which record is commonly used in accident reporting procedures?",
            options: [
              "Permit to work only",
              "Method statement only",
              "Accident book/report form",
              "Delivery note only",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "1.9",
        questions: [
          {
            id: "hscon-1_9-1",
            question: "Who is typically responsible for completing or ensuring completion of an accident report?",
            options: [
              "The public",
              "Supervisor or manager",
              "Delivery driver",
              "Any visitor",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_9-2",
            question: "If a worker is injured, who would usually ensure the accident is formally recorded?",
            options: [
              "The line manager/supervisor",
              "The nearest subcontractor not involved",
              "The canteen staff",
              "Security guard only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_9-3",
            question: "Which statement is most accurate?",
            options: [
              "No one is responsible unless serious injury occurs",
              "Only the injured person can report accidents",
              "Only emergency services can make reports",
              "Accident reports are usually the responsibility of designated workplace management/supervision",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-1_9-4",
            question: "Why is having a responsible person for accident reporting important?",
            options: [
              "It removes the need for witnesses",
              "It replaces risk assessments",
              "It helps ensure incidents are recorded correctly and promptly",
              "It prevents all accidents",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "1.10",
        questions: [
          {
            id: "hscon-1_10-1",
            question: "What is a dynamic risk assessment?",
            options: [
              "On-the-spot assessment of changing hazards",
              "A yearly site audit",
              "A written method statement only",
              "A financial risk review",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_10-2",
            question: "Why are dynamic risk assessments important?",
            options: [
              "They help workers respond safely to changing conditions",
              "They remove the need for planning",
              "They replace competence",
              "They are only for office work",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_10-3",
            question: "When is a dynamic risk assessment most useful?",
            options: [
              "During payroll checks",
              "After the site closes",
              "When hazards change during the task",
              "Only before work starts",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_10-4",
            question: "What is the purpose of a dynamic risk assessment in simple terms?",
            options: [
              "To allocate tools",
              "To record attendance",
              "To inspect welfare facilities",
              "To make quick safety decisions based on current hazards",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "2.1",
        questions: [
          {
            id: "hscon-2_1-1",
            question: "Why is safe manual handling important?",
            options: [
              "To remove need for supervision",
              "To reduce risk of injury to workers",
              "To increase load weights",
              "To avoid using PPE",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-2_1-2",
            question: "Manual handling refers to:",
            options: [
              "Lifting with cranes only",
              "Storing materials only",
              "Driving plant vehicles only",
              "Any transporting or supporting of a load by hand or bodily force",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_1-3",
            question: "Why should safe manual handling be used when moving materials?",
            options: [
              "To avoid using equipment",
              "To speed up all tasks",
              "To protect health and improve safety",
              "To reduce communication",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-2_1-4",
            question: "What is a key reason for following manual handling guidance?",
            options: [
              "To reduce strains and musculoskeletal injuries",
              "To increase manual lifting only",
              "To avoid risk assessments",
              "To replace training",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.2",
        questions: [
          {
            id: "hscon-2_2-1",
            question: "What injury can incorrect manual handling cause?",
            options: [
              "Back injury",
              "Hay fever",
              "Ear infection",
              "Tooth decay",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_2-2",
            question: "Which health problem may result from poor lifting technique?",
            options: [
              "Improved posture",
              "Better stamina",
              "Improved flexibility",
              "Musculoskeletal disorders",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_2-3",
            question: "Incorrect manual handling may cause injury to which body area?",
            options: [
              "Back, shoulders or limbs",
              "Teeth only",
              "Fingernails only",
              "Hair only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_2-4",
            question: "Which outcome is linked to repeated poor manual handling?",
            options: [
              "Lower exposure to risk",
              "Reduced need for rest breaks",
              "Better balance automatically",
              "Long-term strain or sprain injuries",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "2.3",
        questions: [
          {
            id: "hscon-2_3-1",
            question: "What is an employee’s responsibility when manually handling loads?",
            options: [
              "Lift however they prefer",
              "Follow training and safe systems of work",
              "Remove warning signs",
              "Ignore unsafe conditions",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-2_3-2",
            question: "When moving and storing materials, employees should:",
            options: [
              "Work without instruction",
              "Block access routes if quicker",
              "Stack anything anywhere",
              "Store items safely and report hazards/problems",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_3-3",
            question: "What is an employee’s responsibility regarding mechanical lifting aids?",
            options: [
              "Ignore exclusion zones",
              "Use them without checks",
              "Use them correctly in line with guidance and training",
              "Use them even if damaged",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-2_3-4",
            question: "If a manual handling task appears unsafe, the employee should:",
            options: [
              "Continue to save time",
              "Ask a friend only",
              "Follow procedure and report the issue",
              "Leave it unreported",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "2.4",
        questions: [
          {
            id: "hscon-2_4-1",
            question: "Which is part of safe lifting procedure?",
            options: [
              "Lift first and check route later",
              "Twist while lifting",
              "Keep load away from body",
              "Assess the load and route before lifting",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_4-2",
            question: "What is a safer lifting technique?",
            options: [
              "Bend the back and jerk upward",
              "Twist sharply while rising",
              "Lift with arms outstretched",
              "Use legs and keep back in a safe position",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_4-3",
            question: "Why should the load be kept close to the body where possible?",
            options: [
              "To make it look professional",
              "To increase speed only",
              "To avoid using hands properly",
              "To reduce strain and improve control",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_4-4",
            question: "What should be avoided during lifting?",
            options: [
              "Planning the route",
              "Using aids",
              "Asking for help",
              "Sudden movements and twisting",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "2.5",
        questions: [
          {
            id: "hscon-2_5-1",
            question: "Why is site safety equipment important during material handling?",
            options: [
              "It removes need for training",
              "It increases load weight",
              "It helps reduce injury risk",
              "It replaces supervision",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-2_5-2",
            question: "Which statement best explains the value of safety equipment on site?",
            options: [
              "It is mainly for appearance",
              "It is used only after accidents",
              "It is only for visitors",
              "It supports safer handling and movement of materials",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_5-3",
            question: "Using appropriate site safety equipment can help prevent:",
            options: [
              "Weather changes",
              "Accidents and manual handling injuries",
              "Shift changes",
              "Pay disputes",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-2_5-4",
            question: "What is a key reason to use equipment provided for handling tasks?",
            options: [
              "It forms part of safe working practice",
              "It avoids the need for communication",
              "It replaces all risk assessments",
              "It allows unsafe lifting methods",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.6",
        questions: [
          {
            id: "hscon-2_6-1",
            question: "Which is a manual handling aid?",
            options: [
              "Fire extinguisher",
              "Clipboard",
              "Sack truck/trolley",
              "Laptop",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-2_6-2",
            question: "Which item can assist with lifting or moving loads?",
            options: [
              "Warning sign",
              "Hoist or mechanical lifting aid",
              "High-vis vest only",
              "Hand sanitiser",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-2_6-3",
            question: "Which of the following may help reduce manual lifting effort?",
            options: [
              "First aid box",
              "Ear defenders",
              "Permit form",
              "Pallet truck",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_6-4",
            question: "Which is an example of equipment used to support manual handling tasks?",
            options: [
              "Slings/harnesses used with lifting operations",
              "Site map",
              "Welfare unit",
              "Accident book",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "2.7",
        questions: [
          {
            id: "hscon-2_7-1",
            question: "What should workers do when carrying out manual handling tasks?",
            options: [
              "Follow site procedures and safe working practices",
              "Invent their own method each time",
              "Ignore training if in a hurry",
              "Work alone without telling anyone",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_7-2",
            question: "If a load is too heavy or awkward, the worker should:",
            options: [
              "Drag it without control",
              "Leave it in a walkway",
              "Lift it quickly anyway",
              "Stop and report the issue / request assistance or aid",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_7-3",
            question: "Applying safe manual handling practice includes:",
            options: [
              "Lifting beyond capability",
              "Twisting to save time",
              "Hiding damaged equipment",
              "Using provided aids and reporting defects/problems",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-2_7-4",
            question: "Why is reporting manual handling problems important?",
            options: [
              "It helps prevent injury and unsafe conditions continuing",
              "It delays work unnecessarily",
              "It removes legal duties",
              "It replaces supervision",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.1",
        questions: [
          {
            id: "hscon-3_1-1",
            question: "What does ‘working at height’ mean?",
            options: [
              "Any lifting task",
              "Any work where a fall could cause injury",
              "Any work outdoors",
              "Any work above ground floor only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_1-2",
            question: "A person is working where they could fall and be injured. This is:",
            options: [
              "Working at height",
              "Lone working only",
              "Manual handling only",
              "Dynamic risk assessment only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_1-3",
            question: "Which statement best defines working at height?",
            options: [
              "Work done on roofs only",
              "Any work where a person could fall a distance causing injury",
              "Work done in bad weather only",
              "Work done on ladders only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_1-4",
            question: "Which task could count as working at height?",
            options: [
              "Completing paperwork in a cabin",
              "Driving on a public road",
              "Working near an unprotected edge where a fall is possible",
              "Eating in the welfare area",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "3.2",
        questions: [
          {
            id: "hscon-3_2-1",
            question: "What is an employee’s responsibility when working at height?",
            options: [
              "Remove edge protection if it slows work",
              "Ignore weather conditions",
              "Follow training, instructions and safe systems",
              "Work at height without checks",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-3_2-2",
            question: "Before working at height, employees should:",
            options: [
              "Stand on materials to gain extra height",
              "Use any available equipment regardless of condition",
              "Work without supervision in all cases",
              "Use suitable equipment correctly and report defects",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-3_2-3",
            question: "If a ladder or platform appears unsafe, the employee should:",
            options: [
              "Hide the defect",
              "Stop using it and report the problem",
              "Use it carefully anyway",
              "Ask a co-worker to test it first",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_2-4",
            question: "Working at height responsibilities include:",
            options: [
              "Cooperating with safety measures and controls",
              "Overreaching to finish faster",
              "Ignoring exclusion zones",
              "Throwing debris to save time",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "3.3",
        questions: [
          {
            id: "hscon-3_3-1",
            question: "What is a risk associated with unstable ladders?",
            options: [
              "Reduced need for PPE",
              "Falls due to uneven ground or overreaching",
              "Better access to work area",
              "Lower weather exposure",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_3-2",
            question: "What is the main risk from overhead cables when working at height?",
            options: [
              "Noise only",
              "Heat rash",
              "Slips on wet ground only",
              "Electrocution from contact or arcing",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-3_3-3",
            question: "Which is a risk linked to scaffolds?",
            options: [
              "Reduced loading concerns",
              "Incomplete boarding or unauthorised changes",
              "Better housekeeping automatically",
              "Improved edge protection",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_3-4",
            question: "Which hazard can be associated with other people in the working area?",
            options: [
              "Correct training",
              "Horseplay or unsafe behaviour",
              "Safe segregation",
              "Proper supervision",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "3.4",
        questions: [
          {
            id: "hscon-3_4-1",
            question: "How can the risk of falling tools/debris be controlled?",
            options: [
              "Throw materials carefully",
              "Work faster",
              "Remove barriers",
              "Use exclusion zones and secure materials/tools",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-3_4-2",
            question: "How can ladder risks be reduced?",
            options: [
              "Stand on top rung",
              "Overreach to avoid moving ladder",
              "Ensure stable footing, correct angle and proper use",
              "Use ladders in high winds without review",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-3_4-3",
            question: "How can overhead cable risks be controlled?",
            options: [
              "Keep safe distances and follow safe systems",
              "Ignore arcing risk",
              "Use metal poles near cables",
              "Touch cables to test if live",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_4-4",
            question: "What is a key control for working at height generally?",
            options: [
              "Personal judgement only",
              "Less training",
              "Fewer signs",
              "Suitable equipment, planning and supervision",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "3.5",
        questions: [
          {
            id: "hscon-3_5-1",
            question: "Which regulations control the use of suitable equipment for working at height?",
            options: [
              "COSHH Regulations",
              "RIDDOR only",
              "Work at Height Regulations",
              "Food Safety Regulations",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-3_5-2",
            question: "The main regulation specifically linked to work at height equipment is:",
            options: [
              "PPE at Work Regulations only",
              "Manual Handling Operations Regulations only",
              "Electricity at Work Regulations only",
              "Work at Height Regulations",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-3_5-3",
            question: "Which regulation is most relevant when selecting safe ladders/platforms for height work?",
            options: [
              "Environmental Protection Act only",
              "Data Protection legislation",
              "Work at Height Regulations",
              "Equality Act",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-3_5-4",
            question: "What is the correct regulation for suitable equipment used during height work?",
            options: [
              "Control of Noise Regulations",
              "PUWER only (as the only answer)",
              "Work at Height Regulations",
              "COSHH only",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "4.1",
        questions: [
          {
            id: "hscon-4_1-1",
            question: "Which of the following is a main group of substance hazardous to health?",
            options: [
              "Brickwork tools",
              "Site fencing",
              "Clean drinking water",
              "Dust (such as silica/cement)",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-4_1-2",
            question: "Which group is included under substances hazardous to health?",
            options: [
              "Plant movements",
              "Micro-organisms such as bacteria and viruses",
              "Manual handling loads",
              "Weather conditions only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-4_1-3",
            question: "Which is listed as a hazardous substance group in construction?",
            options: [
              "Welfare supplies",
              "Office stationery",
              "Timber offcuts only",
              "Chemicals such as paints, glues and thinners",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-4_1-4",
            question: "Which of the following is recognised as hazardous to health in construction guidance?",
            options: [
              "Clean sandbags only",
              "Plastic cones",
              "Cardboard packaging only",
              "Asbestos",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "4.2",
        questions: [
          {
            id: "hscon-4_2-1",
            question: "Which is a common health risk in construction?",
            options: [
              "Lower noise levels",
              "Better hydration",
              "Exposure to dust affecting breathing",
              "Reduced strain risk",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_2-2",
            question: "Which common risk to health can occur on site?",
            options: [
              "Noise and vibration exposure",
              "Improved posture from all tasks",
              "No risk from chemicals",
              "No risk from fumes",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_2-3",
            question: "Which is a likely health risk in construction work?",
            options: [
              "Guaranteed clean air",
              "No fatigue risk",
              "Skin irritation from substances/materials",
              "Reduced chance of illness",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_2-4",
            question: "What can prolonged exposure to harmful dusts and fumes cause?",
            options: [
              "Better lung function",
              "Ill health, including respiratory problems",
              "No effect if outdoors",
              "Improved fitness",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "4.3",
        questions: [
          {
            id: "hscon-4_3-1",
            question: "How can drugs or alcohol increase risk at work?",
            options: [
              "By reducing judgement and coordination",
              "By reducing all hazards",
              "By improving reaction times",
              "By increasing competence",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_3-2",
            question: "What is a safety risk linked to drug/alcohol use on site?",
            options: [
              "Improved communication",
              "Unsafe operation of tools or machinery",
              "Better concentration",
              "Better balance",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-4_3-3",
            question: "Drugs and alcohol can lead to:",
            options: [
              "Fewer incidents automatically",
              "Increased accidents due to poor decision-making",
              "Improved eyesight",
              "Better compliance with rules",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-4_3-4",
            question: "Why is working under the influence dangerous in construction?",
            options: [
              "It improves hazard recognition",
              "It removes manual handling risk",
              "It reduces the need for PPE",
              "It can affect behaviour, awareness and response to hazards",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "4.4",
        questions: [
          {
            id: "hscon-4_4-1",
            question: "Why is correct storage of combustibles important?",
            options: [
              "To reduce paperwork",
              "To improve appearance only",
              "To reduce fire and explosion risk",
              "To increase stock turnover only",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_4-2",
            question: "Why should chemicals be stored correctly on site?",
            options: [
              "To prevent spills, contamination and dangerous reactions",
              "To avoid training requirements",
              "To reduce signage",
              "To make transport easier only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_4-3",
            question: "Improper storage of flammable materials may lead to:",
            options: [
              "Better segregation",
              "Improved ventilation",
              "Lower risk",
              "Fire/explosion",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-4_4-4",
            question: "Correct storage helps protect:",
            options: [
              "Workers, site and environment",
              "Vehicle fuel economy only",
              "Payroll records only",
              "Shift rota only",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "4.5",
        questions: [
          {
            id: "hscon-4_5-1",
            question: "Why is personal hygiene important on a construction site?",
            options: [
              "It helps prevent contamination and spread of infection",
              "It improves tool performance",
              "It removes dust hazards",
              "It replaces PPE",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_5-2",
            question: "Good personal hygiene can help reduce:",
            options: [
              "Need for supervision",
              "Vehicle movements",
              "Weather-related hazards",
              "Risk from hazardous substances being transferred to mouth/skin",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-4_5-3",
            question: "Which is a reason for washing hands before eating on site?",
            options: [
              "To reduce noise exposure",
              "To improve manual handling strength",
              "To reduce ingestion of harmful substances",
              "To improve sign visibility",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_5-4",
            question: "Personal hygiene is especially important after handling:",
            options: [
              "Site maps",
              "Welfare notices",
              "Hazardous materials and wastes",
              "Clean paperwork",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "4.6",
        questions: [
          {
            id: "hscon-4_6-1",
            question: "What is a major health risk of asbestos exposure?",
            options: [
              "Respiratory disease",
              "Sprained ankle",
              "Eye strain",
              "Bruising",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_6-2",
            question: "Asbestos fibres are dangerous mainly when they are:",
            options: [
              "Stored correctly",
              "Inhaled",
              "Labelled",
              "Seen from a distance",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-4_6-3",
            question: "Exposure to asbestos can cause:",
            options: [
              "Minor temporary headache only",
              "Better immunity",
              "Serious long-term lung disease",
              "Immediate improved breathing",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_6-4",
            question: "Why must asbestos disturbance be controlled?",
            options: [
              "It reduces waste needs",
              "It hardens concrete",
              "It can release hazardous fibres harmful to health",
              "It improves visibility",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "4.7",
        questions: [
          {
            id: "hscon-4_7-1",
            question: "Which is a type of asbestos listed in guidance?",
            options: [
              "Limestone",
              "Chrysotile (white asbestos)",
              "Fibreglass",
              "Carbon fibre",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-4_7-2",
            question: "Which asbestos type is also known as amosite?",
            options: [
              "Grey asbestos",
              "Green asbestos",
              "Brown asbestos",
              "White asbestos",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_7-3",
            question: "Which asbestos type is crocidolite?",
            options: [
              "Brown asbestos",
              "White asbestos",
              "Blue asbestos",
              "Yellow asbestos",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_7-4",
            question: "Which option contains only listed asbestos types from the guidance?",
            options: [
              "Silica, cement, lead",
              "Resin, coating, thinner",
              "Amosite, crocidolite, chrysotile",
              "Bitumen, tar, lime",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "4.8",
        questions: [
          {
            id: "hscon-4_8-1",
            question: "Which PPE may be used when dealing with hazardous materials?",
            options: [
              "Sunglasses only",
              "Respiratory protective equipment and coveralls",
              "Flip-flops and shorts",
              "Office gloves only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-4_8-2",
            question: "What type of PPE may help protect against chemical exposure?",
            options: [
              "Cotton hat only",
              "Chemical-resistant gloves/suits",
              "Tool belt only",
              "High-vis only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-4_8-3",
            question: "Which PPE combination is most suitable for some hazardous material tasks?",
            options: [
              "Safety boots only",
              "Earplugs only",
              "Respirator, gloves, suitable coveralls",
              "Hard hat only",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_8-4",
            question: "Why is correct PPE selection important for hazardous materials?",
            options: [
              "PPE replaces safe systems of work",
              "PPE is only for appearance",
              "Different substances create different exposure risks",
              "One type of PPE protects against all hazards equally",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "5.1",
        questions: [
          {
            id: "hscon-5_1-1",
            question: "How can moving plant cause injury?",
            options: [
              "By reducing noise",
              "By improving visibility",
              "By increasing welfare access",
              "By striking or crushing a person",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-5_1-2",
            question: "Which is a way machinery can injure someone?",
            options: [
              "Lower fatigue",
              "Better grip on tools",
              "Entanglement with moving parts",
              "Improved balance",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-5_1-3",
            question: "What injury risk is linked to moving equipment?",
            options: [
              "Trapping/crushing injuries",
              "Better posture",
              "Better hearing",
              "Reduced manual handling strain",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_1-4",
            question: "Plant movement can cause injury by:",
            options: [
              "Reducing obstruction risks",
              "Reversing into pedestrians or workers",
              "Preventing slips automatically",
              "Improving site segregation",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "5.2",
        questions: [
          {
            id: "hscon-5_2-1",
            question: "Which is a common hazard when using plant and equipment?",
            options: [
              "Hand hygiene",
              "Clean welfare area",
              "Accurate signage",
              "Noise exposure",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-5_2-2",
            question: "Which risk may be linked to machinery use?",
            options: [
              "Reduced vibration",
              "Better housekeeping",
              "Better communication",
              "Cutting/shearing/entanglement",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-5_2-3",
            question: "What is a hazard associated with some plant equipment?",
            options: [
              "Better access control",
              "Improved storage",
              "Lower fuel use",
              "Electrocution risk",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-5_2-4",
            question: "Which statement is correct about plant and equipment risks?",
            options: [
              "Risks can include mechanical, noise and contact hazards",
              "Risks are only from weather",
              "Trained workers face no plant risk",
              "PPE removes all plant hazards",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "5.3",
        questions: [
          {
            id: "hscon-5_3-1",
            question: "Why are safeguards used near plant and machinery?",
            options: [
              "To reduce access to dangerous moving parts/areas",
              "To improve decoration",
              "To replace training",
              "To increase speed only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_3-2",
            question: "What is the importance of guards/barriers around equipment?",
            options: [
              "They remove noise hazards completely",
              "They help prevent injury and accidental contact",
              "They are only for visitors",
              "They reduce the need for supervision",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-5_3-3",
            question: "Safeguards near plant are important because they:",
            options: [
              "Increase manual handling demands",
              "Replace method statements",
              "Allow closer access while operating",
              "Form part of risk control measures",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-5_3-4",
            question: "Removing or bypassing safeguards can:",
            options: [
              "Eliminate hazards",
              "Reduce need for reporting",
              "Increase the likelihood of serious injury",
              "Improve safety",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "5.4",
        questions: [
          {
            id: "hscon-5_4-1",
            question: "Why should you keep a safe distance from plant until the operator knows you are there?",
            options: [
              "To avoid injury from unexpected movement",
              "To avoid paperwork",
              "To improve fuel efficiency",
              "To reduce noise complaints only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_4-2",
            question: "What is meant by clear contact with the operator?",
            options: [
              "Standing near the machine silently",
              "The operator has seen/acknowledged you and it is safe to approach",
              "Touching the machine body",
              "Calling out from any distance and walking in",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-5_4-3",
            question: "Approaching plant without operator acknowledgement increases risk of:",
            options: [
              "Being struck or crushed",
              "Reduced visibility",
              "Faster work completion",
              "Better communication",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_4-4",
            question: "What is the safest approach around moving plant?",
            options: [
              "Enter blind spots to get attention",
              "Stay clear until clear communication/acknowledgement is made",
              "Assume the operator can see you",
              "Walk behind reversing vehicles quickly",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "5.5",
        questions: [
          {
            id: "hscon-5_5-1",
            question: "How do method statements improve safety around moving plant?",
            options: [
              "They remove all hazards",
              "They outline safe procedures and controls for the task",
              "They are only for office use",
              "They replace supervision",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-5_5-2",
            question: "A method statement may help by defining:",
            options: [
              "Staff holiday entitlement",
              "Safe sequence of work and control measures",
              "Vehicle tax details",
              "Payroll deductions",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-5_5-3",
            question: "Why are method statements important when plant is operating nearby?",
            options: [
              "They help workers understand safe zones, roles and precautions",
              "They allow workers to improvise",
              "They remove need for competence",
              "They reduce need for communication",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_5-4",
            question: "Which statement best describes method statement value around machinery?",
            options: [
              "It is not linked to risk control",
              "It is used only after an accident",
              "It only lists tools",
              "It supports consistent safe working practice",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "5.6",
        questions: [
          {
            id: "hscon-5_6-1",
            question: "Which is a way to control risks around plant and machinery?",
            options: [
              "Remove warning signs",
              "Allow horseplay in work areas",
              "Segregate pedestrians and vehicles",
              "Ignore operator blind spots",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-5_6-2",
            question: "What is an effective risk control measure for machinery hazards?",
            options: [
              "Use guards, barriers and safe systems of work",
              "Rely on personal judgement only",
              "Work faster near moving parts",
              "Reduce training",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_6-3",
            question: "How can risks be reduced when working near plant?",
            options: [
              "Unauthorised use by any worker",
              "Standing in reversing areas",
              "Trained operators, clear communication and exclusion zones",
              "Turning off alarms",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-5_6-4",
            question: "Which action helps eliminate/control plant risks?",
            options: [
              "Inspect and maintain equipment and report defects",
              "Ignore noise and entanglement hazards",
              "Remove safeguards to improve access",
              "Use damaged equipment until it fails",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "5.7",
        questions: [
          {
            id: "hscon-5_7-1",
            question: "Which type of sign is used to warn of hazards near machinery?",
            options: [
              "Mandatory sign",
              "Warning sign",
              "Information sign only",
              "Fire exit sign",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-5_7-2",
            question: "A warning sign is typically used to indicate:",
            options: [
              "A prohibited action only",
              "First aid location only",
              "A required action only",
              "A hazard or danger ahead",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-5_7-3",
            question: "Why is it important to recognise hazard warning signs around plant?",
            options: [
              "They alert workers to danger and help prevent accidents",
              "They replace all supervision",
              "They are for visitors only",
              "They remove all risks",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_7-4",
            question: "When operating near machinery, hazard symbols should be:",
            options: [
              "Covered if unclear",
              "Followed only after an incident",
              "Obeyed and understood before entering the area",
              "Ignored if experienced",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "M1",
        questions: [
          {
            id: "hscon-m1-1",
            question: "Under current manual handling rules, what is an employee expected to do when moving or storing materials?",
            options: [
              "Buy their own PPE",
              "Tell co-workers about every hazard before starting",
              "Use safe manual handling methods",
              "Ask permission before lifting anything",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m1-2",
            question: "Why should you stay clear of plant or machinery until the operator has acknowledged you?",
            options: [
              "To stop unauthorised use",
              "To avoid slowing the task down",
              "To stop tools being damaged",
              "To reduce injury risk from unexpected movement",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m1-3",
            question: "Why is personal hygiene important on a construction site?",
            options: [
              "It helps prevent the spread of infection",
              "It supports dress code rules",
              "It improves appearance standards",
              "It improves team morale",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m1-4",
            question: "What is one likely result of poor accident prevention and weak health controls at work?",
            options: [
              "Greater business growth",
              "Harm to workers’ wellbeing",
              "Better work-life balance",
              "More promotion opportunities",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "M2",
        questions: [
          {
            id: "hscon-m2-1",
            question: "Who would usually be responsible for making an accident report?",
            options: [
              "HR department",
              "Safety committee only",
              "The injured person only",
              "Immediate supervisor/manager",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m2-2",
            question: "When working at height, what is an employee’s responsibility under legislation/guidance?",
            options: [
              "Wear whatever feels most comfortable",
              "Follow safe systems and instructions provided",
              "Leave the area without informing anyone",
              "Ask colleagues for permission before each task",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m2-3",
            question: "Which regulations specifically deal with suitable equipment for working at height?",
            options: [
              "Health and Safety at Work etc. Act",
              "COSHH Regulations",
              "Work at Height Regulations",
              "PPE at Work Regulations",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m2-4",
            question: "Which is a common hazard linked to heavy machinery on site?",
            options: [
              "Food contamination",
              "Slips from rainwater only",
              "Poor lighting only",
              "Loud noise exposure",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "M3",
        questions: [
          {
            id: "hscon-m3-1",
            question: "What is the main purpose of a risk assessment and method statement (RAMS)?",
            options: [
              "Identify hazards and assess risk",
              "Promote company accreditations",
              "Allocate annual leave",
              "Set project budgets",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m3-2",
            question: "Why are method statements included when planning work involving plant/machinery/equipment?",
            options: [
              "To plan staff appraisals",
              "To replace training",
              "To ensure safe procedures are followed",
              "To choose insurance cover",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m3-3",
            question: "What is the purpose of a dynamic risk assessment?",
            options: [
              "To replace all planned risk assessments",
              "To remove every risk completely",
              "To assign blame after an incident",
              "To manage risk as conditions change during the task",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m3-4",
            question: "What is the main danger from overhead cables?",
            options: [
              "Heat exposure",
              "Electrical shock/electrocution",
              "Noise nuisance",
              "Poor visibility",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "M4",
        questions: [
          {
            id: "hscon-m4-1",
            question: "Which health issue is commonly linked to exposure to hazardous substances in construction?",
            options: [
              "Skin irritation/allergic reactions",
              "Vision strain from screens",
              "Poor handwriting",
              "Stress from meetings",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m4-2",
            question: "Why should guards/safeguards be positioned near plant and equipment in use?",
            options: [
              "To improve appearance",
              "To restrict tool access only",
              "To add storage space",
              "To reduce accident and injury risk",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m4-3",
            question: "Which sign type is typically used to alert people to machinery dangers?",
            options: [
              "General information sign",
              "Warning sign",
              "Prohibition sign",
              "Detailed notice sign",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m4-4",
            question: "Why is site safety equipment important when handling materials/equipment?",
            options: [
              "It improves productivity",
              "It helps reduce injury and accident risk",
              "It increases load capacity",
              "It meets project branding",
            ],
            correctAnswer: 1,
          },
        ],
      },
      {
        ac: "M5",
        questions: [
          {
            id: "hscon-m5-1",
            question: "How can hazards from working at height be controlled most effectively?",
            options: [
              "Use inexperienced workers for simple height tasks",
              "Put in place fall prevention/protection measures",
              "Rely on personal judgement",
              "Reduce PPE use",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m5-2",
            question: "Who is generally responsible for carrying out risk assessments and producing method statements?",
            options: [
              "Local authority",
              "Employer",
              "Any subcontractor",
              "Site visitors",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m5-3",
            question: "What is a common requirement in accident reporting procedures?",
            options: [
              "Report the incident within the required timeframe",
              "Submit partial details only",
              "Report only serious injuries",
              "Let the injured person investigate themselves",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m5-4",
            question: "What does “working at height” mean?",
            options: [
              "Working above ground floor only",
              "Any work done while standing",
              "Any physical task during work hours",
              "Working where a fall could cause injury",
            ],
            correctAnswer: 3,
          },
        ],
      },
      {
        ac: "M6",
        questions: [
          {
            id: "hscon-m6-1",
            question: "Why is correct storage of combustibles and chemicals important on site?",
            options: [
              "Tidier work area",
              "Reduced theft",
              "Better stock control",
              "Reduced fire/explosion risk",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m6-2",
            question: "A key risk from using plant/equipment is:",
            options: [
              "Office fatigue",
              "Food poisoning",
              "Sunburn",
              "Entanglement",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m6-3",
            question: "Which option is a main group of hazardous substances found in construction?",
            options: [
              "Food pathogens",
              "Air pollutants",
              "Office detergents",
              "Domestic waste only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m6-4",
            question: "According to safe lifting guidance, which technique is correct?",
            options: [
              "Use the legs and keep the back in a safe position",
              "Lift quickly to reduce strain",
              "Lift with arms stretched out",
              "Bend the back and keep knees straight",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "M7",
        questions: [
          {
            id: "hscon-m7-1",
            question: "In health and safety terms, what is a hazard?",
            options: [
              "A minor inconvenience",
              "An unlikely event only",
              "A situation with no harm potential",
              "Anything with the potential to cause harm",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m7-2",
            question: "What injury could result from moving machine parts?",
            options: [
              "Dehydration",
              "Eye strain",
              "Amputation or fracture",
              "Stress-related illness",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m7-3",
            question: "What is a common workplace risk linked to drugs or alcohol use?",
            options: [
              "Poor judgement leading to accidents",
              "Better coordination",
              "Chemical burns",
              "Reduced fire risk",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m7-4",
            question: "What is the best way to control risks around plant and machinery?",
            options: [
              "Engineering controls and safe working practices",
              "Discipline only",
              "Work faster",
              "Training only without controls",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "M8",
        questions: [
          {
            id: "hscon-m8-1",
            question: "What is the main risk if a ladder is unstable?",
            options: [
              "Poor visibility",
              "Falling if it tips/collapses",
              "Weather exposure",
              "Damage to property",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m8-2",
            question: "Which of the following is a manual handling aid?",
            options: [
              "Computer monitor",
              "Slings and harnesses",
              "First aid kit",
              "Hand sanitiser",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m8-3",
            question: "Which is a common health risk in construction?",
            options: [
              "Air pollution/respiratory irritants",
              "Food handling contamination",
              "Electrical shock (primarily a safety risk)",
              "Stationery cuts",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m8-4",
            question: "Which PPE is commonly used for hazardous materials?",
            options: [
              "Hi-vis and fall arrest harnesses",
              "Gloves, aprons and earplugs",
              "Respirators, coveralls and chemical-resistant suits",
              "Hard hats and boots only",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "M9",
        questions: [
          {
            id: "hscon-m9-1",
            question: "What is a common cause of workplace injury?",
            options: [
              "Team-building activities",
              "Taking breaks",
              "Incorrect use of tools/equipment",
              "Regular ergonomics checks",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m9-2",
            question: "Why should accidents and near misses be reported?",
            options: [
              "To avoid paperwork later",
              "To allocate blame",
              "To identify hazards and support corrective action",
              "To discourage minor reporting",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m9-3",
            question: "How can employees follow safe practice during manual handling?",
            options: [
              "Only ask for training instead of following procedure",
              "Follow procedures and use the equipment provided",
              "Keep manual handling concerns to themselves",
              "Ignore guidance to save time",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m9-4",
            question: "Which is an example of a workplace hazard?",
            options: [
              "A tea break",
              "Well-lit stairs",
              "Faulty electrical socket/outlet",
              "Suitable office seating",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "M10",
        questions: [
          {
            id: "hscon-m10-1",
            question: "What can incorrect manual handling lead to?",
            options: [
              "Improved fitness",
              "Improved lung function",
              "Better agility",
              "Musculoskeletal injuries, including back injury",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m10-2",
            question: "What risk is commonly associated with obstructions in the workplace?",
            options: [
              "Poor signage only",
              "Slips, trips and falls",
              "Chemical exposure",
              "Inadequate emergency training",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m10-3",
            question: "What health risk is associated with asbestos exposure?",
            options: [
              "Allergic reaction only",
              "Respiratory disease",
              "Vision problems",
              "Strains",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m10-4",
            question: "Which of the following is a type of asbestos?",
            options: [
              "Clay",
              "Creosote",
              "Chrysotile",
              "Carbon",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "M11",
        questions: [
          {
            id: "hscon-m11-1",
            question: "Which is a typical risk linked to poor housekeeping in a working area?",
            options: [
              "Better access control",
              "Improved segregation",
              "Lower injury risk",
              "Slips, trips and falls",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m11-2",
            question: "What risk may occur if stacked materials are stored badly?",
            options: [
              "Collapse of stacked materials",
              "Reduced fire risk",
              "Easier manual handling",
              "Better drainage",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m11-3",
            question: "Which is a risk associated with fragile roofs?",
            options: [
              "Better grip underfoot",
              "Reduced need for edge protection",
              "Falling through the roof",
              "Lower weather exposure",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m11-4",
            question: "Why is competence important in construction health and safety?",
            options: [
              "It helps ensure tasks are done safely and correctly",
              "It removes need for risk assessments",
              "It is only about speed",
              "It replaces site supervision",
            ],
            correctAnswer: 0,
          },
        ],
      },
      {
        ac: "M12",
        questions: [
          {
            id: "hscon-m12-1",
            question: "Which is a typical risk from uncovered services in trenches?",
            options: [
              "Flooding in trenches",
              "Reduced support needs",
              "Better access",
              "Lower contamination risk",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m12-2",
            question: "What can happen if workers fail to follow safe systems of work?",
            options: [
              "Automatic legal compliance",
              "Increased risk of accidents and ill health",
              "Less need for reporting",
              "Elimination of hazards",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m12-3",
            question: "Which risk can result from driving at speed on site?",
            options: [
              "Improved fuel efficiency",
              "Collision",
              "Better visibility",
              "Lower braking distance",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m12-4",
            question: "What is a possible risk from contaminated waste such as asbestos?",
            options: [
              "Reduced disposal controls",
              "Lower health risk than normal waste",
              "Harmful exposure and environmental contamination",
              "Improved air quality",
            ],
            correctAnswer: 2,
          },
        ],
      },
      {
        ac: "M13",
        questions: [
          {
            id: "hscon-m13-1",
            question: "Which of the following is a risk associated with incomplete scaffolding?",
            options: [
              "Reduced inspection needs",
              "Lower loading risk",
              "Falls due to missing boards/edge protection",
              "Better access to workface",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m13-2",
            question: "What is a likely consequence of overreaching on a ladder?",
            options: [
              "Reduced need to reposition ladder",
              "Better reach with less risk",
              "Loss of balance and fall",
              "Improved stability",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m13-3",
            question: "Which risk may arise from unauthorised changes to scaffolds?",
            options: [
              "Better load distribution",
              "Improved performance",
              "Reduced inspection frequency",
              "Structural instability and fall risk",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m13-4",
            question: "Why should near misses be treated seriously even when no one is hurt?",
            options: [
              "They show that controls may be failing and harm could happen next time",
              "They are only relevant to managers",
              "They save time on paperwork",
              "They prove the system is safe",
            ],
            correctAnswer: 0,
          },
        ],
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
              "Discharging casualties from hospital",
              "Assessing an incident and prioritising treatment",
              "Diagnosing medical conditions",
              "Prescribing medication",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.1-2",
            question: "Which task is part of a first aider’s role after first aid has been given?",
            options: [
              "Sharing incident details with colleagues for discussion",
              "Destroying all notes to protect privacy",
              "Waiting for a manager to complete all records",
              "Recording incidents and actions taken",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-1.1-3",
            question: "A first aider’s responsibilities may include which of the following?",
            options: [
              "Preventing cross-infection and using available equipment safely",
              "Issuing fit notes",
              "Giving prescription-only medicines",
              "Carrying out X-rays",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.1-4",
            question: "Which is an appropriate responsibility of a first aider following a serious incident?",
            options: [
              "Ignoring their own reaction and returning to work immediately",
              "Making public statements about the casualty",
              "Deciding on disciplinary action",
              "Dealing with post-incident stress appropriately",
            ],
            correctAnswer: 3,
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
              "Wash hands only if blood is visible",
              "Avoid dressings to reduce waste",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
              "Crepe bandage",
              "Barrier device",
              "Ice pack",
              "Cotton wool pad",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.2-3",
            question: "How should contaminated first aid waste be managed?",
            options: [
              "Dispose of it safely and appropriately",
              "Rinse and reuse it",
              "Leave it beside the casualty",
              "Put it in a normal bin pocket and dispose later",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.2-4",
            question: "To minimise infection risk to self and others, a first aider should:",
            options: [
              "Cover their own cuts and use appropriate dressings",
              "Leave their own cuts uncovered",
              "Avoid cleaning hands after glove removal",
              "Share PPE with colleagues during treatment",
            ],
            correctAnswer: 0,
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
              "Wait for written permission only",
              "Ask a bystander to decide",
              "Ask for consent",
              "Begin treatment without speaking",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-1.3-2",
            question: "Why is consent important in first aid?",
            options: [
              "It respects the casualty’s choice and autonomy",
              "It replaces the need for risk assessment",
              "It is only needed in hospitals",
              "It guarantees treatment success",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.3-3",
            question: "If a casualty is unresponsive and urgent first aid is needed, consent is usually:",
            options: [
              "Not relevant because help cannot be given",
              "Refused automatically",
              "Only given by a colleague",
              "Implied consent",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-1.3-4",
            question: "A casualty is conscious and refuses first aid. What should the first aider do?",
            options: [
              "Respect the refusal and seek further help if required",
              "Treat anyway if the injury looks serious",
              "Leave without reporting",
              "Ask witnesses to persuade them physically",
            ],
            correctAnswer: 0,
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
              "To clean the scene before treatment",
              "To diagnose the casualty’s illness",
              "To identify hazards and make the area as safe as possible",
              "To question witnesses in detail first",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-2.1-2",
            question: "Which action is part of conducting a scene survey?",
            options: [
              "Giving medication immediately",
              "Moving all casualties straight away",
              "Checking for further danger",
              "Starting CPR on every casualty",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
              "The casualty’s bank details",
              "The number of casualties and what happened",
              "The casualty’s GP surgery opening times",
              "The cause of the accident for legal reporting only",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-2.1-4",
            question: "During a scene survey, a first aider may need to:",
            options: [
              "Wait for emergency services before doing anything",
              "Treat the loudest casualty first regardless of severity",
              "Ask everyone to leave and lock the area",
              "Delegate tasks and prioritise treatment",
            ],
            correctAnswer: 3,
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
              "Airway, Danger, Response, Breathing, Circulation",
              "Danger, Airway, Response, Breathing, Circulation",
              "Danger, Response, Airway, Breathing, Circulation",
              "Response, Airway, Breathing, Circulation, Danger",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
              "Response",
              "Temperature",
              "Circulation",
              "Breathing",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.2-3",
            question: "In the DRABC sequence, what comes after checking Response?",
            options: [
              "Skin colour",
              "Pulse",
              "Circulation",
              "Airway",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-2.2-4",
            question: "Why is a primary survey used in first aid?",
            options: [
              "To identify life-threatening problems in a structured order",
              "To decide whether to transport the casualty",
              "To complete paperwork before treatment",
              "To diagnose all injuries fully",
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
              "Send a text message only",
              "Shout for help",
              "Wait silently for someone to notice",
              "Leave without telling anyone",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-2.3-2",
            question: "What is an appropriate method for contacting emergency services when help is needed urgently?",
            options: [
              "Only call if a manager gives permission",
              "Call 999/112 via speakerphone or ask a bystander to call",
              "Call only 111 for all emergencies",
              "Wait until treatment is finished before calling",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-2.3-3",
            question: "If alone, a first aider may need to leave the casualty in order to:",
            options: [
              "Call 999/112 when no other option is available",
              "Avoid dealing with the incident",
              "Get a drink and return later",
              "Find someone to complete paperwork",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
              "Citizens Advice",
              "HMRC",
              "DVLA",
              "NHS 111",
            ],
            correctAnswer: 3,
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
              "Not breathing or not breathing normally",
              "Feeling dizzy",
              "Complaining of pain",
              "Breathing normally",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.1-2",
            question: "Which breathing pattern is specifically included as a reason to start CPR?",
            options: [
              "Fast breathing after exercise",
              "Agonal breathing (not breathing normally)",
              "Yawning",
              "Quiet sleep breathing",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.1-3",
            question: "An unresponsive casualty is making occasional gasping sounds. What should the first aider recognise?",
            options: [
              "This may be agonal breathing and CPR may be required",
              "CPR is not needed",
              "Normal breathing has returned",
              "The casualty is choking only",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.1-4",
            question: "Which statement best matches the indicative content for starting CPR?",
            options: [
              "Start CPR for any unconscious casualty",
              "Start CPR only if there is no pulse",
              "Start CPR only after 10 minutes of monitoring",
              "Start CPR when unresponsive and not breathing or not breathing normally",
            ],
            correctAnswer: 3,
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
              "10:1",
              "20:2",
              "30:2",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-3.2-2",
            question: "What is the recommended adult chest compression depth during CPR?",
            options: [
              "5 to 6 cm",
              "4 cm",
              "2 to 3 cm",
              "More than 7 cm",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.2-3",
            question: "What is the recommended chest compression rate for adult CPR?",
            options: [
              "120 to 140 per minute",
              "60 to 80 per minute",
              "100 to 120 per minute",
              "80 to 100 per minute",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.2-4",
            question: "Which statement about rescue breaths is correct?",
            options: [
              "Give 5 breaths before any compressions",
              "Chest rise is not important",
              "Deliver each breath as fast as possible",
              "Blow steadily for about 1 second to make the chest rise",
            ],
            correctAnswer: 3,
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
              "When the casualty is not breathing normally",
              "When the casualty is unresponsive, breathing normally and does not need CPR",
              "When the casualty is choking and conscious",
              "When the casualty is fully alert and walking",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.3-2",
            question: "A casualty has a lowered level of response but is breathing normally and is uninjured. What is the most appropriate action?",
            options: [
              "Start CPR",
              "Sit them upright unsupported",
              "Place in the recovery position",
              "Give food and drink",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.3-3",
            question: "Which casualty may still need to be placed in the recovery position despite injury?",
            options: [
              "A casualty who is walking around",
              "A casualty with a bruise only",
              "A casualty who is fully conscious and talking normally",
              "A casualty whose airway is at risk from fluids",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-3.3-4",
            question: "Why might an injured casualty be placed in the recovery position?",
            options: [
              "To stop all bleeding",
              "To avoid calling emergency services",
              "If the airway is at risk or the first aider must leave briefly to get help",
              "To improve comfort only",
            ],
            correctAnswer: 2,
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
              "To reduce all pain immediately",
              "To maintain a stable, open, draining airway",
              "To avoid monitoring breathing",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.4-2",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
              "Monitoring is only needed if the casualty is elderly",
              "Airway and breathing should be continually monitored",
              "Once positioned, no further checks are needed",
              "Breathing should be checked only every 30 minutes",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
              "Every 5 minutes",
              "Only if they wake up",
              "Onto the opposite side every 30 minutes",
              "Only when emergency services arrive",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.4-4",
            question: "A heavily pregnant casualty requiring the recovery position should be placed on:",
            options: [
              "Their front",
              "Their left side",
              "Their back",
              "Their right side",
            ],
            correctAnswer: 1,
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
              "To reduce bruising",
              "To ensure cardiac arrest can be identified immediately",
              "To avoid calling emergency services",
              "To help the casualty sleep",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.5-2",
            question: "What should the first aider keep checking in a casualty in the recovery position?",
            options: [
              "Shoe size",
              "Appetite",
              "Normal breathing",
              "Blood group",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.5-3",
            question: "If a casualty in the recovery position stops breathing normally, the first aider should:",
            options: [
              "Give a drink",
              "Turn them onto their front",
              "Reassess and begin CPR as appropriate",
              "Continue to monitor and wait",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
              "Detect deterioration quickly",
              "Avoid moving the casualty again",
              "Complete records accurately",
              "Reduce anxiety in bystanders only",
            ],
            correctAnswer: 0,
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
              "Keep the casualty safe by removing nearby dangers",
              "Put something in the casualty’s mouth",
              "Force them into the recovery position immediately",
              "Restrain the casualty firmly",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.6-2",
            question: "What important information should a first aider note during a seizure?",
            options: [
              "The casualty’s address history",
              "The time the seizure started and its duration",
              "The casualty’s eye colour",
              "What the casualty ate last week",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
              "Open the airway and check breathing",
              "Offer food immediately",
              "Leave them alone to recover",
              "Sit the casualty upright straight away",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
              "Preventing all movement by holding the casualty down",
              "Placing fingers in the mouth",
              "Giving a drink during the seizure",
              "Determining when to call 999/112",
            ],
            correctAnswer: 3,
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
              "The casualty cannot speak at all",
              "The casualty can cough, speak and breathe",
              "The casualty is unable to breathe",
              "The casualty is unconscious",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
              "Mild throat discomfort only",
              "Normal breathing and conversation",
              "Inability to cough effectively and inability to speak",
              "Effective coughing and clear speech",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-4.1-3",
            question: "A casualty is in visible distress and struggling to breathe. Which condition should be suspected?",
            options: [
              "Severe choking",
              "Minor burn",
              "Nosebleed",
              "Mild bruising",
            ],
            correctAnswer: 0,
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
              "Give water",
              "Start CPR",
              "Encourage them to cough",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-4.2-2",
            question: "If severe choking is present and coughing is ineffective, the first aider should give:",
            options: [
              "A drink of water",
              "Rescue breaths first",
              "A cold compress",
              "Up to 5 back blows",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-4.2-3",
            question: "If back blows do not clear the obstruction in a conscious adult, what is the next step?",
            options: [
              "Blind finger sweep",
              "Ask them to eat bread",
              "Lie the casualty flat and wait",
              "Up to 5 abdominal thrusts",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-4.2-4",
            question: "If required during choking first aid, the first aider should:",
            options: [
              "Call 999/112 and provide CPR if the casualty becomes unconscious",
              "Avoid calling emergency services until 20 minutes have passed",
              "Give a drink to wash the obstruction down",
              "Continue abdominal thrusts only after unconsciousness",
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
              "Blood appears only after dressing removal",
              "Blood is dry around the wound edges",
              "Blood spurts in time with the heartbeat and may be under pressure",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-5.1-2",
            question: "Why is severe arterial bleeding considered life-threatening?",
            options: [
              "Because it always stops on its own",
              "Because it is always painless",
              "Because it causes bruising only",
              "Because rapid blood loss can occur",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
              "Blood flows profusely from the wound",
              "No visible bleeding occurs",
              "Blood spurts in short bursts with the heartbeat only",
              "Blood trickles lightly from a graze",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
              "It is usually life-threatening",
              "It always requires a tourniquet",
              "It causes blood to spurt under pressure",
              "Blood usually trickles and is not normally life-threatening",
            ],
            correctAnswer: 3,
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
              "Touching the wound directly with bare hands",
              "Reusing soiled dressings",
              "Aseptic technique where possible",
              "Cleaning the wound with unclean cloths",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-5.2-2",
            question: "Which action is appropriate when managing a casualty with external bleeding?",
            options: [
              "Make them stand and walk around",
              "Delay looking at the wound until paperwork is complete",
              "Sit or lay the casualty and examine the wound",
              "Give food and drink immediately",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
              "Leave the wound uncovered to air dry",
              "Apply heat before pressure",
              "Massage around the wound",
              "Apply direct pressure onto (or into) the wound and dress it",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-5.2-4",
            question: "Which may be included in treatment for catastrophic bleeding?",
            options: [
              "Elevation only",
              "Cold compress only",
              "Wound packing or tourniquet application",
              "Adhesive plaster only",
            ],
            correctAnswer: 2,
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
              "Reduced pulse rate",
              "Slow deep breathing",
              "Warm, dry flushed skin",
              "Pale, clammy skin",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-6.1-2",
            question: "Which breathing pattern may suggest hypovolaemic shock?",
            options: [
              "Slow, regular breathing after exercise",
              "Breath-holding on command",
              "Snoring while asleep",
              "Fast, shallow breathing",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
              "Pulse becomes permanently irregular only",
              "Pulse rate always drops",
              "Pulse stops immediately in all cases",
              "Rise in pulse rate",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-6.1-4",
            question: "Which symptom may indicate shock when a casualty is upright?",
            options: [
              "Earache",
              "Itchy skin only",
              "Increased appetite",
              "Dizziness or passing out when sitting or standing",
            ],
            correctAnswer: 3,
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
              "Give food and drink",
              "Apply heat directly to the skin",
              "Encourage the casualty to walk",
              "Treat the cause, such as bleeding",
            ],
            correctAnswer: 3,
          },
          {
            id: "efaw-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
              "Casualty positioning and keeping them warm",
              "Giving alcohol to relax them",
              "Asking them to continue working",
              "Sitting them upright for all cases",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.2-3",
            question: "What emergency action may be required for a casualty in shock?",
            options: [
              "Call only the workplace receptionist",
              "Call 999/112",
              "Call 111 instead of 999/112 in all cases",
              "Wait and review after one hour",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-6.2-4",
            question: "Which combination best matches first aid for hypovolaemic shock?",
            options: [
              "Ignore bleeding and treat pain first",
              "Encourage movement, cool the casualty, delay help",
              "Give water, sit upright, monitor only",
              "Treat cause, position casualty, keep warm, call 999/112",
            ],
            correctAnswer: 3,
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
              "Cold compress for 10 minutes",
              "Warm bath immediately",
              "Firm dressing and elevation only",
              "Break the skin to release pressure",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-7.1-3",
            question: "Which sequence best matches first aid for a small splinter (visible and easy to remove)?",
            options: [
              "Squeeze the skin hard until it comes out",
              "Clean the area, remove with tweezers, dress",
              "Cover, ignore, review next week",
              "Cut the skin open with scissors",
            ],
            correctAnswer: 1,
          },
          {
            id: "efaw-7.1-4",
            question: "Which advice is appropriate for a nosebleed?",
            options: [
              "Blow the nose repeatedly while pinching",
              "Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
              "Lie flat, head back, swallow blood",
              "Put tissue high into the nose and tilt head back",
            ],
            correctAnswer: 1,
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
              "30 seconds",
              "10 minutes",
              "20 minutes",
              "5 minutes",
            ],
            correctAnswer: 2,
          },
          {
            id: "efaw-7.2-2",
            question: "During first aid for a minor burn/scald, what should be removed if possible?",
            options: [
              "Jewellery and loose clothing",
              "Blisters",
              "Stuck clothing only",
              "Dressings already applied",
            ],
            correctAnswer: 0,
          },
          {
            id: "efaw-7.2-3",
            question: "After cooling a minor burn/scald, what is an appropriate next step?",
            options: [
              "Rub the area dry with cotton wool",
              "Burst any blisters",
              "Apply butter",
              "Cover the burn appropriately",
            ],
            correctAnswer: 3,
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
              "Deciding hospital discharge",
              "Prescribing medicines for children",
              "Assessing an incident and prioritising treatment",
              "Diagnosing medical conditions",
            ],
            correctAnswer: 2,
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
              "Giving any medicine without instruction",
              "Issuing prescriptions",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-1.1-4",
            question: "Which is an appropriate responsibility following a distressing paediatric incident?",
            options: [
              "Ignoring emotional impact completely",
              "Dealing with post-incident stress appropriately",
              "Blaming colleagues",
              "Discussing the child’s details publicly",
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
              "Wash hands only at the end of the day",
              "Reuse gloves if they look clean",
              "Avoid dressings to save time",
              "Use PPE and practise good hand hygiene",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
              "Sling",
              "Cotton wool",
              "Ice pack",
              "Barrier device",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-1.2-3",
            question: "How should contaminated first aid waste be handled?",
            options: [
              "Disposed of safely and appropriately",
              "Left beside the casualty",
              "Put in a pocket for later",
              "Rinsed and reused",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-1.2-4",
            question: "To minimise infection risk to self and others, a paediatric first aider should:",
            options: [
              "Share PPE between casualties",
              "Cover their own cuts and use appropriate dressings",
              "Avoid hand cleaning after removing gloves",
              "Leave their own cuts uncovered",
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
              "Under 2 years old",
              "Under 1 year old",
              "Under 6 months old",
              "1 to 5 years old",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-1.3-2",
            question: "For paediatric first aid treatment, a child is classed as:",
            options: [
              "1 to 16 years only",
              "1 to 18 years old",
              "2 to 18 years old",
              "1 to 12 years only",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-1.3-3",
            question: "Which statement correctly differentiates infant and child for first aid purposes?",
            options: [
              "Infant = under 2 years; child = 2 to 16 years",
              "Infant = under 1 year; child = 1 to 12 years",
              "Infant = newborn only; child = over 5 years",
              "Infant = under 1 year; child = 1 to 18 years",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-1.3-4",
            question: "Why is it important to differentiate between an infant and a child in first aid?",
            options: [
              "Because only children can receive first aid",
              "Because infants do not require emergency help",
              "Because recovery position is never used for children",
              "Because treatment approaches and techniques may differ",
            ],
            correctAnswer: 3,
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
              "To diagnose the casualty’s illness",
              "To identify hazards and make the area as safe as possible",
              "To complete paperwork before treatment",
              "To clean the area first",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-2.1-2",
            question: "Which action is part of a scene survey?",
            options: [
              "Giving medication immediately",
              "Moving every casualty straight away",
              "Starting CPR on everyone",
              "Checking for further danger",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
              "The casualty’s school records",
              "The child’s favourite food",
              "The number of casualties and what happened",
              "The family’s home address history",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-2.1-4",
            question: "During a scene survey, a paediatric first aider may need to:",
            options: [
              "Treat the noisiest casualty first only",
              "Wait for emergency services before doing anything",
              "Ignore bystanders completely",
              "Prioritise treatment and delegate tasks",
            ],
            correctAnswer: 3,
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
              "Airway, Breathing, Circulation, Danger, Response",
              "Response, Airway, Breathing, Circulation, Danger",
              "Danger, Airway, Response, Breathing, Circulation",
              "Danger, Response, Airway, Breathing, Circulation",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
              "Response",
              "Breathing",
              "Temperature",
              "Circulation",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.2-3",
            question: "In the DRABC sequence, what follows Response?",
            options: [
              "Colour",
              "Pulse only",
              "Circulation",
              "Airway",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-2.2-4",
            question: "Why is a primary survey used?",
            options: [
              "To diagnose all injuries fully",
              "To replace a head to toe survey",
              "To identify life-threatening problems in a structured order",
              "To complete records",
            ],
            correctAnswer: 2,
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
              "Wait quietly",
              "Send a social message only",
              "Leave without telling anyone",
              "Shout for help",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-2.3-2",
            question: "What is an appropriate method for contacting emergency services urgently?",
            options: [
              "Ask permission before every emergency call",
              "Wait until treatment is finished",
              "Call 999/112 via speakerphone or ask a bystander to call",
              "Call only 111 for all emergencies",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-2.3-3",
            question: "If alone, a paediatric first aider may need to leave the casualty in order to:",
            options: [
              "Find paperwork",
              "Get a drink",
              "Call 999/112 when no other option is available",
              "Avoid the incident",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
              "NHS 111",
              "Citizens Advice",
              "HMRC",
              "DVLA",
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
              "Crying loudly",
              "Sleeping",
              "Not breathing or not breathing normally",
              "Breathing normally",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.1-2",
            question: "Which breathing pattern is specifically included as a reason to start CPR?",
            options: [
              "Hiccups",
              "Agonal breathing (not breathing normally)",
              "Fast breathing after play",
              "Snoring while sleeping",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.1-3",
            question: "An unresponsive child is making occasional gasping sounds. What should the first aider recognise?",
            options: [
              "The child is just tired",
              "This may be agonal breathing and CPR may be required",
              "Normal breathing has returned",
              "CPR is never used in children",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.1-4",
            question: "Which statement best matches the indicative content for paediatric CPR?",
            options: [
              "Start CPR only after 10 minutes of observation",
              "Start CPR when unresponsive and not breathing or not breathing normally",
              "Start CPR for all sleeping infants",
              "Start CPR only if there is no pulse",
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
              "5",
              "10",
              "3",
              "2",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.2-2",
            question: "What compression rate should be used during paediatric CPR?",
            options: [
              "120 to 140 per minute",
              "60 to 80 per minute",
              "100 to 120 per minute",
              "80 to 100 per minute",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.2-3",
            question: "Which statement about paediatric rescue breaths is correct?",
            options: [
              "Take 20 seconds to deliver 2 breaths",
              "Blow as hard as possible",
              "Rescue breaths are not used in paediatric CPR",
              "Blow steadily for about 1 second to make the chest rise",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-3.2-4",
            question: "When an AED is available during paediatric CPR, the first aider should:",
            options: [
              "Follow AED instructions and place pads correctly",
              "Wait for a doctor before turning it on",
              "Ignore it and continue CPR only",
              "Remove pads if the casualty moves",
            ],
            correctAnswer: 0,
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
              "When not breathing normally",
              "During severe choking while conscious",
              "When fully alert and walking",
              "When unresponsive, breathing normally and not needing CPR",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-3.3-2",
            question: "Which casualty may still need recovery position despite injury?",
            options: [
              "A fully alert casualty with a bruise",
              "A casualty walking normally",
              "A casualty who is eating and drinking",
              "A casualty whose airway is at risk from fluids",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-3.3-3",
            question: "An infant or child with lowered response, normal breathing and no need for CPR should usually be:",
            options: [
              "Placed in the recovery position",
              "Started on CPR",
              "Given food",
              "Sat upright unsupported",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.3-4",
            question: "Why might an injured infant or child be placed in the recovery position?",
            options: [
              "To stop all bleeding",
              "If the airway is at risk or the first aider needs to leave to get help",
              "To avoid calling 999/112",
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
              "To maintain a stable, open, draining airway",
              "To make the casualty sleep",
              "To reduce swelling",
              "To avoid monitoring breathing",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.4-2",
            question: "For an infant, placing into the recovery position may include:",
            options: [
              "Leaving the infant in a buggy",
              "Holding the infant in a position that maintains an open, draining airway",
              "Sitting the infant upright unsupported",
              "Lying the infant flat on their back without checks",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
              "Onto the opposite side every 30 minutes",
              "Every 5 minutes",
              "Only if they wake up",
              "Only when parents arrive",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.4-4",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
              "Airway and breathing should be continually monitored",
              "Monitoring is only for children, not infants",
              "Breathing checks are only needed every hour",
              "No further checks are needed after positioning",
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
              "To avoid moving them again",
              "To reduce bruising",
              "To help the casualty sleep",
              "To identify cardiac arrest immediately if it occurs",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-3.5-2",
            question: "What should the paediatric first aider continually check?",
            options: [
              "Appetite",
              "Hair colour",
              "Weight",
              "Normal breathing",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-3.5-3",
            question: "If an infant or child in the recovery position stops breathing normally, the first aider should:",
            options: [
              "Reassess and start CPR as appropriate",
              "Give water",
              "Place on their front",
              "Continue to monitor",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
              "Reassure bystanders only",
              "Complete paperwork",
              "Avoid contacting emergency services",
              "Detect deterioration quickly",
            ],
            correctAnswer: 3,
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
              "Put something in the mouth",
              "Keep the casualty safe by removing dangers",
              "Force them upright",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.6-2",
            question: "What should be noted during a seizure?",
            options: [
              "Eye colour",
              "School year",
              "Favourite food",
              "Time started and duration",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
              "Offer food immediately",
              "Sit the casualty up at once",
              "Leave them alone",
              "Open the airway and check breathing",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
              "Giving a drink during the seizure",
              "Putting fingers in the mouth",
              "Determining when to call 999/112",
              "Preventing all movement by holding them down",
            ],
            correctAnswer: 2,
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
              "Unable to breathe",
              "Able to cough, cry/speak and breathe",
              "Unconsciousness",
              "Silent distress only",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
              "Sneezing",
              "Effective cough and normal speech/cry",
              "Unable to cough effectively and unable to speak or cry",
              "Mild throat irritation only",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-4.1-3",
            question: "Which of the following may indicate severe choking?",
            options: [
              "Talking clearly",
              "Hiccups after eating",
              "Drinking normally",
              "Visible distress and struggling to breathe",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-4.1-4",
            question: "Which sign may occur in severe choking?",
            options: [
              "Normal breathing",
              "Unconsciousness",
              "Playing normally",
              "Strong effective coughing",
            ],
            correctAnswer: 1,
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
              "Give abdominal thrusts immediately",
              "Start CPR",
              "Encourage them to cough",
              "Give water",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-4.2-2",
            question: "If severe choking is present, what should the first aider give first?",
            options: [
              "Up to 5 back blows",
              "5 rescue breaths",
              "A cold compress",
              "A drink",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-4.2-3",
            question: "If back blows do not clear the obstruction, what may be given next?",
            options: [
              "Blind finger sweeps",
              "Up to 5 abdominal thrusts (or chest thrusts for infants)",
              "A nose clip",
              "Food to swallow",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-4.2-4",
            question: "If the infant or child becomes unconscious during choking, the first aider should:",
            options: [
              "Continue back blows only",
              "Call 999/112 when required and start CPR",
              "Sit them upright",
              "Wait for recovery",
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
              "Blood is dry around the wound",
              "No visible bleeding",
              "Blood spurts in time with the heartbeat and may be under pressure",
              "Blood trickles slowly",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-5.1-2",
            question: "Why is severe arterial bleeding life-threatening?",
            options: [
              "It is always painful",
              "Rapid blood loss can occur",
              "It always bruises badly",
              "It always stops quickly",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
              "Blood flows profusely from the wound",
              "Blood dries instantly",
              "Blood trickles from a graze",
              "Blood spurts with the heartbeat only",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
              "It spurts under pressure",
              "It is usually life-threatening",
              "Blood trickles and is not normally life-threatening",
              "It always needs a tourniquet",
            ],
            correctAnswer: 2,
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
              "Reusing dressings",
              "Ignoring contamination",
              "Aseptic technique where possible",
              "Bare hands on the wound",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-5.2-2",
            question: "Which action is appropriate when managing paediatric external bleeding?",
            options: [
              "Delay treatment until records are completed",
              "Give food first",
              "Make them stand and walk",
              "Sit or lay the casualty and examine the wound",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
              "Apply heat before pressure",
              "Leave the wound uncovered",
              "Massage around the wound",
              "Apply direct pressure onto (or into) the wound and dress it",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-5.2-4",
            question: "Which may be included in catastrophic bleeding treatment?",
            options: [
              "Ice pack only",
              "Wound packing or tourniquet application",
              "Plaster only",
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
            id: "epfa-6.1-1",
            question: "Which is a common sign of hypovolaemic shock?",
            options: [
              "Slow deep breathing",
              "Pale, clammy skin",
              "Warm flushed skin",
              "Reduced pulse rate",
            ],
            correctAnswer: 1,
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
              "Pulse always drops",
              "No pulse change ever",
              "Rise in pulse rate",
              "Pulse becomes normal immediately",
            ],
            correctAnswer: 2,
          },
          {
            id: "epfa-6.1-4",
            question: "Which symptom may indicate shock when upright?",
            options: [
              "Earache",
              "Toothache",
              "Dizziness or passing out when sitting or standing",
              "Sneezing",
            ],
            correctAnswer: 2,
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
              "Apply heat directly to skin",
              "Encourage walking",
              "Give food and drink immediately",
              "Treat the cause, such as bleeding",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
              "Correct casualty positioning and keeping them warm",
              "Delaying help",
              "Sitting upright in all cases",
              "Giving alcohol",
            ],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.2-3",
            question: "What emergency action may be required for a child or infant in shock?",
            options: [
              "Call school office only",
              "Call 111 instead of 999/112 in all cases",
              "Wait an hour",
              "Call 999/112",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-6.2-4",
            question: "Which combination best matches first aid for hypovolaemic shock?",
            options: [
              "Give water, sit upright, monitor only",
              "Encourage movement, cool casualty, delay help",
              "Ignore bleeding and observe",
              "Treat cause, position casualty, keep warm, call 999/112",
            ],
            correctAnswer: 3,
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
              "Heat and massage",
              "Irrigation, dressing and seeking medical advice",
              "Abdominal thrusts",
              "Ignoring if the skin is broken",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-7.1-2",
            question: "What may be included in first aid for a sting?",
            options: [
              "Squeezing the sting repeatedly",
              "Scraping off the sting and applying an ice pack",
              "Ignoring allergy symptoms",
              "Covering tightly with a hot dressing",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-7.1-3",
            question: "If a sting is in the mouth, first aid may include:",
            options: [
              "Lying flat immediately and sleeping",
              "Giving sips of cold water and monitoring for allergic reaction",
              "Giving hot drinks",
              "Scraping the tongue with a spoon",
            ],
            correctAnswer: 1,
          },
          {
            id: "epfa-7.1-4",
            question: "Which advice is appropriate for a nosebleed in a child?",
            options: [
              "Head back, lie flat, swallow blood",
              "Put tissue high into nose and tilt head back",
              "Blow the nose repeatedly",
              "Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
            ],
            correctAnswer: 3,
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
              "20:2",
              "15:2",
              "10:1",
              "30:2",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-extra-2",
            question: "Which statement is correct for choking first aid in infants?",
            options: [
              "Use abdominal thrusts instead of chest thrusts",
              "Give only rescue breaths",
              "Skip back blows",
              "Use chest thrusts rather than abdominal thrusts",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-extra-3",
            question: "For a bump or bruise in a child, appropriate first aid may include:",
            options: [
              "Applying heat immediately",
              "Tight bandaging for one hour",
              "Cutting the skin to release pressure",
              "A cold compress for 10 minutes",
            ],
            correctAnswer: 3,
          },
          {
            id: "epfa-extra-4",
            question: "For a small splinter in a child (visible and easy to remove), the correct sequence is:",
            options: [
              "Cover and ignore",
              "Squeeze hard, leave open, monitor",
              "Clean area, remove with tweezers, dress",
              "Cut skin with scissors, remove, bandage",
            ],
            correctAnswer: 2,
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
              "Remove the pads if the casualty moves",
              "Follow the AED's spoken and visual prompts",
              "Turn the AED off until emergency services arrive",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-0.0-2",
            question: "Which of the following is the best description of implied consent in first aid?",
            options: [
              "Consent given by any bystander",
              "Consent given in writing only",
              "Consent assumed when an unresponsive casualty needs urgent first aid",
              "Consent from a manager on behalf of the casualty",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-0.0-3",
            question: "Which sign is most likely to indicate severe choking rather than mild choking?",
            options: [
              "The casualty is unable to speak and struggling to breathe",
              "The casualty can breathe and answer questions",
              "The casualty has a sore throat after eating",
              "The casualty can cough and speak",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-0.0-4",
            question: "For a minor burn or scald, what is the recommended initial first aid treatment?",
            options: [
              "Apply ice directly to the burn",
              "Apply butter to soothe the skin",
              "Cover the burn immediately before cooling",
              "Cool the burn under cool running water for 20 minutes",
            ],
            correctAnswer: 3,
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
              "Assessing an incident and prioritising treatment",
              "Discharging casualties from hospital",
              "Prescribing medication",
              "Diagnosing medical conditions",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-1.1-2",
            question: "Which task is part of a first aider’s role after first aid has been given?",
            options: [
              "Recording incidents and actions taken",
              "Waiting for a manager to complete all records",
              "Sharing incident details with colleagues for discussion",
              "Destroying all notes to protect privacy",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-1.1-3",
            question: "A first aider’s responsibilities may include which of the following?",
            options: [
              "Carrying out X-rays",
              "Issuing fit notes",
              "Preventing cross-infection and using available equipment safely",
              "Giving prescription-only medicines",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-1.1-4",
            question: "Which is an appropriate responsibility of a first aider following a serious incident?",
            options: [
              "Deciding on disciplinary action",
              "Dealing with post-incident stress appropriately",
              "Ignoring their own reaction and returning to work immediately",
              "Making public statements about the casualty",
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
              "Avoid dressings to reduce waste",
              "Reuse gloves if they look clean",
              "Wash hands only if blood is visible",
              "Use PPE and practise good hand hygiene",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
              "Ice pack",
              "Barrier device",
              "Cotton wool pad",
              "Crepe bandage",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.2-3",
            question: "How should contaminated first aid waste be managed?",
            options: [
              "Rinse and reuse it",
              "Put it in a normal bin pocket and dispose later",
              "Leave it beside the casualty",
              "Dispose of it safely and appropriately",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-1.2-4",
            question: "To minimise infection risk to self and others, a first aider should:",
            options: [
              "Cover their own cuts and use appropriate dressings",
              "Avoid cleaning hands after glove removal",
              "Leave their own cuts uncovered",
              "Share PPE with colleagues during treatment",
            ],
            correctAnswer: 0,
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
              "Begin treatment without speaking",
              "Ask for consent",
              "Ask a bystander to decide",
              "Wait for written permission only",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.3-2",
            question: "Why is consent important in first aid?",
            options: [
              "It respects the casualty’s choice and autonomy",
              "It guarantees treatment success",
              "It replaces the need for risk assessment",
              "It is only needed in hospitals",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-1.3-3",
            question: "If a casualty is unresponsive and urgent first aid is needed, consent is usually:",
            options: [
              "Implied consent",
              "Only given by a colleague",
              "Refused automatically",
              "Not relevant because help cannot be given",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-1.3-4",
            question: "A casualty is conscious and refuses first aid. What should the first aider do?",
            options: [
              "Treat anyway if the injury looks serious",
              "Ask witnesses to persuade them physically",
              "Leave without reporting",
              "Respect the refusal and seek further help if required",
            ],
            correctAnswer: 3,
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
              "To question witnesses in detail first",
              "To diagnose the casualty’s illness",
              "To identify hazards and make the area as safe as possible",
              "To clean the scene before treatment",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-2.1-2",
            question: "Which action is part of conducting a scene survey?",
            options: [
              "Giving medication immediately",
              "Checking for further danger",
              "Moving all casualties straight away",
              "Starting CPR on every casualty",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
              "The number of casualties and what happened",
              "The casualty’s GP surgery opening times",
              "The cause of the accident for legal reporting only",
              "The casualty’s bank details",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-2.1-4",
            question: "During a scene survey, a first aider may need to:",
            options: [
              "Delegate tasks and prioritise treatment",
              "Wait for emergency services before doing anything",
              "Treat the loudest casualty first regardless of severity",
              "Ask everyone to leave and lock the area",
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
              "Danger, Response, Airway, Breathing, Circulation",
              "Airway, Danger, Response, Breathing, Circulation",
              "Danger, Airway, Response, Breathing, Circulation",
              "Response, Airway, Breathing, Circulation, Danger",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
              "Temperature",
              "Response",
              "Breathing",
              "Circulation",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-2.2-3",
            question: "In the DRABC sequence, what comes after checking Response?",
            options: [
              "Skin colour",
              "Airway",
              "Circulation",
              "Pulse",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-2.2-4",
            question: "Why is a primary survey used in first aid?",
            options: [
              "To complete paperwork before treatment",
              "To decide whether to transport the casualty",
              "To identify life-threatening problems in a structured order",
              "To diagnose all injuries fully",
            ],
            correctAnswer: 2,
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
              "Wait silently for someone to notice",
              "Send a text message only",
              "Shout for help",
              "Leave without telling anyone",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-2.3-2",
            question: "What is an appropriate method for contacting emergency services when help is needed urgently?",
            options: [
              "Only call if a manager gives permission",
              "Call 999/112 via speakerphone or ask a bystander to call",
              "Wait until treatment is finished before calling",
              "Call only 111 for all emergencies",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-2.3-3",
            question: "If alone, a first aider may need to leave the casualty in order to:",
            options: [
              "Get a drink and return later",
              "Find someone to complete paperwork",
              "Avoid dealing with the incident",
              "Call 999/112 when no other option is available",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
              "DVLA",
              "NHS 111",
              "Citizens Advice",
              "HMRC",
            ],
            correctAnswer: 1,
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
              "Not breathing or not breathing normally",
              "Feeling dizzy",
              "Breathing normally",
              "Complaining of pain",
            ],
            correctAnswer: 0,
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
              "This may be agonal breathing and CPR may be required",
              "The casualty is choking only",
              "CPR is not needed",
              "Normal breathing has returned",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.1-4",
            question: "Which statement best matches the indicative content for starting CPR?",
            options: [
              "Start CPR only after 10 minutes of monitoring",
              "Start CPR when unresponsive and not breathing or not breathing normally",
              "Start CPR only if there is no pulse",
              "Start CPR for any unconscious casualty",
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
              "10:1",
              "30:2",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-3.2-2",
            question: "What is the recommended adult chest compression depth during CPR?",
            options: [
              "4 cm",
              "2 to 3 cm",
              "More than 7 cm",
              "5 to 6 cm",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-3.2-3",
            question: "What is the recommended chest compression rate for adult CPR?",
            options: [
              "100 to 120 per minute",
              "60 to 80 per minute",
              "80 to 100 per minute",
              "120 to 140 per minute",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.2-4",
            question: "Which statement about rescue breaths is correct?",
            options: [
              "Deliver each breath as fast as possible",
              "Blow steadily for about 1 second to make the chest rise",
              "Chest rise is not important",
              "Give 5 breaths before any compressions",
            ],
            correctAnswer: 1,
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
              "When the casualty is choking and conscious",
              "When the casualty is fully alert and walking",
              "When the casualty is not breathing normally",
              "When the casualty is unresponsive, breathing normally and does not need CPR",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-3.3-2",
            question: "A casualty has a lowered level of response but is breathing normally and is uninjured. What is the most appropriate action?",
            options: [
              "Start CPR",
              "Give food and drink",
              "Place in the recovery position",
              "Sit them upright unsupported",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.3-3",
            question: "Which casualty may still need to be placed in the recovery position despite injury?",
            options: [
              "A casualty who is walking around",
              "A casualty whose airway is at risk from fluids",
              "A casualty with a bruise only",
              "A casualty who is fully conscious and talking normally",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.3-4",
            question: "Why might an injured casualty be placed in the recovery position?",
            options: [
              "To avoid calling emergency services",
              "If the airway is at risk or the first aider must leave briefly to get help",
              "To stop all bleeding",
              "To improve comfort only",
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
              "To reduce all pain immediately",
              "To maintain a stable, open, draining airway",
              "To make them sleep",
              "To avoid monitoring breathing",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.4-2",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
              "Monitoring is only needed if the casualty is elderly",
              "Breathing should be checked only every 30 minutes",
              "Once positioned, no further checks are needed",
              "Airway and breathing should be continually monitored",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
              "Only if they wake up",
              "Onto the opposite side every 30 minutes",
              "Only when emergency services arrive",
              "Every 5 minutes",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.4-4",
            question: "A heavily pregnant casualty requiring the recovery position should be placed on:",
            options: [
              "Their back",
              "Their left side",
              "Their front",
              "Their right side",
            ],
            correctAnswer: 1,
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
              "To reduce bruising",
              "To ensure cardiac arrest can be identified immediately",
              "To help the casualty sleep",
              "To avoid calling emergency services",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.5-2",
            question: "What should the first aider keep checking in a casualty in the recovery position?",
            options: [
              "Appetite",
              "Normal breathing",
              "Shoe size",
              "Blood group",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.5-3",
            question: "If a casualty in the recovery position stops breathing normally, the first aider should:",
            options: [
              "Turn them onto their front",
              "Reassess and begin CPR as appropriate",
              "Continue to monitor and wait",
              "Give a drink",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
              "Reduce anxiety in bystanders only",
              "Detect deterioration quickly",
              "Complete records accurately",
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
              "Force them into the recovery position immediately",
              "Put something in the casualty’s mouth",
              "Restrain the casualty firmly",
              "Keep the casualty safe by removing nearby dangers",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-3.6-2",
            question: "What important information should a first aider note during a seizure?",
            options: [
              "What the casualty ate last week",
              "The time the seizure started and its duration",
              "The casualty’s eye colour",
              "The casualty’s address history",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
              "Leave them alone to recover",
              "Sit the casualty upright straight away",
              "Offer food immediately",
              "Open the airway and check breathing",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
              "Placing fingers in the mouth",
              "Giving a drink during the seizure",
              "Determining when to call 999/112",
              "Preventing all movement by holding the casualty down",
            ],
            correctAnswer: 2,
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
              "The casualty is unable to breathe",
              "The casualty cannot speak at all",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
              "Normal breathing and conversation",
              "Effective coughing and clear speech",
              "Inability to cough effectively and inability to speak",
              "Mild throat discomfort only",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-4.1-3",
            question: "A casualty is in visible distress and struggling to breathe. Which condition should be suspected?",
            options: [
              "Severe choking",
              "Minor burn",
              "Nosebleed",
              "Mild bruising",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-4.1-4",
            question: "Which of the following may indicate severe choking?",
            options: [
              "Sneezing repeatedly",
              "Able to breathe and talk normally",
              "Unconsciousness",
              "Small cough after eating",
            ],
            correctAnswer: 2,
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
              "Start CPR",
              "Give abdominal thrusts immediately",
              "Give water",
              "Encourage them to cough",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-4.2-2",
            question: "If severe choking is present and coughing is ineffective, the first aider should give:",
            options: [
              "A drink of water",
              "Rescue breaths first",
              "Up to 5 back blows",
              "A cold compress",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-4.2-3",
            question: "If back blows do not clear the obstruction in a conscious adult, what is the next step?",
            options: [
              "Ask them to eat bread",
              "Blind finger sweep",
              "Up to 5 abdominal thrusts",
              "Lie the casualty flat and wait",
            ],
            correctAnswer: 2,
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
              "Blood spurts in time with the heartbeat and may be under pressure",
              "Blood is dry around the wound edges",
              "Blood trickles slowly from the wound",
              "Blood appears only after dressing removal",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-5.1-2",
            question: "Why is severe arterial bleeding considered life-threatening?",
            options: [
              "Because it is always painless",
              "Because rapid blood loss can occur",
              "Because it always stops on its own",
              "Because it causes bruising only",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
              "Blood flows profusely from the wound",
              "No visible bleeding occurs",
              "Blood spurts in short bursts with the heartbeat only",
              "Blood trickles lightly from a graze",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
              "It is usually life-threatening",
              "It causes blood to spurt under pressure",
              "It always requires a tourniquet",
              "Blood usually trickles and is not normally life-threatening",
            ],
            correctAnswer: 3,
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
              "Reusing soiled dressings",
              "Cleaning the wound with unclean cloths",
              "Aseptic technique where possible",
              "Touching the wound directly with bare hands",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-5.2-2",
            question: "Which action is appropriate when managing a casualty with external bleeding?",
            options: [
              "Delay looking at the wound until paperwork is complete",
              "Sit or lay the casualty and examine the wound",
              "Give food and drink immediately",
              "Make them stand and walk around",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
              "Apply heat before pressure",
              "Massage around the wound",
              "Leave the wound uncovered to air dry",
              "Apply direct pressure onto (or into) the wound and dress it",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-5.2-4",
            question: "Which may be included in treatment for catastrophic bleeding?",
            options: [
              "Wound packing or tourniquet application",
              "Adhesive plaster only",
              "Cold compress only",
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
            id: "faw-a-6.1-1",
            question: "Which is a common sign of hypovolaemic shock?",
            options: [
              "Reduced pulse rate",
              "Slow deep breathing",
              "Pale, clammy skin",
              "Warm, dry flushed skin",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-6.1-2",
            question: "Which breathing pattern may suggest hypovolaemic shock?",
            options: [
              "Snoring while asleep",
              "Fast, shallow breathing",
              "Breath-holding on command",
              "Slow, regular breathing after exercise",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
              "Rise in pulse rate",
              "Pulse becomes permanently irregular only",
              "Pulse rate always drops",
              "Pulse stops immediately in all cases",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-6.1-4",
            question: "Which symptom may indicate shock when a casualty is upright?",
            options: [
              "Itchy skin only",
              "Earache",
              "Increased appetite",
              "Dizziness or passing out when sitting or standing",
            ],
            correctAnswer: 3,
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
              "Give food and drink",
              "Apply heat directly to the skin",
              "Treat the cause, such as bleeding",
              "Encourage the casualty to walk",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
              "Giving alcohol to relax them",
              "Casualty positioning and keeping them warm",
              "Asking them to continue working",
              "Sitting them upright for all cases",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-a-6.2-3",
            question: "What emergency action may be required for a casualty in shock?",
            options: [
              "Call only the workplace receptionist",
              "Wait and review after one hour",
              "Call 111 instead of 999/112 in all cases",
              "Call 999/112",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-6.2-4",
            question: "Which combination best matches first aid for hypovolaemic shock?",
            options: [
              "Ignore bleeding and treat pain first",
              "Give water, sit upright, monitor only",
              "Encourage movement, cool the casualty, delay help",
              "Treat cause, position casualty, keep warm, call 999/112",
            ],
            correctAnswer: 3,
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
              "Hot compress for 20 minutes",
              "Abdominal thrusts",
              "Tourniquet application",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-7.1-2",
            question: "What is appropriate first aid for a bruise?",
            options: [
              "Cold compress for 10 minutes",
              "Firm dressing and elevation only",
              "Break the skin to release pressure",
              "Warm bath immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-7.1-3",
            question: "Which sequence best matches first aid for a small splinter (visible and easy to remove)?",
            options: [
              "Clean the area, remove with tweezers, dress",
              "Cover, ignore, review next week",
              "Squeeze the skin hard until it comes out",
              "Cut the skin open with scissors",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-a-7.1-4",
            question: "Which advice is appropriate for a nosebleed?",
            options: [
              "Put tissue high into the nose and tilt head back",
              "Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
              "Lie flat, head back, swallow blood",
              "Blow the nose repeatedly while pinching",
            ],
            correctAnswer: 1,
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
              "10 minutes",
              "30 seconds",
              "5 minutes",
              "20 minutes",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-a-7.2-2",
            question: "During first aid for a minor burn/scald, what should be removed if possible?",
            options: [
              "Dressings already applied",
              "Blisters",
              "Jewellery and loose clothing",
              "Stuck clothing only",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-7.2-3",
            question: "After cooling a minor burn/scald, what is an appropriate next step?",
            options: [
              "Rub the area dry with cotton wool",
              "Burst any blisters",
              "Cover the burn appropriately",
              "Apply butter",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-a-7.2-4",
            question: "Which is an important part of minor burn/scald first aid?",
            options: [
              "Determining when to seek advice",
              "Covering before cooling",
              "Delaying cooling until pain increases",
              "Applying ice directly",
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
              "AVPU",
              "FAST",
              "SAMPLE",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-1.1-2",
            question: "When gathering a casualty history, which of the following should be collected?",
            options: [
              "Holiday plans, next of kin preference",
              "Payroll number, job title, salary",
              "Signs and symptoms, event history, last meal",
              "National Insurance number, address history",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-1.1-3",
            question: "Why is it useful to ask about a casualty’s last meal?",
            options: [
              "To decide their food preferences",
              "To assess hydration only",
              "It may be relevant to treatment decisions and hospital handover",
              "It is only needed for minor cuts",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-1.1-4",
            question: "Which item is part of a casualty history rather than a scene survey?",
            options: [
              "Number of casualties",
              "Hazards at the scene",
              "Traffic control",
              "Medication being taken",
            ],
            correctAnswer: 3,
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
              "Only after a full diagnosis is made",
              "Before checking airway and breathing",
              "Only on unconscious casualties",
              "As a systematic check once airway is protected/continually monitored",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-1.2-2",
            question: "Which order best reflects a systematic head to toe survey?",
            options: [
              "Head and neck, shoulders and chest, abdomen, legs and arms",
              "Arms, legs, chest, abdomen, head",
              "Chest, head, arms, neck, legs",
              "Feet, legs, abdomen, chest, head",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-1.2-3",
            question: "A head to toe survey may be conducted on a casualty who is:",
            options: [
              "Conscious, with airway continually monitored",
              "Unresponsive with an unprotected airway",
              "Choking and unable to cough",
              "Not breathing normally and requiring CPR",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-1.2-4",
            question: "What is the purpose of a head to toe survey?",
            options: [
              "To confirm a medical diagnosis",
              "To avoid asking questions",
              "To systematically check for injuries after immediate life-threatening issues are addressed",
              "To replace the primary survey",
            ],
            correctAnswer: 2,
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
              "Warm hands only",
              "Hiccups",
              "Itching and sneezing",
              "Pain and deformity",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-2.1-2",
            question: "Which finding may be associated with a suspected sprain or strain?",
            options: [
              "Unequal pupils",
              "Wheezing",
              "Swelling or bruising",
              "Crushing chest pain",
            ],
            correctAnswer: 2,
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
              "Nausea, diarrhoea, cramps only",
              "Tenderness, irregularity, loss of power",
              "Rash, flushing, itching",
              "Sneezing, cough, sore throat",
            ],
            correctAnswer: 1,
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
              "Massage the area firmly",
              "Encourage movement to test the joint",
              "Apply heat immediately",
              "Immobilise/keep the injury still",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-2.2-2",
            question: "Which may be appropriate for a suspected fracture or dislocation depending on severity?",
            options: [
              "Return to work after 10 minutes",
              "Ignore if swelling is minor",
              "Call 999/112 or arrange transport to hospital",
              "Give food and monitor only",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-2.2-3",
            question: "Which acronym reflects first aid for sprains and strains in the indicative content?",
            options: [
              "FAST",
              "SAMPLE",
              "AVPU",
              "RICE (Rest, Ice, Compression/comfortable support, Elevation)",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-2.2-4",
            question: "Which is appropriate for a suspected sprain or strain?",
            options: [
              "Ignore swelling if pain reduces briefly",
              "Heat and vigorous exercise immediately",
              "Force stretching through pain",
              "Rest and ice, with comfortable support and elevation",
            ],
            correctAnswer: 3,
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
              "Support sling",
              "Elevated sling",
              "Pelvic binder",
              "Collar and cuff only",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-2.3-2",
            question: "Which sling is commonly used to help support an upper limb injury and raise the hand?",
            options: [
              "Elevated sling",
              "Figure-of-eight bandage",
              "Support sling",
              "Compression wrap only",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-2.3-3",
            question: "When applying any sling, the first aider should check:",
            options: [
              "The casualty cannot move any fingers",
              "The casualty can still feel and move fingers and circulation is not compromised",
              "The hand is hanging lower than the elbow in all cases",
              "The sling is tied as tightly as possible",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.3-4",
            question: "What must be demonstrated for this assessment criterion?",
            options: [
              "A support sling only",
              "Both a support sling and an elevated sling",
              "A tourniquet and a sling",
              "An elevated sling only",
            ],
            correctAnswer: 1,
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
              "Occupation",
              "Mechanism of injury",
              "Eye colour",
              "Shoe size",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-3.1-2",
            question: "The learner is not expected to differentiate between which head injury conditions?",
            options: [
              "Asthma and anaphylaxis",
              "Stroke and seizure",
              "Strain and sprain",
              "Concussion, compression and skull fracture",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-3.1-3",
            question: "Which may indicate a suspected spinal injury?",
            options: [
              "Pain or tenderness in the neck or back",
              "Bruise on the shin only",
              "Nosebleed after sneezing",
              "Mild itching on the arm",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.1-4",
            question: "Recognition of a head injury may include checking:",
            options: [
              "Food intake only",
              "Dental records",
              "Blood group only",
              "Conscious levels and signs/symptoms",
            ],
            correctAnswer: 3,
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
              "Applying heat to the head",
              "Giving food and drink",
              "Asking the casualty to stand and walk",
              "Determining when to call 999/112",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-3.2-2",
            question: "Which action may be included in first aid for a suspected head injury?",
            options: [
              "Tilting the head back repeatedly",
              "Ignoring response levels if breathing is normal",
              "Massaging the scalp firmly",
              "Maintaining airway and breathing",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-3.2-3",
            question: "Why should response levels be monitored in a casualty with suspected head injury?",
            options: [
              "To estimate pain tolerance",
              "To check their memory only",
              "To identify deterioration",
              "To avoid calling 999/112",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-3.2-4",
            question: "First aid for a suspected head injury may include dealing with:",
            options: [
              "Toothache",
              "Sprains only",
              "Minor bruising only",
              "Fluid loss",
            ],
            correctAnswer: 3,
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
              "Keep the head and neck in-line",
              "Rotate the head to check movement",
              "Massage the neck",
              "Encourage the casualty to sit up",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-3.3-2",
            question: "What emergency action may be required for a suspected spinal injury?",
            options: [
              "Arrange a taxi first",
              "Call 111 only in all cases",
              "Wait for a manager",
              "Call 999/112",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-3.3-3",
            question: "If the airway is at risk in a casualty with suspected spinal injury, first aid may include:",
            options: [
              "Ignoring breathing",
              "Leaving them flat without airway management",
              "Safe methods of placing the casualty into a recovery position while protecting the spine",
              "Forcing them to stand",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-3.3-4",
            question: "Which statement best matches spinal injury first aid?",
            options: [
              "Spinal alignment is always more important than breathing",
              "Movement is encouraged to test injury severity",
              "Airway takes priority, while protecting the spine as far as possible",
              "Recovery position is never used in any circumstance",
            ],
            correctAnswer: 2,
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
              "Binding the chest tightly",
              "Calling 999/112 and casualty positioning",
              "Forcing deep breathing exercises",
              "Lying the casualty flat if they are breathless",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-4.1-2",
            question: "Which may be included in first aid for suspected rib fracture?",
            options: [
              "Giving food and drink",
              "Applying a tourniquet",
              "Massaging the ribs",
              "Supporting the injury",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-4.1-3",
            question: "For a penetrating chest injury, first aid may include:",
            options: [
              "Pressing directly over the hole to seal it completely",
              "Covering the wound completely with an airtight dressing from all sides",
              "Controlling bleeding around the wound without covering the wound",
              "Packing the wound deeply with dressings",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-4.1-4",
            question: "What is an important principle for a suspected sucking chest wound?",
            options: [
              "Cover the wound tightly with thick padding",
              "Apply ice directly over the wound",
              "Leave the wound open to fresh air",
              "Elevate both legs immediately",
            ],
            correctAnswer: 2,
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
              "Hair colour",
              "Burn/scald size",
              "Handedness",
              "Time of day",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-5.1-2",
            question: "Which combination is relevant when assessing burn/scald severity?",
            options: [
              "Cause, depth and location",
              "Appetite, blood group and postcode",
              "Temperature outside and weather forecast",
              "Occupation, travel history and height",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.1-3",
            question: "Why is the casualty’s age relevant when assessing burns/scalds?",
            options: [
              "Age can affect risk and severity assessment",
              "It is unrelated to burn management",
              "It only matters for paperwork",
              "It is only relevant in electrical burns",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.1-4",
            question: "Which of the following is part of recognising burn severity?",
            options: [
              "Measuring blood pressure only",
              "Assessing cause, age, size, depth and location",
              "Asking about medication first",
              "Checking whether the casualty has eaten",
            ],
            correctAnswer: 1,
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
              "Bursting blisters",
              "Applying butter",
              "Cooling the burn and removing jewellery/loose clothing where possible",
              "Covering before cooling",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-5.2-2",
            question: "First aid for a chemical burn may include:",
            options: [
              "Brushing away dry/powder chemicals before irrigation",
              "Neutralising with another chemical",
              "Covering tightly before washing",
              "Applying ointment immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.2-3",
            question: "When treating a chemical burn involving the face or eyes, priority should be given to:",
            options: [
              "Cooling with ice",
              "Waiting to identify the exact chemical before doing anything",
              "Bandaging both eyes closed first",
              "Treating the face/eyes urgently and irrigating appropriately",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-5.2-4",
            question: "For an electrical burn, the first aider should first:",
            options: [
              "Ensure it is safe to approach/touch the casualty",
              "Move metal objects nearby",
              "Apply ice to the burn",
              "Touch the casualty to check responsiveness",
            ],
            correctAnswer: 0,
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
              "Rubbing the eye vigorously",
              "Using tweezers to remove particles from the eyeball",
              "Covering both eyes immediately",
              "Irrigation with clean water",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-6.1-2",
            question: "When irrigating an eye, why should water run away from the good eye?",
            options: [
              "To improve vision immediately",
              "To avoid contaminating the unaffected eye",
              "To reduce blinking",
              "To make irrigation faster",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-6.1-3",
            question: "For a chemical in the eye, first aid may include:",
            options: [
              "Rubbing the eye to remove chemical residue",
              "Irrigation with large volumes of clean water (unless contraindicated) and calling 999/112",
              "Waiting for the pain to settle",
              "Covering the eye without irrigation",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-6.1-4",
            question: "For an embedded object in the eye, first aid may include:",
            options: [
              "Covering the injured eye and arranging urgent medical help",
              "Removing the object carefully with fingers",
              "Asking the casualty to blink rapidly",
              "Irrigating until the object falls out",
            ],
            correctAnswer: 0,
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
              "Thinking about poison",
              "Looking at poison",
              "Ingested (swallowed)",
              "Hearing about poison",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-7.1-2",
            question: "Which route describes poison entering through breathing in fumes?",
            options: [
              "Ingested",
              "Absorbed",
              "Injected",
              "Inhalation",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-7.1-3",
            question: "A substance entering through the skin is described as:",
            options: [
              "Injected",
              "Inhaled",
              "Ingested",
              "Absorbed",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-7.1-4",
            question: "Which route describes poison entering directly into skin tissue, muscle or blood vessels?",
            options: [
              "Ingested",
              "Injected",
              "Inhaled",
              "Absorbed",
            ],
            correctAnswer: 1,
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
              "Induce vomiting",
              "Ensure your own safety",
              "Give food immediately",
              "Leave the casualty alone",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-7.2-2",
            question: "For a corrosive substance on the skin, first aid may include:",
            options: [
              "Applying ointment first",
              "Covering with a dry dressing only",
              "Diluting and washing away with water",
              "Rubbing the skin to remove the chemical",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-7.2-3",
            question: "For a swallowed corrosive substance, first aid may include (if sufficiently responsive):",
            options: [
              "Rinsing the mouth, then giving frequent sips of milk or water",
              "Lying flat and waiting",
              "Giving alcohol",
              "Forcing vomiting",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-7.2-4",
            question: "In suspected sudden poisoning, first aid may include:",
            options: [
              "Giving unknown antidotes from a first aid kit",
              "Calling 999/112, protecting airway and breathing, and resuscitation if necessary using PPE/barrier devices",
              "Delaying help until the substance is identified exactly",
              "Encouraging vigorous exercise",
            ],
            correctAnswer: 1,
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
              "Nosebleed",
              "Ear pain",
              "Bruise on the arm",
              "Swelling of the tongue, lips or throat",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-8.1-2",
            question: "Which breathing problem may suggest anaphylaxis?",
            options: [
              "Mild cough only",
              "Difficult, wheezy breathing or tight chest",
              "Hiccups after eating",
              "Slow breathing during sleep",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-8.1-3",
            question: "Which circulation signs may occur in anaphylaxis?",
            options: [
              "Warm dry skin and slow pulse",
              "Earache and toothache",
              "High temperature and rash only",
              "Pale, cold clammy skin and fast pulse",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-8.1-4",
            question: "Which statement best describes anaphylaxis onset?",
            options: [
              "Usually slow and mild over several weeks",
              "Never affects breathing",
              "Rapid onset and rapid progression of a life-threatening problem",
              "Only affects the skin",
            ],
            correctAnswer: 2,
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
              "Lay flat in all cases regardless of breathing difficulty",
              "Give food and drink",
              "Wait to see if symptoms settle completely",
            ],
            correctAnswer: 0,
          },
          {
            id: "faw-b-8.2-2",
            question: "First aid for anaphylaxis may include:",
            options: [
              "Applying a cold compress to the chest only",
              "Assisting the casualty to use their adrenaline auto-injector",
              "Giving aspirin",
              "Forcing them to walk around",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-8.2-3",
            question: "Which is included in first aid for anaphylaxis?",
            options: [
              "Delaying emergency help until after the auto-injector works",
              "Tight bandaging of both legs",
              "Correct casualty positioning",
              "Giving milk",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-8.2-4",
            question: "If the casualty with suspected anaphylaxis becomes unresponsive and stops breathing normally, the first aider should:",
            options: [
              "Sit them upright unsupported",
              "Begin resuscitation as required",
              "Monitor only",
              "Give another drink",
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
              "A syringe with water",
              "A live auto-injector",
              "A pen torch",
              "A training device",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-8.3-2",
            question: "Why should a live auto-injector not be used for demonstration in this assessment?",
            options: [
              "Because training devices are more expensive",
              "Because the assessment requires a training device only",
              "Because live auto-injectors do not contain adrenaline",
              "Because live auto-injectors are larger",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-8.3-3",
            question: "What is the purpose of demonstrating use of a training auto-injector?",
            options: [
              "To test blood glucose",
              "To practise injections on another learner",
              "To replace emergency services",
              "To assess safe and correct technique without using a live device",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-8.3-4",
            question: "Which statement is correct for this criterion?",
            options: [
              "The learner must demonstrate use of a training device, not a live auto-injector",
              "The learner must inject themselves with a live device",
              "The learner only needs to describe it verbally",
              "The learner may demonstrate on another learner using a live device",
            ],
            correctAnswer: 0,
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
              "Rash, itching and swelling only",
              "Sudden facial droop and slurred speech only",
              "Crushing chest pain, shortness of breath, pale/grey/sweaty skin",
              "Localised wrist pain and bruising",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-9.1-2",
            question: "Which tool is commonly used to recognise a suspected stroke?",
            options: [
              "SAMPLE",
              "RICE",
              "DRABC",
              "FAST",
            ],
            correctAnswer: 3,
          },
          {
            id: "faw-b-9.1-3",
            question: "Which pattern may be seen in an epileptic seizure?",
            options: [
              "Inhalation, ingestion, absorption, injection",
              "Aura, tonic phase, clonic phase, recovery phase",
              "Rest, ice, compression, elevation",
              "FAST, AVPU, SAMPLE, DRABC",
            ],
            correctAnswer: 1,
          },
          {
            id: "faw-b-9.1-4",
            question: "Which signs may suggest a diabetic hypoglycaemic emergency?",
            options: [
              "Severe back pain after lifting",
              "Slow onset over weeks with rash",
              "Fast onset, lowered response, pale cold sweaty skin",
              "Crushing chest pain only",
            ],
            correctAnswer: 2,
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
              "Giving food immediately",
              "Forcing the casualty to walk",
              "Correct casualty positioning, calling 999/112, calming and reassurance",
              "Lying the casualty flat without support in all cases",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-9.2-2",
            question: "If indicated for a suspected heart attack, the first aider may assist the casualty to take:",
            options: [
              "Antibiotics",
              "Adrenaline auto-injector",
              "Aspirin",
              "Insulin",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-9.2-3",
            question: "First aid for a suspected stroke may include:",
            options: [
              "Encouraging vigorous exercise",
              "Waiting one hour to reassess",
              "Maintaining airway and breathing, correct positioning, and calling 999/112",
              "Giving sugary drinks immediately",
            ],
            correctAnswer: 2,
          },
          {
            id: "faw-b-9.2-4",
            question: "Which option correctly matches one of the listed major illness first aid actions?",
            options: [
              "Stroke: give aspirin as standard before calling 999/112",
              "Seizure: restrain the casualty and place objects in the mouth",
              "Asthma attack: assist with reliever inhaler and spacer, calm and reassure, determine when to call 999/112",
              "Hypoglycaemia: give glucose to all casualties regardless of response level",
            ],
            correctAnswer: 2,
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
              "Diagnosing medical conditions",
              "Deciding hospital discharge",
              "Assessing an incident and prioritising treatment",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-1.1-2",
            question: "Which task is part of a paediatric first aider’s role after giving first aid?",
            options: [
              "Posting details online for parents",
              "Recording incidents and actions taken",
              "Waiting for a manager to remember events",
              "Destroying notes immediately",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-1.1-3",
            question: "A paediatric first aider’s responsibilities may include:",
            options: [
              "Giving any medicine without instruction",
              "Issuing prescriptions",
              "Performing X-rays",
              "Safe use of available equipment and knowledge of paediatric first aid contents",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-1.1-4",
            question: "Which is an appropriate responsibility following a distressing paediatric incident?",
            options: [
              "Dealing with post-incident stress appropriately",
              "Blaming colleagues",
              "Ignoring emotional impact completely",
              "Discussing the child’s details publicly",
            ],
            correctAnswer: 0,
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
              "Reuse gloves if they look clean",
              "Wash hands only at the end of the day",
              "Avoid dressings to save time",
              "Use PPE and practise good hand hygiene",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
              "Cotton wool",
              "Sling",
              "Ice pack",
              "Barrier device",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-1.2-3",
            question: "How should contaminated first aid waste be handled?",
            options: [
              "Rinsed and reused",
              "Put in a pocket for later",
              "Left beside the casualty",
              "Disposed of safely and appropriately",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-1.2-4",
            question: "To minimise infection risk to self and others, a paediatric first aider should:",
            options: [
              "Avoid hand cleaning after removing gloves",
              "Share PPE between casualties",
              "Cover their own cuts and use appropriate dressings",
              "Leave their own cuts uncovered",
            ],
            correctAnswer: 2,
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
              "1 to 5 years old",
              "Under 6 months old",
              "Under 2 years old",
              "Under 1 year old",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-1.3-2",
            question: "For paediatric first aid treatment, a child is classed as:",
            options: [
              "1 to 12 years only",
              "2 to 18 years old",
              "1 to 18 years old",
              "1 to 16 years only",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-1.3-3",
            question: "Which statement correctly differentiates infant and child for first aid purposes?",
            options: [
              "Infant = under 2 years; child = 2 to 16 years",
              "Infant = newborn only; child = over 5 years",
              "Infant = under 1 year; child = 1 to 18 years",
              "Infant = under 1 year; child = 1 to 12 years",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-1.3-4",
            question: "Why is it important to differentiate between an infant and a child in first aid?",
            options: [
              "Because only children can receive first aid",
              "Because infants do not require emergency help",
              "Because treatment approaches and techniques may differ",
              "Because recovery position is never used for children",
            ],
            correctAnswer: 2,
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
              "To complete paperwork before treatment",
              "To identify hazards and make the area as safe as possible",
              "To clean the area first",
              "To diagnose the casualty’s illness",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-2.1-2",
            question: "Which action is part of a scene survey?",
            options: [
              "Moving every casualty straight away",
              "Giving medication immediately",
              "Checking for further danger",
              "Starting CPR on everyone",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
              "The family’s home address history",
              "The child’s favourite food",
              "The casualty’s school records",
              "The number of casualties and what happened",
            ],
            correctAnswer: 3,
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
              "Airway, Breathing, Circulation, Danger, Response",
              "Danger, Airway, Response, Breathing, Circulation",
              "Response, Airway, Breathing, Circulation, Danger",
              "Danger, Response, Airway, Breathing, Circulation",
            ],
            correctAnswer: 3,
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
              "Pulse only",
              "Circulation",
              "Colour",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.2-4",
            question: "Why is a primary survey used?",
            options: [
              "To replace a head to toe survey",
              "To identify life-threatening problems in a structured order",
              "To complete records",
              "To diagnose all injuries fully",
            ],
            correctAnswer: 1,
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
              "Send a social message only",
              "Leave without telling anyone",
              "Shout for help",
              "Wait quietly",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-2.3-2",
            question: "What is an appropriate method for contacting emergency services urgently?",
            options: [
              "Ask permission before every emergency call",
              "Wait until treatment is finished",
              "Call 999/112 via speakerphone or ask a bystander to call",
              "Call only 111 for all emergencies",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-2.3-3",
            question: "If alone, a paediatric first aider may need to leave the casualty in order to:",
            options: [
              "Find paperwork",
              "Call 999/112 when no other option is available",
              "Get a drink",
              "Avoid the incident",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
              "Citizens Advice",
              "DVLA",
              "NHS 111",
              "HMRC",
            ],
            correctAnswer: 2,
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
              "Not breathing or not breathing normally",
              "Breathing normally",
              "Sleeping",
              "Crying loudly",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.1-2",
            question: "Which breathing pattern is specifically included as a reason to start CPR?",
            options: [
              "Fast breathing after play",
              "Hiccups",
              "Snoring while sleeping",
              "Agonal breathing (not breathing normally)",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-3.1-3",
            question: "An unresponsive child is making occasional gasping sounds. What should the first aider recognise?",
            options: [
              "This may be agonal breathing and CPR may be required",
              "The child is just tired",
              "CPR is never used in children",
              "Normal breathing has returned",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.1-4",
            question: "Which statement best matches the indicative content for paediatric CPR?",
            options: [
              "Start CPR for all sleeping infants",
              "Start CPR only after 10 minutes of observation",
              "Start CPR when unresponsive and not breathing or not breathing normally",
              "Start CPR only if there is no pulse",
            ],
            correctAnswer: 2,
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
              "10",
              "3",
              "2",
              "5",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-3.2-2",
            question: "What compression rate should be used during paediatric CPR?",
            options: [
              "100 to 120 per minute",
              "80 to 100 per minute",
              "120 to 140 per minute",
              "60 to 80 per minute",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.2-3",
            question: "Which statement about paediatric rescue breaths is correct?",
            options: [
              "Blow steadily for about 1 second to make the chest rise",
              "Take 20 seconds to deliver 2 breaths",
              "Blow as hard as possible",
              "Rescue breaths are not used in paediatric CPR",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.2-4",
            question: "When an AED is available during paediatric CPR, the first aider should:",
            options: [
              "Follow AED instructions and place pads correctly",
              "Wait for a doctor before turning it on",
              "Ignore it and continue CPR only",
              "Remove pads if the casualty moves",
            ],
            correctAnswer: 0,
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
              "When fully alert and walking",
              "During severe choking while conscious",
              "When not breathing normally",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.3-2",
            question: "Which casualty may still need recovery position despite injury?",
            options: [
              "A casualty walking normally",
              "A casualty whose airway is at risk from fluids",
              "A casualty who is eating and drinking",
              "A fully alert casualty with a bruise",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.3-3",
            question: "An infant or child with lowered response, normal breathing and no need for CPR should usually be:",
            options: [
              "Given food",
              "Started on CPR",
              "Sat upright unsupported",
              "Placed in the recovery position",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-3.3-4",
            question: "Why might an injured infant or child be placed in the recovery position?",
            options: [
              "To stop all bleeding",
              "To wake them up faster",
              "To avoid calling 999/112",
              "If the airway is at risk or the first aider needs to leave to get help",
            ],
            correctAnswer: 3,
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
              "To maintain a stable, open, draining airway",
              "To reduce swelling",
              "To make the casualty sleep",
              "To avoid monitoring breathing",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.4-2",
            question: "For an infant, placing into the recovery position may include:",
            options: [
              "Sitting the infant upright unsupported",
              "Holding the infant in a position that maintains an open, draining airway",
              "Leaving the infant in a buggy",
              "Lying the infant flat on their back without checks",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
              "Only if they wake up",
              "Only when parents arrive",
              "Onto the opposite side every 30 minutes",
              "Every 5 minutes",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-3.4-4",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
              "No further checks are needed after positioning",
              "Breathing checks are only needed every hour",
              "Monitoring is only for children, not infants",
              "Airway and breathing should be continually monitored",
            ],
            correctAnswer: 3,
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
              "To help the casualty sleep",
              "To reduce bruising",
              "To avoid moving them again",
              "To identify cardiac arrest immediately if it occurs",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-3.5-2",
            question: "What should the paediatric first aider continually check?",
            options: [
              "Normal breathing",
              "Weight",
              "Appetite",
              "Hair colour",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.5-3",
            question: "If an infant or child in the recovery position stops breathing normally, the first aider should:",
            options: [
              "Continue to monitor",
              "Place on their front",
              "Reassess and start CPR as appropriate",
              "Give water",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
              "Avoid contacting emergency services",
              "Detect deterioration quickly",
              "Complete paperwork",
              "Reassure bystanders only",
            ],
            correctAnswer: 1,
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
              "Time started and duration",
              "Eye colour",
              "Favourite food",
              "School year",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
              "Sit the casualty up at once",
              "Leave them alone",
              "Open the airway and check breathing",
              "Offer food immediately",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
              "Preventing all movement by holding them down",
              "Putting fingers in the mouth",
              "Giving a drink during the seizure",
              "Determining when to call 999/112",
            ],
            correctAnswer: 3,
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
              "Unable to breathe",
              "Able to cough, cry/speak and breathe",
              "Unconsciousness",
              "Silent distress only",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
              "Sneezing",
              "Unable to cough effectively and unable to speak or cry",
              "Mild throat irritation only",
              "Effective cough and normal speech/cry",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-4.1-3",
            question: "Which of the following may indicate severe choking?",
            options: [
              "Drinking normally",
              "Hiccups after eating",
              "Talking clearly",
              "Visible distress and struggling to breathe",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-4.1-4",
            question: "Which sign may occur in severe choking?",
            options: [
              "Strong effective coughing",
              "Unconsciousness",
              "Playing normally",
              "Normal breathing",
            ],
            correctAnswer: 1,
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
              "Give water",
              "Encourage them to cough",
              "Give abdominal thrusts immediately",
              "Start CPR",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-4.2-2",
            question: "If severe choking is present, what should the first aider give first?",
            options: [
              "A drink",
              "A cold compress",
              "5 rescue breaths",
              "Up to 5 back blows",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-4.2-3",
            question: "If back blows do not clear the obstruction, what may be given next?",
            options: [
              "Food to swallow",
              "Up to 5 abdominal thrusts (or chest thrusts for infants)",
              "A nose clip",
              "Blind finger sweeps",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-4.2-4",
            question: "If the infant or child becomes unconscious during choking, the first aider should:",
            options: [
              "Call 999/112 when required and start CPR",
              "Sit them upright",
              "Wait for recovery",
              "Continue back blows only",
            ],
            correctAnswer: 0,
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
              "Blood spurts in time with the heartbeat and may be under pressure",
              "Blood is dry around the wound",
              "Blood trickles slowly",
              "No visible bleeding",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-5.1-2",
            question: "Why is severe arterial bleeding life-threatening?",
            options: [
              "It always bruises badly",
              "It always stops quickly",
              "Rapid blood loss can occur",
              "It is always painful",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
              "Blood trickles from a graze",
              "Blood dries instantly",
              "Blood spurts with the heartbeat only",
              "Blood flows profusely from the wound",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
              "It always needs a tourniquet",
              "Blood trickles and is not normally life-threatening",
              "It is usually life-threatening",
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
              "Reusing dressings",
              "Aseptic technique where possible",
              "Bare hands on the wound",
              "Ignoring contamination",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-5.2-2",
            question: "Which action is appropriate when managing paediatric external bleeding?",
            options: [
              "Sit or lay the casualty and examine the wound",
              "Give food first",
              "Delay treatment until records are completed",
              "Make them stand and walk",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
              "Leave the wound uncovered",
              "Apply heat before pressure",
              "Apply direct pressure onto (or into) the wound and dress it",
              "Massage around the wound",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-5.2-4",
            question: "Which may be included in catastrophic bleeding treatment?",
            options: [
              "Wound packing or tourniquet application",
              "Elevation only",
              "Plaster only",
              "Ice pack only",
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
              "Reduced pulse rate",
              "Slow deep breathing",
              "Pale, clammy skin",
              "Warm flushed skin",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-6.1-2",
            question: "Which breathing pattern may suggest shock?",
            options: [
              "Hiccups",
              "Yawning",
              "Slow breathing during sleep",
              "Fast, shallow breathing",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
              "Rise in pulse rate",
              "Pulse always drops",
              "Pulse becomes normal immediately",
              "No pulse change ever",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.1-4",
            question: "Which symptom may indicate shock when upright?",
            options: [
              "Earache",
              "Toothache",
              "Sneezing",
              "Dizziness or passing out when sitting or standing",
            ],
            correctAnswer: 3,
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
              "Encourage walking",
              "Apply heat directly to skin",
              "Give food and drink immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
              "Giving alcohol",
              "Sitting upright in all cases",
              "Correct casualty positioning and keeping them warm",
              "Delaying help",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-6.2-3",
            question: "What emergency action may be required for a child or infant in shock?",
            options: [
              "Call school office only",
              "Call 111 instead of 999/112 in all cases",
              "Call 999/112",
              "Wait an hour",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-6.2-4",
            question: "Which combination best matches first aid for hypovolaemic shock?",
            options: [
              "Ignore bleeding and observe",
              "Give water, sit upright, monitor only",
              "Encourage movement, cool casualty, delay help",
              "Treat cause, position casualty, keep warm, call 999/112",
            ],
            correctAnswer: 3,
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
              "Ignoring if the skin is broken",
              "Abdominal thrusts",
              "Heat and massage",
              "Irrigation, dressing and seeking medical advice",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-7.1-2",
            question: "What may be included in first aid for a sting?",
            options: [
              "Ignoring allergy symptoms",
              "Scraping off the sting and applying an ice pack",
              "Covering tightly with a hot dressing",
              "Squeezing the sting repeatedly",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-7.1-3",
            question: "If a sting is in the mouth, first aid may include:",
            options: [
              "Lying flat immediately and sleeping",
              "Giving hot drinks",
              "Giving sips of cold water and monitoring for allergic reaction",
              "Scraping the tongue with a spoon",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-7.1-4",
            question: "Which advice is appropriate for a nosebleed in a child?",
            options: [
              "Blow the nose repeatedly",
              "Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
              "Head back, lie flat, swallow blood",
              "Put tissue high into nose and tilt head back",
            ],
            correctAnswer: 1,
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
              "30:2",
              "10:1",
              "20:2",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-extra-2",
            question: "Which statement is correct for choking first aid in infants?",
            options: [
              "Skip back blows",
              "Give only rescue breaths",
              "Use abdominal thrusts instead of chest thrusts",
              "Use chest thrusts rather than abdominal thrusts",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-a-extra-3",
            question: "For a bump or bruise in a child, appropriate first aid may include:",
            options: [
              "A cold compress for 10 minutes",
              "Cutting the skin to release pressure",
              "Tight bandaging for one hour",
              "Applying heat immediately",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-extra-4",
            question: "For a small splinter in a child (visible and easy to remove), the correct sequence is:",
            options: [
              "Cut skin with scissors, remove, bandage",
              "Cover and ignore",
              "Clean area, remove with tweezers, dress",
              "Squeeze hard, leave open, monitor",
            ],
            correctAnswer: 2,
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
              "Sneezing",
              "Earache",
              "Deformity",
              "Hiccups",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-1.1-2",
            question: "Which finding may suggest a sprain or strain?",
            options: [
              "Swelling or bruising",
              "Slurred speech",
              "Rash",
              "Wheezing",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-1.1-3",
            question: "Which term describes a grating sensation that may be present with a bone injury?",
            options: [
              "Anaphylaxis",
              "Pallor",
              "Crepitus",
              "Cyanosis",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-1.1-4",
            question: "Which combination best supports suspicion of a fracture/dislocation?",
            options: [
              "Wheeze, cough, chest tightness",
              "Nausea, diarrhoea, cramps",
              "Pain, loss of power, unnatural movement",
              "Itching, rash, sneezing",
            ],
            correctAnswer: 2,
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
              "Apply heat immediately",
              "Massage the area firmly",
              "Encourage movement to test the joint",
              "Immobilise the injury",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-1.2-2",
            question: "Which may be appropriate for a suspected fracture or dislocation?",
            options: [
              "Ask the casualty to stretch it",
              "Ignore it if the child stops crying",
              "Give food and monitor only",
              "Call 999/112 or arrange transport to hospital",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-1.2-3",
            question: "Which set of actions matches sprain/strain first aid in the indicative content?",
            options: [
              "Cooling, Splinting, CPR, Elevation",
              "Heat, Massage, Exercise, Elevation",
              "Rest, Aspirin, Heat, Stretching",
              "Rest, Ice, Compression/comfortable support, Elevation",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-1.2-4",
            question: "Which is appropriate first aid for a suspected sprain or strain?",
            options: [
              "Immediate deep massage",
              "Tight tourniquet application",
              "Vigorous movement to prevent stiffness",
              "Rest and ice with comfortable support and elevation",
            ],
            correctAnswer: 3,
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
              "Pelvic sling",
              "Head sling",
              "Support sling",
              "Elevated sling",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-1.3-2",
            question: "Which sling is commonly used to raise and support an upper limb injury?",
            options: [
              "Collar only",
              "Support sling",
              "Elevated sling",
              "Compression wrap",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-1.3-3",
            question: "What must be demonstrated for this criterion?",
            options: [
              "Elevated sling only",
              "Support sling only",
              "Both a support sling and an elevated sling",
              "A sling and a tourniquet",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-1.3-4",
            question: "When applying a sling, the first aider should check:",
            options: [
              "The sling is tied as tightly as possible",
              "Circulation to the fingers remains adequate",
              "The casualty cannot move fingers at all",
              "The hand is hidden completely",
            ],
            correctAnswer: 1,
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
              "Shoe size",
              "Mechanism of injury",
              "Handwriting",
              "Favourite food",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-2.1-2",
            question: "Recognition of suspected head injury may include checking:",
            options: [
              "Medication only",
              "Signs and symptoms and conscious levels",
              "Hair colour",
              "Last meal only",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-2.1-3",
            question: "Which may indicate a suspected spinal injury?",
            options: [
              "Mild rash on the arm",
              "Hiccuping",
              "Pain or tenderness in the neck or back",
              "Nosebleed only",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-2.1-4",
            question: "The learner is not expected to differentiate between which head injury conditions?",
            options: [
              "Sprain and strain",
              "Concussion, compression and skull fracture",
              "Asthma and anaphylaxis",
              "Stroke and seizure",
            ],
            correctAnswer: 1,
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
              "Applying heat",
              "Encouraging running",
              "Giving food and drink",
              "Determining when to call 999/112",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-2.2-2",
            question: "Which may be included in head injury first aid?",
            options: [
              "Forcing the casualty to stand",
              "Ignoring response levels if talking",
              "Maintaining airway and breathing",
              "Massaging the scalp",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-2.2-3",
            question: "Why should response levels be monitored in a head injury casualty?",
            options: [
              "To avoid calling 999/112",
              "To identify deterioration",
              "To decide appetite",
              "To test memory for schoolwork",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-2.2-4",
            question: "Head injury first aid may include dealing with:",
            options: [
              "Fluid loss",
              "Minor grazes only",
              "Earwax",
              "Tooth decay",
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
              "Sit the casualty upright quickly",
              "Massage the neck",
              "Twist the neck to check movement",
              "Keep the head and neck in-line",
            ],
            correctAnswer: 3,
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
              "Leaving the airway unmanaged",
              "Sitting the casualty up",
              "A safe method of recovery position while protecting the spine",
              "Ignoring breathing if movement is painful",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-2.3-4",
            question: "Which statement best matches suspected spinal injury first aid?",
            options: [
              "Recovery position is never used under any circumstances",
              "Spinal alignment always takes priority over breathing",
              "Movement is encouraged to test injury",
              "Airway and breathing are managed while protecting the spine as far as possible",
            ],
            correctAnswer: 3,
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
              "Covering both eyes immediately",
              "Washing it out with clean water",
              "Using tweezers on the eyeball",
              "Rubbing the eye firmly",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-3.1-2",
            question: "When irrigating the eye, why should the water run away from the good eye?",
            options: [
              "To improve vision quickly",
              "To stop tears forming",
              "To make the casualty blink less",
              "To avoid contaminating the unaffected eye",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-3.1-3",
            question: "A foreign body in the ear or nose (for example a marble) should usually be managed by:",
            options: [
              "Pushing it further in to grip it",
              "Transport to hospital for safe removal",
              "Safe removal with a cotton bud",
              "Irrigating the ear/nose with force",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-3.1-4",
            question: "Which statement is correct about foreign bodies in the ear or nose?",
            options: [
              "The child should blow hard repeatedly until it comes out",
              "Hospital removal may be required for safe removal",
              "They should always be removed by the first aider immediately",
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
              "Rubbing the eye to dislodge it",
              "Irrigating until the object falls out",
              "Removing the object with fingers",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-3.2-2",
            question: "Why may the good eye also need to be covered when there is an embedded object?",
            options: [
              "To stop sneezing",
              "To reduce movement of the injured eye",
              "To reduce temperature",
              "To improve hearing",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-3.2-3",
            question: "For a chemical in the eye, first aid may include:",
            options: [
              "Applying ointment first",
              "Irrigation with large volumes of clean water (unless contraindicated)",
              "Waiting for pain to settle",
              "Covering the eye without irrigation",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-3.2-4",
            question: "Which action may be required for serious eye injury (embedded object/chemical)?",
            options: [
              "Call 999/112 or arrange transport to hospital",
              "Ask the child to keep blinking",
              "Use a dry tissue to clean the eye",
              "Give food and observe only",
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
              "Rash and wheeze only",
              "Ear pain and sore throat",
              "Slow onset over weeks with dry skin",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-4.1-2",
            question: "Which signs may indicate an asthma attack?",
            options: [
              "Deformity and crepitus",
              "Wheezy breathing and difficulty speaking",
              "Slurred speech and facial droop only",
              "Nosebleed and bruising",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-4.1-3",
            question: "Which may suggest an allergic reaction (not necessarily anaphylaxis)?",
            options: [
              "Crushing chest pain",
              "Bone deformity",
              "Red, itchy, raised rash (hives) and swelling",
              "Severe back pain",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-4.1-4",
            question: "Which sign is specifically associated with meningitis in infants?",
            options: [
              "Blue fingernails only after running",
              "Crepitus in the arm",
              "Swollen ankle",
              "Tense or bulging soft spot on the head",
            ],
            correctAnswer: 3,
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
              "Giving insulin",
              "Forcing exercise",
              "Giving 10g of glucose",
              "Withholding all food and drink",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-4.2-2",
            question: "First aid for an asthma attack may include:",
            options: [
              "Giving food",
              "Assisting with a reliever inhaler and spacer, and calming/reassuring",
              "Lying flat immediately in all cases",
              "Applying a sling",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-4.2-3",
            question: "First aid for an allergic reaction may include:",
            options: [
              "Encouraging vigorous exercise",
              "Ignoring mild symptoms",
              "Moving the casualty away from the trigger and monitoring for anaphylaxis",
              "Giving aspirin",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-4.2-4",
            question: "Which action is appropriate for suspected meningitis or febrile convulsion concerns?",
            options: [
              "Call 999/112 when indicated and monitor airway/breathing",
              "Cool aggressively with ice baths",
              "Give food during a seizure",
              "Delay help until a rash appears",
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
              "Raised itchy rash",
              "Wheezing only",
              "Shivering followed by increasing stiffness as cooling worsens",
              "Hot dry flushed skin with no sweating",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-5.1-2",
            question: "Which may indicate heat exhaustion?",
            options: [
              "Bulging fontanelle",
              "Pale, sweaty skin with nausea or vomiting",
              "Cold rigid limbs and severe shivering only",
              "Deformity and crepitus",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-5.1-3",
            question: "Which sign is more suggestive of heat stroke than heat exhaustion?",
            options: [
              "Small bruise",
              "Runny nose",
              "Hot, dry, flushed skin with no sweating",
              "Mild sweating after exercise",
            ],
            correctAnswer: 2,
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
              "Cooling with cold water",
              "Rubbing the skin vigorously",
              "Giving alcohol",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-5.2-2",
            question: "Which may be included in hypothermia first aid?",
            options: [
              "Covering the head and maintaining airway and breathing",
              "Forcing exercise",
              "Applying ice packs",
              "Leaving the casualty exposed to fresh air",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-5.2-3",
            question: "First aid for heat exhaustion may include:",
            options: [
              "Wrapping in blankets",
              "Moving to a cool shaded area and rehydrating with water/ORS",
              "Encouraging running to cool down",
              "Giving hot drinks",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-5.2-4",
            question: "What is a key action for suspected heat stroke?",
            options: [
              "Give a warm drink and observe",
              "Keep the casualty in the heat source",
              "Call 999/112 and start rapid cooling using the fastest method possible",
              "Delay cooling until ambulance arrives",
            ],
            correctAnswer: 2,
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
              "Start CPR immediately regardless of danger",
              "Touch the casualty quickly to assess response",
              "Pour water over the source",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.1-2",
            question: "What should be done before approaching a casualty involved in an electrical incident?",
            options: [
              "Ask the casualty to stand up",
              "Move the casualty by hand",
              "Take safe steps to isolate the power",
              "Apply a burn dressing first",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-6.1-3",
            question: "When is it safe to approach the casualty after an electrical incident?",
            options: [
              "Only once the scene is safe",
              "As soon as they stop moving",
              "After calling 111 only",
              "Immediately if a parent is present",
            ],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.1-4",
            question: "Which statement best matches safe electrical incident management?",
            options: [
              "Casualty contact comes before scene safety",
              "Scene safety and power isolation come before casualty contact",
              "Metal objects are safest for moving cables",
              "Water is always used to stop electrical danger",
            ],
            correctAnswer: 1,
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
              "Encouraging walking",
              "Giving food immediately",
              "Ignoring burns",
              "Checking airway and breathing",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-6.2-2",
            question: "Which may be required after an electric shock?",
            options: [
              "Heat pack application",
              "A sling only",
              "Nosebleed treatment",
              "Resuscitation",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-6.2-3",
            question: "First aid after electric shock may include treating:",
            options: [
              "Toothache only",
              "Splinters only",
              "Burns and other injuries",
              "Earwax only",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-6.2-4",
            question: "What emergency action may be needed for an electric shock casualty?",
            options: [
              "Call 999/112",
              "Call 111 in all cases instead",
              "Send them back to play",
              "Wait one hour to reassess",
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
              "Hair colour",
              "Burn/scald size",
              "Time of day",
              "Favourite drink",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-7.1-2",
            question: "Which combination is relevant when assessing burn severity?",
            options: [
              "Job title, postcode and height",
              "Cause, depth and location",
              "Time since last meal only",
              "Appetite, handwriting and shoe size",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-7.1-3",
            question: "Why is the casualty’s age relevant in burn/scald assessment?",
            options: [
              "It only matters in adults",
              "It is unrelated to treatment decisions",
              "It can affect severity and risk assessment",
              "It is only for paperwork",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-7.1-4",
            question: "Which list matches the indicative content for burn/scald severity recognition?",
            options: [
              "Colour, mood, appetite, height, weight",
              "Cause, age, size, depth, location",
              "Speech, pulse, blood group, diet, school year",
              "Time, day, weather, season, clothing",
            ],
            correctAnswer: 1,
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
              "30 seconds",
              "20 minutes",
              "10 minutes",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-7.2-2",
            question: "During first aid for a burn/scald, what should be removed if possible?",
            options: [
              "Stuck clothing only",
              "Jewellery and loose clothing",
              "Dressings already applied",
              "Blisters",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-7.2-3",
            question: "First aid for a chemical burn may include:",
            options: [
              "Applying ointment immediately",
              "Covering tightly before irrigation",
              "Neutralising with another chemical",
              "Brushing away dry/powder chemicals and irrigating with copious water (unless contraindicated)",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-7.2-4",
            question: "For an electrical burn, first aid may include:",
            options: [
              "Ensuring safe approach, checking DRABC, and cooling burns",
              "Touching the casualty before power is isolated",
              "Applying heat packs to burns",
              "Ignoring airway and breathing",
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
              "Thinking about it",
              "Hearing about it",
              "Seeing the substance",
              "Ingested (swallowed)",
            ],
            correctAnswer: 3,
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
              "Injected",
              "Inhaled",
              "Ingested",
              "Absorbed",
            ],
            correctAnswer: 3,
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
              "Force the casualty to vomit",
              "Leave the casualty alone",
              "Ensure your own safety",
              "Give food immediately",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-8.2-2",
            question: "For corrosive poison on the skin, first aid may include:",
            options: [
              "Applying ointment first",
              "Diluting and washing away with water",
              "Scrubbing the skin firmly",
              "Covering with dry dressing only",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-8.2-3",
            question: "For swallowed corrosive poison, and if sufficiently responsive, first aid may include:",
            options: [
              "Inducing vomiting",
              "Lying flat with no monitoring",
              "Giving fizzy drinks",
              "Rinsing the mouth and giving frequent sips of milk or water",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-8.2-4",
            question: "Which may be included in poisoning first aid?",
            options: [
              "Give an unknown antidote",
              "Call 999/112, protect airway/breathing, and resuscitate if necessary using PPE/barrier devices",
              "Delay help until the exact poison is confirmed",
              "Encourage exercise",
            ],
            correctAnswer: 1,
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
              "Small cut",
              "Swelling of the tongue, lips or throat",
              "Bruise on the shin",
              "Earache",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-9.1-2",
            question: "Which breathing problem may suggest anaphylaxis?",
            options: [
              "Hiccups after food",
              "Quiet sleep breathing",
              "Difficult, wheezy breathing or tight chest",
              "Sneezing only",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-9.1-3",
            question: "Which circulation signs may occur in anaphylaxis?",
            options: [
              "Ear pain and dizziness only",
              "Warm dry skin and slow pulse",
              "Local swelling only",
              "Pale, cold clammy skin and fast pulse",
            ],
            correctAnswer: 3,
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
              "Give food and drink",
              "Encourage walking",
              "Call 999/112",
              "Wait to see if symptoms settle fully",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-9.2-2",
            question: "First aid for anaphylaxis may include:",
            options: [
              "Giving milk",
              "Assisting the casualty to use their adrenaline auto-injector",
              "Applying a sling",
              "Giving aspirin",
            ],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-9.2-3",
            question: "Which is included in first aid for anaphylaxis?",
            options: [
              "Cooling the casualty with ice only",
              "Delaying emergency help",
              "Tight bandaging of both legs",
              "Correct casualty positioning",
            ],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-9.2-4",
            question: "If the casualty becomes unresponsive and is not breathing normally, the first aider should:",
            options: [
              "Sit them upright unsupported",
              "Begin resuscitation as required",
              "Give a drink",
              "Wait for the auto-injector to work",
            ],
            correctAnswer: 1,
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
              "A syringe and water",
              "A training device",
              "A pen torch",
            ],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-9.3-2",
            question: "Why should a live auto-injector not be used for demonstration?",
            options: [
              "Live devices cannot be held safely",
              "The assessment requires a training device only",
              "Live devices do not contain adrenaline",
              "Training devices are stronger",
            ],
            correctAnswer: 1,
          },
        ],
      },
    ],
  },
  "citb": {
    operatives: [
        {
          ac: "1",
          questions: [
            {
              id: "ops-1",
              question: "What does CSCS stand for?",
              options: [
              "Construction Skills Certification Scheme",
              "Construction Safety Compliance Standard",
              "Certified Site Construction Scheme",
              "Construction Sector Card System",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-51",
              question: "What does the term \'hazard\' mean?",
              options: [
              "Something that is likely to happen",
              "Something with the potential to cause harm",
              "A safe working practice",
              "A type of PPE",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-101",
              question: "What is the correct procedure for reporting a near miss?",
              options: [
              "Tell your friends after work",
              "Report it through the site\'s near miss reporting system",
              "Only report it if someone was hurt",
              "Ignore it as no one was injured",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-151",
              question: "What is the primary purpose of safety netting below work at height?",
              options: [
              "To catch tools",
              "To arrest a fall and reduce injury",
              "To provide shade",
              "To prevent dust spreading",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-201",
              question: "Who is responsible for looking after your own health and safety on site?",
              options: [
              "Only the site manager",
              "Only the principal contractor",
              "You and your employer",
              "Only the health and safety adviser",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-251",
              question: "How can wet cutting help reduce health risk?",
              options: [
              "It sharpens the blade",
              "It suppresses airborne dust",
              "It makes noise louder",
              "It increases speed only",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "2",
          questions: [
            {
              id: "ops-2",
              question: "What colour is the CSCS card for a trained operative?",
              options: [
              "Red",
              "Blue",
              "Gold",
              "Green",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-52",
              question: "What is the purpose of a safety data sheet (SDS)?",
              options: [
              "To advertise products",
              "To provide information on the hazards and safe handling of a substance",
              "To list the price of chemicals",
              "To record training",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-102",
              question: "What action should be taken if you see a gas leak on site?",
              options: [
              "Light a match to check",
              "Do not create sparks, evacuate the area and report it immediately",
              "Block the pipe with a rag",
              "Continue working upwind",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-152",
              question: "What should you do if your safety boots are damaged?",
              options: [
              "Repair them with glue",
              "Report it and get them replaced",
              "Wear trainers instead",
              "Continue wearing them",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-202",
              question: "What should you do if you are asked to carry out a task you have not been trained to do?",
              options: [
              "Get on with it carefully",
              "Ask for instruction, training or supervision",
              "Watch someone else once and begin",
              "Refuse and leave site immediately",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-252",
              question: "Why are health surveillance programmes used?",
              options: [
              "To check attendance",
              "To detect early signs of work-related ill health",
              "To replace training",
              "To monitor wages",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "3",
          questions: [
            {
              id: "ops-3",
              question: "Before starting work on site, what must you ensure?",
              options: [
              "That you have your own tools",
              "That you have received a site-specific induction",
              "That you have a mobile phone",
              "That you know the nearest shop",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-53",
              question: "What should happen during a site induction?",
              options: [
              "You should be shown where to park",
              "You should be told about site hazards, rules and emergency procedures",
              "You should receive a free lunch",
              "You should sign a contract",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-103",
              question: "What is the main purpose of a construction site welfare facility?",
              options: [
              "To store tools",
              "To provide toilets, washing, eating and rest areas for workers",
              "To hold meetings",
              "To display safety notices",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-153",
              question: "What is the purpose of a mobile tower scaffold?",
              options: [
              "To store materials at height",
              "To provide a safe platform for working at height that can be repositioned",
              "To support formwork",
              "To act as a permanent structure",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-203",
              question: "Why are site induction briefings important?",
              options: [
              "They replace all future training",
              "They explain site rules, risks and emergency arrangements",
              "They are only for visitors",
              "They are mainly to issue PPE",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-253",
              question: "What is dermatitis?",
              options: [
              "A hearing problem",
              "A skin condition that can be caused by contact with irritants or allergens",
              "A bone fracture",
              "A type of scaffold",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "4",
          questions: [
            {
              id: "ops-4",
              question: "What is the main purpose of a risk assessment?",
              options: [
              "To identify hazards and evaluate the risks",
              "To find someone to blame if things go wrong",
              "To increase the workload on supervisors",
              "To comply with insurance requirements only",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-54",
              question: "What is the purpose of guardrails on scaffolding?",
              options: [
              "To hang tools from",
              "To prevent falls from the working platform",
              "To support the scaffold boards",
              "To provide shade",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-104",
              question: "What does a red circle with a diagonal line through it mean on a safety sign?",
              options: [
              "Warning",
              "Mandatory",
              "Something is prohibited",
              "Safe condition",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-154",
              question: "What must be done before a mobile tower scaffold is moved?",
              options: [
              "Nothing special",
              "Remove people and loose materials, unlock wheels, and check the route is clear",
              "Add extra boards",
              "Increase the height",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-204",
              question: "What is the main purpose of a method statement?",
              options: [
              "To record wages",
              "To explain how work will be carried out safely",
              "To list holidays",
              "To replace accident reporting",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-254",
              question: "Which item helps reduce skin exposure to wet cement?",
              options: [
              "Sunglasses",
              "Suitable gloves and good washing facilities",
              "Ear defenders",
              "A hi-vis vest",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "5",
          questions: [
            {
              id: "ops-5",
              question: "Which of the following is a health hazard commonly found on construction sites?",
              options: [
              "Loud music",
              "Dust from cutting materials",
              "Bright sunlight",
              "Cold weather",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-55",
              question: "What type of hazard is silica dust?",
              options: [
              "A physical hazard",
              "A health hazard that can cause lung disease",
              "A fire hazard",
              "An environmental hazard only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-105",
              question: "What is the main purpose of wearing high-visibility clothing?",
              options: [
              "To look smart",
              "To make you easily seen by drivers and plant operators",
              "To keep warm",
              "To identify your company",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-155",
              question: "What is the purpose of a site waste management plan?",
              options: [
              "To increase waste",
              "To plan how waste will be reduced, reused, recycled and disposed of",
              "To hire a skip",
              "To burn waste on site",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-205",
              question: "What does a risk assessment identify?",
              options: [
              "Only who is in charge",
              "Hazards, who may be harmed, and controls",
              "The site opening times",
              "Only damaged tools",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-255",
              question: "If a worker feels dizzy when using a substance, what should happen?",
              options: [
              "Carry on slowly",
              "Stop work and report it immediately",
              "Finish the container first",
              "Move closer to the source",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "6",
          questions: [
            {
              id: "ops-6",
              question: "What should you do if you discover a hazard on site?",
              options: [
              "Ignore it if it does not affect you",
              "Report it to your supervisor immediately",
              "Wait until the end of your shift to report it",
              "Fix it yourself without telling anyone",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-56",
              question: "Who should carry out a risk assessment?",
              options: [
              "Only the health and safety officer",
              "A competent person",
              "The newest worker on site",
              "The client",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-106",
              question: "What should you do if you find a needle or syringe on site?",
              options: [
              "Pick it up with gloves",
              "Do not touch it and report it to your supervisor for safe removal",
              "Put it in the general waste bin",
              "Kick it out of the way",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-156",
              question: "What is the danger of using a damaged grinding disc?",
              options: [
              "It works slower",
              "It can shatter and cause serious injury",
              "It makes more noise",
              "It uses more electricity",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-206",
              question: "If you notice a serious hazard that nobody else has seen, what should you do first?",
              options: [
              "Ignore it if you are busy",
              "Report it immediately to a supervisor",
              "Wait until the end of the shift",
              "Post about it in the group chat",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-256",
              question: "Why should containers be labelled correctly?",
              options: [
              "To look professional",
              "So people know the hazards and safe handling requirements",
              "To make them heavier",
              "To reduce storage costs",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "7",
          questions: [
            {
              id: "ops-7",
              question: "What does PPE stand for?",
              options: [
              "Personal Protective Equipment",
              "Personal Prevention Equipment",
              "Protective Positioning Equipment",
              "Primary Protection Essentials",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-57",
              question: "What is the correct procedure if you find an unattended bag on site?",
              options: [
              "Open it to check the contents",
              "Do not touch it and report it to the site manager",
              "Move it to a safe place",
              "Throw it in the skip",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-107",
              question: "What is the purpose of a wind speed indicator (anemometer) on a crane?",
              options: [
              "To measure temperature",
              "To monitor wind speed and determine if it is safe to continue lifting",
              "To check air quality",
              "To predict rain",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-157",
              question: "What RPM should a grinding disc be rated for compared to the grinder?",
              options: [
              "Lower than the grinder",
              "Equal to or higher than the grinder\'s maximum speed",
              "It does not matter",
              "Exactly double",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-207",
              question: "Why must walkways be kept clear?",
              options: [
              "To make the site look tidy only",
              "To reduce slips, trips and blocked escape routes",
              "To save space for materials",
              "To avoid repainting lines",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-257",
              question: "What is the main danger of asbestos if disturbed?",
              options: [
              "It becomes slippery",
              "Fibres can be inhaled and cause serious disease",
              "It explodes",
              "It removes paint",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "8",
          questions: [
            {
              id: "ops-8",
              question: "When should PPE be used on a construction site?",
              options: [
              "Only when you feel like it",
              "As a last resort after other controls have been considered",
              "Only on Mondays",
              "Only when the client is visiting",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-58",
              question: "What does the blue and white mandatory sign with an ear symbol mean?",
              options: [
              "No loud music",
              "Hearing protection must be worn",
              "Ear plugs are available",
              "Sound recording in progress",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-108",
              question: "When working near a road, what additional precaution should be taken?",
              options: [
              "Wear dark clothing",
              "Use barriers, signs and high-visibility clothing to warn traffic",
              "Work only at night",
              "Park vehicles on the road",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-158",
              question: "What is the danger of petrol vapour in an enclosed space?",
              options: [
              "It smells bad",
              "It can form an explosive mixture with air",
              "It causes headaches only",
              "It stains clothing",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-208",
              question: "When should you sign in and out of site?",
              options: [
              "Only on your first day",
              "Only when an inspector visits",
              "Every time you enter and leave",
              "Only if you work nights",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-258",
              question: "If you suspect a material contains asbestos and it is damaged, what should you do?",
              options: [
              "Sweep it up",
              "Stop work and report it immediately",
              "Take a sample home",
              "Cover it with sawdust",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "9",
          questions: [
            {
              id: "ops-9",
              question: "What is the minimum age for operating heavy plant machinery on a construction site?",
              options: [
              "16",
              "17",
              "18",
              "21",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-59",
              question: "What is the safe way to carry a long piece of timber?",
              options: [
              "Over one shoulder pointing upwards",
              "At waist height with the front end slightly raised",
              "Dragging it along the ground",
              "Balanced on your head",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-109",
              question: "What should you check before connecting to a temporary electrical supply?",
              options: [
              "The colour of the cable",
              "That it is safe, rated correctly and protected by an RCD",
              "How long the cable is",
              "Who installed it",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-159",
              question: "What should you never do near LPG cylinders?",
              options: [
              "Store them upright",
              "Use a naked flame or smoke near them",
              "Chain them securely",
              "Store them outside",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-209",
              question: "What is the safest action if a fire alarm sounds?",
              options: [
              "Finish the task first",
              "Leave by the nearest safe route to the assembly point",
              "Look for the fire",
              "Wait for a text message",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-259",
              question: "What is fatigue most likely to increase?",
              options: [
              "Concentration and alertness",
              "Errors and accidents",
              "Fitness",
              "Tool life",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "10",
          questions: [
            {
              id: "ops-10",
              question: "Which sign shape indicates a mandatory action?",
              options: [
              "Triangle",
              "Circle with a blue background",
              "Square",
              "Diamond",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-60",
              question: "When must a scaffold be inspected?",
              options: [
              "Only when it is first erected",
              "Before first use, after alteration, after bad weather, and at least every 7 days",
              "Once a month",
              "Only after an accident",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-110",
              question: "What is the main risk of working in wet conditions on site?",
              options: [
              "Getting cold",
              "Increased risk of slips, electrical faults and unstable ground",
              "Tools getting dirty",
              "Poor visibility only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-160",
              question: "What is the purpose of anti-vibration gloves?",
              options: [
              "To keep hands warm",
              "To reduce the transmission of vibration from tools to hands",
              "To improve grip",
              "To protect from cuts",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-210",
              question: "What colour are mandatory signs usually shown in?",
              options: [
              "Red",
              "Blue",
              "Yellow",
              "Green",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-260",
              question: "Why is good ventilation important when using products that give off fumes?",
              options: [
              "It dries concrete faster",
              "It helps remove harmful airborne contaminants",
              "It keeps radios working",
              "It replaces eye protection",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "11",
          questions: [
            {
              id: "ops-11",
              question: "What colour is a prohibition sign?",
              options: [
              "Blue",
              "Green",
              "Red",
              "Yellow",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-61",
              question: "What is the main cause of fatal accidents in construction?",
              options: [
              "Electrocution",
              "Falls from height",
              "Being hit by vehicles",
              "Fire",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-111",
              question: "What is the correct action if a scaffold tag shows it is incomplete?",
              options: [
              "Use it if it looks OK",
              "Do not use it and report it to the scaffold supervisor",
              "Remove the tag",
              "Add extra boards yourself",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-161",
              question: "When must a forklift truck be inspected?",
              options: [
              "Once a year",
              "Daily before use and periodically by a competent person",
              "Only when it breaks down",
              "Monthly",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-211",
              question: "A yellow triangular sign normally warns of what?",
              options: [
              "A safe condition",
              "A prohibition",
              "A hazard",
              "Fire equipment",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-261",
              question: "What is one effect of excessive sun exposure for outdoor workers?",
              options: [
              "Improved hearing",
              "Skin damage and increased cancer risk",
              "Lower vibration exposure",
              "Better grip",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "12",
          questions: [
            {
              id: "ops-12",
              question: "What does a triangular yellow sign indicate?",
              options: [
              "Safe condition",
              "Mandatory action",
              "Warning of a hazard",
              "Prohibition",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-62",
              question: "What should you do if you are not trained to use a piece of equipment?",
              options: [
              "Have a go anyway",
              "Do not use it and inform your supervisor",
              "Watch someone else use it first",
              "Read the manual quickly",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-112",
              question: "What must be considered when storing flammable liquids on site?",
              options: [
              "Keep them in a warm place",
              "Store in a ventilated, fire-resistant area away from ignition sources",
              "Store next to the generator",
              "Keep them in direct sunlight",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-162",
              question: "What is the main risk of untrained workers operating a forklift?",
              options: [
              "Slow work",
              "Serious injury or death from overturning, collisions or dropped loads",
              "Fuel wastage",
              "Tyre damage",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-212",
              question: "What is the main purpose of a permit-to-work?",
              options: [
              "To authorise higher wages",
              "To control high-risk work",
              "To book annual leave",
              "To order materials",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-262",
              question: "What should you use first to clean skin contaminated with chemicals?",
              options: [
              "A harsh solvent",
              "The recommended cleaning method and plenty of water if appropriate",
              "Thinners",
              "Dry cement",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "13",
          questions: [
            {
              id: "ops-13",
              question: "What should you do if a fire alarm sounds on site?",
              options: [
              "Continue working until told to stop",
              "Leave by the nearest safe exit and go to the assembly point",
              "Call the fire brigade yourself",
              "Hide under your workbench",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-63",
              question: "What is the purpose of a toe board on scaffolding?",
              options: [
              "To wipe your feet on",
              "To prevent materials falling from the platform edge",
              "To mark the edge of the scaffold",
              "To support the guardrail",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-113",
              question: "What is dermatitis?",
              options: [
              "A type of fracture",
              "Inflammation of the skin often caused by contact with irritants",
              "A breathing problem",
              "A type of infection",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-163",
              question: "What does the acronym HAVS stand for?",
              options: [
              "Hazardous Area Ventilation System",
              "Hand-Arm Vibration Syndrome",
              "Health And Vibration Survey",
              "High Altitude Vertical Safety",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-213",
              question: "Who should be told about a near miss?",
              options: [
              "Nobody, because no one was hurt",
              "Your supervisor or the person in charge",
              "Only the injured person",
              "Only the client",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-263",
              question: "Why should workers wash hands before smoking, eating or drinking?",
              options: [
              "To keep gloves clean",
              "To avoid swallowing harmful substances",
              "To speed up breaks",
              "To reduce paperwork",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "14",
          questions: [
            {
              id: "ops-14",
              question: "What type of fire extinguisher should NOT be used on electrical fires?",
              options: [
              "CO2",
              "Dry powder",
              "Water",
              "Foam",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-64",
              question: "Which health condition can result from long-term exposure to vibrating tools?",
              options: [
              "Colour blindness",
              "White finger (HAVS)",
              "Hearing loss",
              "Skin cancer",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-114",
              question: "How can occupational dermatitis be prevented?",
              options: [
              "By wearing a hard hat",
              "By using barrier cream, wearing appropriate gloves and good hygiene",
              "By working shorter hours",
              "By avoiding sunlight",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-164",
              question: "How can HAVS be prevented?",
              options: [
              "By wearing ear plugs",
              "By limiting exposure time, using low-vibration tools and taking breaks",
              "By wearing safety glasses",
              "It cannot be prevented",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-214",
              question: "What is the best way to reduce trip hazards from trailing leads?",
              options: [
              "Tape them anywhere",
              "Route them safely or use cable covers",
              "Step over them carefully",
              "Cover them with rubbish",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-264",
              question: "What is the purpose of COSHH information?",
              options: [
              "To record vehicle mileage",
              "To explain hazards from substances and how to control them",
              "To book training",
              "To mark attendance",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "15",
          questions: [
            {
              id: "ops-15",
              question: "What is the safe working load (SWL) of equipment?",
              options: [
              "The heaviest weight it has ever lifted",
              "The maximum load it can safely handle",
              "The weight of the equipment itself",
              "The average load it handles daily",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-65",
              question: "What should be done with out-of-date PPE?",
              options: [
              "Continue using it",
              "Remove it from use and replace it",
              "Give it to someone else",
              "Use it for emergencies only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-115",
              question: "What is the maximum height you can work from a stepladder?",
              options: [
              "Any height",
              "A short duration task at a height where you can maintain three points of contact",
              "10 metres",
              "5 metres",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-165",
              question: "What type of health surveillance might be needed for workers exposed to noise?",
              options: [
              "Eye tests",
              "Audiometric testing (hearing tests)",
              "Blood tests",
              "Fitness tests",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-215",
              question: "Why should materials be stored securely?",
              options: [
              "To protect them from rain only",
              "To prevent collapse, trips and falling objects",
              "To make stock checks harder",
              "To avoid signing delivery notes",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-265",
              question: "Which is the best example of reducing noise at source?",
              options: [
              "Working without breaks",
              "Using quieter equipment or acoustic controls",
              "Wearing thicker socks",
              "Moving closer to the machine",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "16",
          questions: [
            {
              id: "ops-16",
              question: "What must you check before using a ladder on site?",
              options: [
              "That it is the right colour",
              "That it is in good condition and at the correct angle",
              "That no one else wants to use it",
              "That it belongs to you",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-66",
              question: "What is the minimum number of fire exits required on a construction site?",
              options: [
              "One",
              "At least two escape routes where possible",
              "Three",
              "None if the site is small",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-116",
              question: "What is the purpose of a cherry picker?",
              options: [
              "To pick fruit",
              "To provide a safe working platform for accessing work at height",
              "To lift heavy materials",
              "To demolish buildings",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-166",
              question: "What is occupational asthma?",
              options: [
              "Asthma from exercise",
              "Asthma caused by breathing in substances at work such as dust, fumes or chemicals",
              "A common cold",
              "An allergy to office work",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-216",
              question: "What should you do before using a site welfare facility after contamination with hazardous material?",
              options: [
              "Use it as normal",
              "Clean up and follow site hygiene controls",
              "Ask a mate to test it",
              "Lock the door",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-266",
              question: "What should you do if your hearing protection does not fit properly?",
              options: [
              "Carry on for one shift",
              "Get suitable replacement before continuing in the noisy area",
              "Wear it around your neck",
              "Use tissue instead",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "17",
          questions: [
            {
              id: "ops-17",
              question: "At what angle should a ladder be placed against a wall?",
              options: [
              "45 degrees",
              "90 degrees",
              "75 degrees",
              "60 degrees",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-67",
              question: "Why should trailing cables be avoided on site?",
              options: [
              "They look untidy",
              "They are a trip hazard and can be damaged",
              "They use too much electricity",
              "They attract rodents",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-117",
              question: "What should be in the first aid box on site?",
              options: [
              "Painkillers and medication",
              "Dressings, bandages, eye pads and guidance leaflet — no medication",
              "Everything needed to treat any injury",
              "Only plasters",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-167",
              question: "What should you do if you develop skin irritation from a substance at work?",
              options: [
              "Ignore it",
              "Report it to your supervisor and seek medical advice",
              "Apply more barrier cream",
              "Wash with hot water",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-217",
              question: "What is the main purpose of site rules?",
              options: [
              "To make work slower",
              "To set consistent standards for safe behaviour",
              "To reduce wages",
              "To replace supervision",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-267",
              question: "What is the main occupational health risk from frequent heavy lifting?",
              options: [
              "Hearing loss",
              "Musculoskeletal injury",
              "Sunburn",
              "Dermatitis",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "18",
          questions: [
            {
              id: "ops-18",
              question: "What is the purpose of an exclusion zone around excavations?",
              options: [
              "To keep the area tidy",
              "To prevent unauthorised persons from falling in",
              "To store materials",
              "To park vehicles",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-68",
              question: "What action should you take if you see someone being electrocuted?",
              options: [
              "Pull them away immediately",
              "Switch off the power supply before approaching",
              "Pour water on them",
              "Shout for help and do nothing",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-118",
              question: "Who should administer first aid on site?",
              options: [
              "Anyone who volunteers",
              "A trained and appointed first aider",
              "The site manager only",
              "The most experienced worker",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-168",
              question: "What is the hierarchy of control for managing risks from hazardous substances?",
              options: [
              "PPE first",
              "Eliminate, substitute, enclose, ventilate, safe systems of work, PPE",
              "Ventilate then eliminate",
              "PPE then training",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-218",
              question: "If your PPE is damaged, what should you do?",
              options: [
              "Carry on for the rest of the day",
              "Stop and get it replaced",
              "Repair it with tape and continue",
              "Only replace it if an inspector sees it",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-268",
              question: "How can job rotation sometimes help health?",
              options: [
              "By increasing dust",
              "By reducing prolonged exposure to one hazard",
              "By removing the need for training",
              "By reducing lighting",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "19",
          questions: [
            {
              id: "ops-19",
              question: "What should you do before digging on a construction site?",
              options: [
              "Start digging immediately",
              "Check for underground services",
              "Ask a colleague to help",
              "Put on extra PPE",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-69",
              question: "What is the purpose of a harness lanyard shock absorber?",
              options: [
              "To make the harness more comfortable",
              "To reduce the impact force on the body during a fall",
              "To extend the reach of the lanyard",
              "To prevent the harness from tangling",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-119",
              question: "What should you do if you discover structural damage to a building on site?",
              options: [
              "Continue working in another area",
              "Stop work, evacuate the area and report it immediately",
              "Try to repair it yourself",
              "Take a photo for social media",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-169",
              question: "What does the \'keep out of reach of children\' warning on a substance indicate?",
              options: [
              "It is a toy",
              "The substance is toxic or harmful",
              "It is a food item",
              "It is safe for adults",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-219",
              question: "What should happen to waste materials on site?",
              options: [
              "Be left until the weekend",
              "Be removed or stored in the correct designated place",
              "Be pushed into corners",
              "Be mixed together to save bins",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-269",
              question: "If you have cuts on your hands, why should you protect them before work with irritants?",
              options: [
              "To keep dirt visible",
              "To reduce the chance of harmful substances entering the skin",
              "To improve grip only",
              "To avoid signing in",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "20",
          questions: [
            {
              id: "ops-20",
              question: "What is a permit to work?",
              options: [
              "A general site pass",
              "A formal document authorising specific high-risk work",
              "A driving licence",
              "A certificate of competence",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-70",
              question: "What should you do before entering a confined space?",
              options: [
              "Take a deep breath",
              "Ensure a permit to work is in place and the atmosphere has been tested",
              "Put on a dust mask",
              "Tell a colleague where you are going",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-120",
              question: "What is the danger of overloading a wheelbarrow?",
              options: [
              "It might break the wheelbarrow",
              "It can cause back injury and loss of control",
              "It is not a danger",
              "It slows you down",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-170",
              question: "What is the main risk of poorly maintained power tools?",
              options: [
              "They look old",
              "They can malfunction causing electric shock, cuts or projectile injuries",
              "They are noisy",
              "They use more power",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-220",
              question: "Why should you know the location of the first-aid kit and first aider?",
              options: [
              "To save induction time",
              "So help can be obtained quickly if someone is injured",
              "To avoid calling an ambulance",
              "So you can treat everyone yourself",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-270",
              question: "Which condition is most strongly linked with respirable silica dust exposure?",
              options: [
              "Tooth decay",
              "Serious lung disease such as silicosis",
              "Hearing loss",
              "Ankle sprain",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "21",
          questions: [
            {
              id: "ops-21",
              question: "What does COSHH stand for?",
              options: [
              "Control of Substances Hazardous to Health",
              "Control of Safety and Health Hazards",
              "Certificate of Site Health and Hygiene",
              "Construction of Safe and Healthy Habitats",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-71",
              question: "What is the purpose of a cable avoidance tool (CAT)?",
              options: [
              "To cut cables safely",
              "To detect buried cables and pipes before excavation",
              "To repair damaged cables",
              "To measure cable length",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-121",
              question: "Why is it important to keep access routes clear on site?",
              options: [
              "For aesthetic reasons",
              "To ensure safe escape routes and prevent trips and falls",
              "To allow deliveries",
              "To make the site look organised",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-171",
              question: "What must be done before carrying out hot work on site?",
              options: [
              "Open all windows",
              "Clear combustible materials, have a fire extinguisher ready and obtain a hot work permit",
              "Wet the floor",
              "Turn off the lights",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-221",
              question: "What does a red circular sign with a diagonal bar mean?",
              options: [
              "Mandatory action",
              "Prohibition",
              "Safe condition",
              "Fire point",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-271",
              question: "What is the safest action if extraction equipment stops working during dusty work?",
              options: [
              "Keep going briefly",
              "Stop and report it so controls are restored",
              "Open your jacket",
              "Work closer to the dust",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "22",
          questions: [
            {
              id: "ops-22",
              question: "Which of the following is a symptom of hand-arm vibration syndrome (HAVS)?",
              options: [
              "Headaches",
              "Tingling and numbness in fingers",
              "Back pain",
              "Hearing loss",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-72",
              question: "What does RPE stand for?",
              options: [
              "Respiratory Protective Equipment",
              "Risk Prevention Equipment",
              "Routine Protective Exercise",
              "Registered Protection Element",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-122",
              question: "What is the purpose of hearing protection zones?",
              options: [
              "To stop people talking",
              "To identify areas where hearing protection must be worn due to high noise levels",
              "To provide quiet areas for phone calls",
              "To test hearing aids",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-172",
              question: "What is a fire watch?",
              options: [
              "Watching a fire burn out",
              "A person who monitors the area during and after hot work for signs of fire",
              "A type of alarm",
              "A fire brigade inspection",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-222",
              question: "Who should use an item of work equipment?",
              options: [
              "Anyone who wants to learn",
              "Only trained and authorised people",
              "Only visitors",
              "Only the youngest worker",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-272",
              question: "Why should health warning symptoms be reported early?",
              options: [
              "To increase paperwork",
              "Early action can prevent permanent harm",
              "To impress supervisors",
              "To avoid inductions",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "23",
          questions: [
            {
              id: "ops-23",
              question: "What is the main risk from working with cement?",
              options: [
              "It is too heavy to carry",
              "It can cause burns and dermatitis",
              "It smells unpleasant",
              "It is too expensive",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-73",
              question: "When should a face-fit test be carried out for RPE?",
              options: [
              "Never",
              "Before first use and when the type of mask changes",
              "Only after an accident",
              "Once a year regardless",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-123",
              question: "At what noise level should hearing protection be made available?",
              options: [
              "70 dB(A)",
              "80 dB(A)",
              "85 dB(A)",
              "90 dB(A)",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-173",
              question: "How long should a fire watch continue after hot work has finished?",
              options: [
              "5 minutes",
              "At least 60 minutes or as specified in the hot work permit",
              "No time at all",
              "Until the next shift",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-223",
              question: "What should you check before starting work in an unfamiliar area?",
              options: [
              "Only where the canteen is",
              "The local hazards, controls and access arrangements",
              "Only mobile signal",
              "Whether paint is dry",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-273",
              question: "Which factor can worsen dehydration risk on site?",
              options: [
              "Cool drinking water",
              "Hot weather and heavy physical work",
              "Taking breaks",
              "Working in shade",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "24",
          questions: [
            {
              id: "ops-24",
              question: "Asbestos is dangerous because it can cause which condition?",
              options: [
              "Broken bones",
              "Mesothelioma and lung disease",
              "Skin rashes only",
              "Eye infections",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-74",
              question: "What is the legal blood alcohol limit for working on a construction site?",
              options: [
              "The same as driving",
              "Zero — alcohol and drugs should not be consumed before or during work",
              "One pint of beer",
              "There is no limit",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-124",
              question: "What should be done with waste plasterboard?",
              options: [
              "Mix it with general waste",
              "Separate it and dispose of it in a dedicated plasterboard skip",
              "Burn it on site",
              "Bury it in the ground",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-174",
              question: "What is the main risk of not securing gas cylinders upright?",
              options: [
              "They take up more space",
              "The valve can be damaged causing a gas leak or rocket effect",
              "They roll away",
              "They look untidy",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-224",
              question: "Why is good lighting important on site?",
              options: [
              "It improves phone camera quality",
              "It helps people spot hazards and work safely",
              "It makes the site warmer",
              "It is only needed for inspectors",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-274",
              question: "What is the purpose of welfare facilities in relation to health?",
              options: [
              "Storage only",
              "To support hygiene, rest and wellbeing",
              "To park small tools",
              "To hold deliveries",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "25",
          questions: [
            {
              id: "ops-25",
              question: "What should you do if you suspect asbestos is present?",
              options: [
              "Remove it yourself carefully",
              "Stop work immediately and report it",
              "Cover it with paint",
              "Ignore it if it looks undamaged",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-75",
              question: "What does a site emergency plan include?",
              options: [
              "Only fire drill information",
              "Procedures for fire, first aid, severe weather, chemical spills and bomb threats",
              "Just the site manager\'s phone number",
              "Insurance details",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-125",
              question: "What is the main environmental concern with construction waste?",
              options: [
              "It looks untidy",
              "Improper disposal can contaminate land and water",
              "It takes up space",
              "It costs money to remove",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-175",
              question: "What colour cylinder contains acetylene gas?",
              options: [
              "Blue",
              "Black",
              "Maroon",
              "Grey",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-225",
              question: "If a load is blocking an emergency exit, what should be done?",
              options: [
              "Leave it until delivery is signed off",
              "Move it immediately or report it so the exit is cleared",
              "Use another exit only",
              "Put a cone beside it",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-275",
              question: "Why must you not use compressed air to clean dust off clothing?",
              options: [
              "It wastes fuel only",
              "It can drive dust into the air and onto skin or into eyes",
              "It makes clothes wetter",
              "It removes logos",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "26",
          questions: [
            {
              id: "ops-26",
              question: "What is the recommended maximum weight for a man to lift in ideal conditions?",
              options: [
              "15 kg",
              "20 kg",
              "25 kg",
              "30 kg",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-76",
              question: "What is the purpose of a construction site hoarding?",
              options: [
              "To display advertisements",
              "To secure the site and protect the public",
              "To keep the rain out",
              "To provide windbreak for workers",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-126",
              question: "What is a dust suppression system?",
              options: [
              "A vacuum cleaner",
              "A system that uses water or extraction to reduce airborne dust",
              "A face mask",
              "An air conditioning unit",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-176",
              question: "What is a flashback arrestor used for?",
              options: [
              "To prevent lightning strikes",
              "To prevent a flame travelling back into a gas cylinder during welding or cutting",
              "To extinguish fires",
              "To test gas pressure",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-226",
              question: "What is the safest response if you see horseplay on site?",
              options: [
              "Join in briefly",
              "Tell those involved to stop and report it if needed",
              "Film it",
              "Ignore it",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-276",
              question: "What is the main reason to read the safety data or product information for a chemical?",
              options: [
              "To check the brand colour",
              "To understand the hazards, first aid and control measures",
              "To find the price",
              "To see the expiry font",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "27",
          questions: [
            {
              id: "ops-27",
              question: "When manually handling a load, what should you do first?",
              options: [
              "Lift it as quickly as possible",
              "Plan the lift and assess the load",
              "Ask someone else to do it",
              "Drag it along the floor",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-77",
              question: "Why is good housekeeping important on a construction site?",
              options: [
              "To impress visitors",
              "To reduce the risk of slips, trips and falls",
              "To make the site look nice",
              "To keep the cleaner employed",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-127",
              question: "Why should you not use compressed air to clean dust off your clothes?",
              options: [
              "It wastes air",
              "It can force particles into skin and eyes causing injury",
              "It is too noisy",
              "It damages clothing",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-177",
              question: "What must all electrical installations on a construction site comply with?",
              options: [
              "Company rules only",
              "BS 7671 (IET Wiring Regulations) and site-specific requirements",
              "The building owner\'s preferences",
              "No specific standards",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-227",
              question: "Why are toolbox talks used?",
              options: [
              "To replace all training records",
              "To remind workers about specific risks and controls",
              "To announce wages",
              "To check attendance only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-277",
              question: "What should happen if someone shows signs of heat stress?",
              options: [
              "Give them more work",
              "Move them to a cooler place, get help and follow site procedure",
              "Wrap them in plastic",
              "Ignore it",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "28",
          questions: [
            {
              id: "ops-28",
              question: "What is the purpose of edge protection on scaffolding?",
              options: [
              "To make the scaffold look better",
              "To prevent people and materials falling from height",
              "To provide shade from the sun",
              "To hang tools from",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-78",
              question: "What is the correct action if a fire extinguisher has been used?",
              options: [
              "Put it back on the wall",
              "Report it so it can be replaced or recharged",
              "Throw it away",
              "Leave it where it was used",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-128",
              question: "What is the main risk from bird droppings in construction?",
              options: [
              "They smell bad",
              "They can carry diseases and are slippery when wet",
              "They damage paint",
              "They attract insects",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-178",
              question: "What is the safe voltage for hand-held tools on a construction site?",
              options: [
              "230V",
              "110V reduced by a centre-tapped transformer",
              "415V",
              "24V",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-228",
              question: "When is it acceptable to remove a machine guard without permission?",
              options: [
              "When the machine is slow",
              "Never while the machine is in use or available for use",
              "When you are nearly finished",
              "Only on Fridays",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-278",
              question: "Which is a sensible way to reduce musculoskeletal strain?",
              options: [
              "Twist while lifting",
              "Plan the lift and use mechanical aids where possible",
              "Carry more than you can manage",
              "Reach as far as possible",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "29",
          questions: [
            {
              id: "ops-29",
              question: "Who is responsible for health and safety on a construction site?",
              options: [
              "Only the site manager",
              "Only the health and safety officer",
              "Everyone on site",
              "Only the client",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-79",
              question: "What class of fire involves flammable metals?",
              options: [
              "Class A",
              "Class B",
              "Class C",
              "Class D",
              ],
              correctAnswer: 3,
            },
            {
              id: "ops-129",
              question: "What should be done before working on or near fragile roofing materials?",
              options: [
              "Walk carefully",
              "Use crawling boards or staging and install safety nets below",
              "Test the surface with your foot",
              "Only work in dry weather",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-179",
              question: "What should you do if you notice water near electrical equipment?",
              options: [
              "Mop it up yourself",
              "Do not approach, isolate the supply if safe to do so and report it",
              "Step over it",
              "Ignore it if equipment is still working",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-229",
              question: "What should you do if site traffic routes are not clear to you?",
              options: [
              "Guess and keep moving",
              "Ask for guidance before entering the area",
              "Follow the nearest vehicle",
              "Walk through the middle",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-279",
              question: "Why is smoking restricted on many sites?",
              options: [
              "To save battery life",
              "Because it can create fire risks and affect health",
              "To reduce parking demand",
              "Because radios fail",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "30",
          questions: [
            {
              id: "ops-30",
              question: "What does a green square sign indicate?",
              options: [
              "Warning",
              "Prohibition",
              "Safe condition or escape route",
              "Mandatory action",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-80",
              question: "What is the main risk from working in hot conditions on site?",
              options: [
              "Sunburn only",
              "Heat exhaustion and heat stroke",
              "Melting materials",
              "Equipment overheating",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-130",
              question: "What is the danger of improperly stacked materials?",
              options: [
              "They look messy",
              "They can collapse and cause serious injury",
              "They take up too much space",
              "They get damaged",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-180",
              question: "What is the purpose of a transformer on a construction site?",
              options: [
              "To store electricity",
              "To reduce the voltage to a safer level (typically 110V) for site tools",
              "To increase the power output",
              "To convert AC to DC",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-230",
              question: "Why must safety notices be followed even if you have done the job many times before?",
              options: [
              "Because experience does not remove hazards",
              "Because they are optional",
              "Because they are mainly for visitors",
              "Because they help with payroll",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-280",
              question: "Which of the following is an example of a biological hazard?",
              options: [
              "Wet concrete",
              "Bird droppings or contaminated water carrying harmful organisms",
              "A steel beam",
              "A broken brick",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "31",
          questions: [
            {
              id: "ops-31",
              question: "What is the purpose of a method statement?",
              options: [
              "To describe how a job will be done safely",
              "To calculate the cost of a project",
              "To list all workers on site",
              "To record accidents",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-81",
              question: "What should you do if a colleague collapses from heat exhaustion?",
              options: [
              "Give them a hot drink",
              "Move them to a cool area, give water and seek medical help",
              "Leave them to rest",
              "Pour cold water over their head",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-131",
              question: "What is the correct way to lift a heavy object from the floor?",
              options: [
              "Bend your back and lift quickly",
              "Bend your knees, keep your back straight, and lift with your legs",
              "Twist your body as you lift",
              "Lift with straight legs",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-181",
              question: "What type of injury can result from contact with overhead power lines?",
              options: [
              "Minor burns only",
              "Fatal electrocution or severe burns",
              "Tingling sensation only",
              "No injury if wearing rubber boots",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-231",
              question: "What is the purpose of barriers around an excavation?",
              options: [
              "Decoration",
              "To prevent falls and unauthorised access",
              "To hold back water only",
              "To mark parking spaces",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-281",
              question: "What is the main purpose of wearing a safety helmet on site?",
              options: [
              "To keep warm",
              "To protect against head injury from impact or falling objects",
              "To reduce noise",
              "To improve visibility",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "32",
          questions: [
            {
              id: "ops-32",
              question: "What should you wear when using a disc cutter?",
              options: [
              "Shorts and sandals",
              "Eye protection, ear protection, and gloves",
              "Just a hard hat",
              "Normal clothes",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-82",
              question: "Why is it important to report all accidents, no matter how minor?",
              options: [
              "To get time off work",
              "To help identify patterns and prevent future incidents",
              "To blame someone",
              "It is not important for minor accidents",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-132",
              question: "Why should cuts and grazes be covered with a waterproof plaster?",
              options: [
              "To keep them dry for comfort",
              "To prevent infection, especially from substances like cement or soil",
              "To hide them from the supervisor",
              "To prevent blood on clothing",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-182",
              question: "What is the safe distance to maintain from 33kV overhead power lines?",
              options: [
              "1 metre",
              "3 metres",
              "6 metres",
              "15 metres",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-232",
              question: "If you spill a substance on a walkway, what should you do?",
              options: [
              "Leave it for the cleaner",
              "Make the area safe and report it so it can be cleaned properly",
              "Kick dust over it",
              "Walk around it",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-282",
              question: "When should a damaged electrical tool be used?",
              options: [
              "Only for a short job",
              "Never until it has been taken out of service and checked",
              "Only outdoors",
              "Only by experienced workers",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "33",
          questions: [
            {
              id: "ops-33",
              question: "What is a toolbox talk?",
              options: [
              "A talk about new tools for sale",
              "A short safety briefing on a specific topic",
              "A meeting to discuss wages",
              "A training session for apprentices only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-83",
              question: "What is the purpose of a welfare officer on site?",
              options: [
              "To organise social events",
              "To ensure adequate welfare facilities and worker wellbeing",
              "To manage finances",
              "To hire new workers",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-133",
              question: "What is the main purpose of a residual current device (RCD) on site?",
              options: [
              "To prevent power cuts",
              "To reduce the risk of fatal electric shock by cutting the supply if a fault is detected",
              "To save electricity",
              "To prevent equipment damage",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-183",
              question: "What is the purpose of using a non-conductive ladder near electrical sources?",
              options: [
              "It is lighter",
              "To prevent electric shock being conducted through the ladder",
              "It lasts longer",
              "It is cheaper",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-233",
              question: "Why should access ladders be secured or otherwise stabilised?",
              options: [
              "To make them easier to paint",
              "To prevent movement while being used",
              "To keep them shiny",
              "To reduce storage space",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-283",
              question: "What should you check before using a portable electric tool?",
              options: [
              "Only the colour",
              "Its condition, cable, plug, and that it is suitable for the task",
              "Only the brand",
              "Only the battery",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "34",
          questions: [
            {
              id: "ops-34",
              question: "What should happen if an accident occurs on site?",
              options: [
              "Cover it up to avoid trouble",
              "Report it and record it in the accident book",
              "Tell only your friends",
              "Wait until the next day to report it",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-84",
              question: "What type of gloves should be worn when handling cement?",
              options: [
              "Cotton gloves",
              "Waterproof alkali-resistant gloves",
              "Rubber washing-up gloves",
              "No gloves are needed",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-134",
              question: "What colour is a Class 1 asbestos warning label?",
              options: [
              "Blue",
              "Red",
              "White with a black \'a\' on it",
              "Yellow",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-184",
              question: "What action should you take if someone receives an electric shock from a power tool?",
              options: [
              "Pull them away with your hands",
              "Switch off the power, do not touch them until the supply is isolated, then call for help",
              "Throw water on them",
              "Run away",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-234",
              question: "What should be done with damaged signage?",
              options: [
              "Nothing until replacement stock arrives",
              "Report it and replace it as soon as possible",
              "Turn it around",
              "Write over it with marker",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-284",
              question: "What is the safest way to lift a load manually?",
              options: [
              "Twist quickly from the waist",
              "Keep the load close, avoid twisting and lift smoothly",
              "Lift with one hand",
              "Jerk it upwards",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "35",
          questions: [
            {
              id: "ops-35",
              question: "Under RIDDOR, which of the following must be reported?",
              options: [
              "A paper cut",
              "A death or major injury at work",
              "A minor headache",
              "A verbal disagreement",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-85",
              question: "What should be checked before using an extension lead on site?",
              options: [
              "The colour",
              "That it is rated for site use, undamaged and properly wound out",
              "That it is long enough",
              "Nothing, just plug it in",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-135",
              question: "Who is allowed to remove licensed asbestos?",
              options: [
              "Any builder",
              "Only a licensed asbestos removal contractor",
              "Anyone with a face mask",
              "The building owner",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-185",
              question: "What is the purpose of residual risk in a risk assessment?",
              options: [
              "Risk that has been completely removed",
              "The level of risk remaining after controls have been applied",
              "Risk that does not exist",
              "Risk from previous projects",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-235",
              question: "If you do not understand a safety instruction given in English, what should you do?",
              options: [
              "Guess from what others do",
              "Ask for it to be explained clearly before starting",
              "Nod and begin anyway",
              "Wait until break",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-285",
              question: "Why should guards be fitted to moving parts of machinery?",
              options: [
              "To improve speed",
              "To prevent contact with dangerous parts",
              "To reduce fuel use",
              "To make cleaning harder",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "36",
          questions: [
            {
              id: "ops-36",
              question: "What does the Health and Safety at Work Act 1974 require employers to do?",
              options: [
              "Pay higher wages",
              "Ensure the health, safety and welfare of employees",
              "Provide free meals",
              "Allow unlimited breaks",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-86",
              question: "What is a designated smoking area for?",
              options: [
              "To sell cigarettes",
              "To provide a safe place to smoke away from fire risks and others",
              "To store flammable materials",
              "To hold meetings",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-136",
              question: "What should you do if you accidentally disturb material you suspect is asbestos?",
              options: [
              "Clean it up with a brush",
              "Stop work, warn others, leave the area and report it",
              "Cover it with water",
              "Put it in a plastic bag",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-186",
              question: "Why should you never work under a suspended load?",
              options: [
              "It blocks the light",
              "The load could fall and cause fatal injury",
              "It is against union rules",
              "It creates too much noise",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-236",
              question: "Why are pedestrian routes sometimes one-way?",
              options: [
              "To annoy workers",
              "To reduce conflicts with vehicles and people",
              "To save paint",
              "To increase walking distance",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-286",
              question: "What should you do before cleaning or adjusting powered equipment?",
              options: [
              "Increase speed",
              "Isolate the power supply and follow the safe procedure",
              "Remove gloves only",
              "Ask someone to watch",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "37",
          questions: [
            {
              id: "ops-37",
              question: "What is a PAT test?",
              options: [
              "A physical fitness test",
              "A portable appliance test for electrical equipment",
              "A psychological aptitude test",
              "A paint application test",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-87",
              question: "What does RAMS stand for?",
              options: [
              "Risk Assessment and Method Statement",
              "Reactive Accident Management System",
              "Registered Approval for Major Sites",
              "Required Actions and Mandatory Steps",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-137",
              question: "What is a temporary works coordinator?",
              options: [
              "Someone who coordinates temp staff",
              "A person responsible for ensuring temporary structures are designed and installed safely",
              "A weekend supervisor",
              "A scaffolder",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-187",
              question: "What is the purpose of outriggers on a crane?",
              options: [
              "To make it look bigger",
              "To increase stability by spreading the load over a wider area",
              "To protect the tyres",
              "To level the ground",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-237",
              question: "What is the best reason to separate incompatible wastes?",
              options: [
              "To confuse collections",
              "To reduce environmental harm and disposal risks",
              "To create more bins",
              "To slow the job down",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-287",
              question: "Why is a residual current device (RCD) used?",
              options: [
              "To store power",
              "To reduce the risk of electric shock",
              "To stop ladders slipping",
              "To measure noise",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "38",
          questions: [
            {
              id: "ops-38",
              question: "What should you do if you find damaged electrical equipment?",
              options: [
              "Use it carefully",
              "Take it out of service and report it",
              "Try to repair it yourself",
              "Ignore it",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-88",
              question: "What is the primary purpose of a hard hat on site?",
              options: [
              "To keep your head warm",
              "To protect against falling objects and head impacts",
              "To identify your trade",
              "To hold a torch",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-138",
              question: "What is the main purpose of a construction phase plan?",
              options: [
              "To show the finished building design",
              "To set out how health and safety will be managed during the construction phase",
              "To list all workers on site",
              "To calculate the project budget",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-188",
              question: "What should you check before entering an area with a permit to work?",
              options: [
              "That it is tidy",
              "That you are authorised and understand the permit conditions",
              "That it is warm enough",
              "Nothing special",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-238",
              question: "What should you do if strong winds make your work area unsafe?",
              options: [
              "Work faster",
              "Stop and report the issue so controls can be reviewed",
              "Wait until nobody is looking",
              "Remove your PPE",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-288",
              question: "If you smell gas on site, what should you do?",
              options: [
              "Use your phone torch nearby",
              "Stop work, keep ignition sources away and report it immediately",
              "Finish the task",
              "Turn on more heaters",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "39",
          questions: [
            {
              id: "ops-39",
              question: "What is the purpose of a safety harness?",
              options: [
              "To carry tools",
              "To prevent or arrest a fall from height",
              "To keep your clothes clean",
              "To make climbing easier",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-89",
              question: "What should you do if your hard hat is cracked or damaged?",
              options: [
              "Tape it up",
              "Replace it immediately",
              "Wear it anyway",
              "Turn it around",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-139",
              question: "What does the abbreviation CDM stand for?",
              options: [
              "Construction Design and Management",
              "Construction Demolition and Maintenance",
              "Certified Design Manual",
              "Central Data Management",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-189",
              question: "What is the danger of mixing different chemicals on site?",
              options: [
              "They change colour",
              "They can react and produce toxic gases, fire or explosion",
              "They become less effective",
              "They become more expensive",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-239",
              question: "Why should delivery areas be controlled?",
              options: [
              "To improve parking convenience",
              "To prevent collisions, crush injuries and confusion",
              "To keep the gate busy",
              "To shorten inductions",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-289",
              question: "What is the safest footwear for most construction sites?",
              options: [
              "Open sandals",
              "Safety boots with suitable sole and toe protection",
              "Running shoes",
              "Slippers",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "40",
          questions: [
            {
              id: "ops-40",
              question: "When must head protection be worn on site?",
              options: [
              "Only in bad weather",
              "Whenever there is a risk of head injury",
              "Only on the first day",
              "Only when the manager is watching",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-90",
              question: "What type of boots should be worn on a construction site?",
              options: [
              "Trainers",
              "Safety boots with steel toe caps and mid-sole protection",
              "Wellington boots",
              "Sandals",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-140",
              question: "What is the purpose of barrier cream?",
              options: [
              "To treat sunburn",
              "To provide a protective layer on the skin before handling irritant substances",
              "To remove paint from hands",
              "To moisturise dry skin",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-190",
              question: "What type of sign has a green background with a white symbol?",
              options: [
              "Warning",
              "Prohibition",
              "Safe condition or emergency escape",
              "Mandatory",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-240",
              question: "If you are unsure who the fire marshal is, what should you do?",
              options: [
              "Assume it is the oldest worker",
              "Find out during induction or ask your supervisor",
              "Wait for an alarm",
              "Ask a visitor",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-290",
              question: "Why should defective ladders be taken out of use?",
              options: [
              "To save space",
              "Because they can fail and cause falls",
              "Because they are untidy",
              "Because paint will chip",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "41",
          questions: [
            {
              id: "ops-41",
              question: "What is the purpose of welfare facilities on a construction site?",
              options: [
              "To provide entertainment",
              "To ensure workers have access to toilets, washing and rest areas",
              "To store building materials",
              "To hold meetings",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-91",
              question: "Why should you never throw materials from height?",
              options: [
              "They might break",
              "They could strike and injure someone below",
              "It makes too much noise",
              "It creates dust",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-141",
              question: "Why should you never block a fire exit?",
              options: [
              "The door might break",
              "People must be able to escape quickly in an emergency",
              "The fire brigade needs access",
              "It is untidy",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-191",
              question: "What is a dynamic risk assessment?",
              options: [
              "A written document completed before work starts",
              "A continuous process of assessing risks as they change during work",
              "A formal annual review",
              "A computer-based assessment",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-241",
              question: "What is occupational health mainly concerned with?",
              options: [
              "Only broken bones",
              "How work affects workers\' health over time",
              "Payroll records",
              "Site opening hours",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-291",
              question: "What is the main reason for using hi-vis clothing?",
              options: [
              "Fashion",
              "To help plant operators and drivers see you",
              "To keep dust off",
              "To reduce noise",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "42",
          questions: [
            {
              id: "ops-42",
              question: "What does LEV stand for?",
              options: [
              "Local Exhaust Ventilation",
              "Low Energy Voltage",
              "Limited Environmental Variance",
              "Large Equipment Verification",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-92",
              question: "What is the purpose of a site traffic management plan?",
              options: [
              "To manage public roads",
              "To safely separate pedestrians and vehicles on site",
              "To allocate parking spaces",
              "To plan deliveries only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-142",
              question: "What is the purpose of a spotter when reversing a vehicle on site?",
              options: [
              "To clean the vehicle",
              "To guide the driver and watch for hazards behind the vehicle",
              "To load the vehicle",
              "To record the number plate",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-192",
              question: "Why is it important to follow the site speed limit?",
              options: [
              "To save fuel",
              "To reduce the risk of collisions and protect pedestrians",
              "To avoid wear on tyres",
              "Because speed cameras are present",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-242",
              question: "Which of the following can damage hearing over time?",
              options: [
              "Cold weather",
              "Repeated exposure to loud noise",
              "Low lighting",
              "Mild vibration",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-292",
              question: "What should be done if a guardrail is missing from a working platform?",
              options: [
              "Work carefully near the edge",
              "Stop and report it so the edge protection is restored",
              "Use a bucket as a barrier",
              "Carry on if the drop is small",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "43",
          questions: [
            {
              id: "ops-43",
              question: "Which regulation specifically covers work at height?",
              options: [
              "COSHH Regulations",
              "Work at Height Regulations 2005",
              "Manual Handling Regulations",
              "RIDDOR",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-93",
              question: "What is a designated pedestrian walkway on site?",
              options: [
              "Any path you choose to walk on",
              "A clearly marked safe route for people to walk separate from vehicles",
              "The pavement outside the site",
              "A temporary footpath",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-143",
              question: "What is the minimum distance to keep from the edge of an excavation for plant?",
              options: [
              "As close as needed",
              "A distance equal to the depth of the excavation or as specified in the risk assessment",
              "1 metre",
              "No minimum distance",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-193",
              question: "What should you do before starting a task you have not done before?",
              options: [
              "Try it and learn as you go",
              "Seek instruction and training before attempting the task",
              "Copy what others are doing",
              "Read about it online",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-243",
              question: "Why is dust from construction work a serious concern?",
              options: [
              "It only makes tools dirty",
              "Some dusts can cause lung disease",
              "It stops paint drying",
              "It attracts birds",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-293",
              question: "Which fire extinguisher should you use without training?",
              options: [
              "Any extinguisher you like",
              "Only if you have been trained, it is safe to do so, and it is the correct type",
              "Only water extinguishers",
              "None, ever",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "44",
          questions: [
            {
              id: "ops-44",
              question: "What is a near miss?",
              options: [
              "An event where someone was slightly injured",
              "An unplanned event that had the potential to cause injury or damage",
              "A successful catch during demolition",
              "A missed delivery",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-94",
              question: "What must a banksman wear to be easily seen?",
              options: [
              "A hard hat only",
              "High-visibility clothing",
              "A uniform",
              "Dark clothing",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-144",
              question: "What type of fire extinguisher has a black label?",
              options: [
              "Water",
              "Foam",
              "CO2",
              "Dry powder",
              ],
              correctAnswer: 2,
            },
            {
              id: "ops-194",
              question: "What is the main purpose of a dust lamp?",
              options: [
              "To provide light in dusty areas",
              "To make airborne dust visible so you can check if dust controls are working",
              "To attract dust away from workers",
              "To kill bacteria in dust",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-244",
              question: "What does RPE stand for?",
              options: [
              "Respiratory protective equipment",
              "Risk prevention exercise",
              "Remote power entry",
              "Restricted plant exclusion",
              ],
              correctAnswer: 0,
            },
            {
              id: "ops-294",
              question: "What is the main purpose of a safety harness?",
              options: [
              "To improve posture",
              "To help prevent or limit injury from falls where properly selected and used",
              "To keep tools attached to your belt",
              "To make climbing easier",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "45",
          questions: [
            {
              id: "ops-45",
              question: "Why should near misses be reported?",
              options: [
              "To get colleagues in trouble",
              "To help prevent future accidents",
              "Because they are entertaining",
              "They do not need to be reported",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-95",
              question: "What is the purpose of a Disclosure and Barring Service (DBS) check on some sites?",
              options: [
              "To check driving licences",
              "To check a person\'s criminal record for safeguarding purposes",
              "To verify trade qualifications",
              "To check medical fitness",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-145",
              question: "What should be done at the end of each working day on site?",
              options: [
              "Leave everything as it is",
              "Secure the site, store materials safely and switch off equipment",
              "Lock only the main gate",
              "Nothing if you are returning the next day",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-195",
              question: "What is the recommended rest break frequency for heavy manual work?",
              options: [
              "No breaks needed",
              "Regular breaks to prevent fatigue and reduce injury risk",
              "Only a lunch break",
              "One break every 4 hours",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-245",
              question: "When should face fit be considered for tight-fitting RPE?",
              options: [
              "Never",
              "Whenever a tight-fitting mask is used",
              "Only in winter",
              "Only for visitors",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-295",
              question: "What should you do before using a mobile tower scaffold?",
              options: [
              "Move it with people on it",
              "Check it has been assembled correctly and is safe to use",
              "Use bricks to level it",
              "Climb the outside frame",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "46",
          questions: [
            {
              id: "ops-46",
              question: "What is the hierarchy of control for managing risks?",
              options: [
              "Eliminate, reduce, isolate, control, PPE, discipline",
              "Eliminate, substitute, engineering controls, administrative controls, PPE",
              "PPE first, then everything else",
              "Report, record, review, repeat",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-96",
              question: "What is the correct way to refuel a petrol-powered tool?",
              options: [
              "While the engine is running",
              "Switch off the engine, allow it to cool, then refuel away from ignition sources",
              "Ask someone to hold a lighter nearby",
              "Refuel inside a building",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-146",
              question: "Why is it important to maintain three points of contact when using a ladder?",
              options: [
              "To avoid getting tired",
              "To reduce the risk of falling",
              "To look professional",
              "It is not important",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-196",
              question: "What is the purpose of work at height rescue equipment?",
              options: [
              "To clean windows",
              "To rescue a worker who has fallen and is suspended in a harness",
              "To reach high shelves",
              "To inspect the roof",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-246",
              question: "What is the main health risk from hand-arm vibration?",
              options: [
              "Sunburn",
              "Permanent damage to nerves, blood vessels and joints",
              "Eye strain",
              "Hearing loss",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-296",
              question: "Why should trailing hoses be controlled on site?",
              options: [
              "To make cleaning harder",
              "To reduce trip hazards and damage",
              "To increase water pressure",
              "To mark work areas",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "47",
          questions: [
            {
              id: "ops-47",
              question: "What is a confined space?",
              options: [
              "Any room with a door",
              "An enclosed or partially enclosed space with a risk of serious injury",
              "A small office",
              "A storage cupboard",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-97",
              question: "What is Weil\'s disease (leptospirosis)?",
              options: [
              "A disease from eating bad food",
              "A serious infection spread through contact with rat urine, often in water",
              "A common cold",
              "A skin condition from cement",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-147",
              question: "What is the purpose of a site security fence?",
              options: [
              "To display company logos",
              "To prevent unauthorised access and protect the public",
              "To store materials against",
              "To block the wind",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-197",
              question: "Why is suspension trauma a risk after a fall when wearing a harness?",
              options: [
              "The harness is uncomfortable",
              "Blood pooling in the legs can cause loss of consciousness and death if not rescued quickly",
              "The harness might break",
              "It is not a real risk",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-247",
              question: "Which task is most likely to create harmful silica dust?",
              options: [
              "Sweeping an office",
              "Cutting concrete or masonry",
              "Driving a van",
              "Filing paperwork",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-297",
              question: "What should you do if you find exposed live wires?",
              options: [
              "Touch them carefully with a tool",
              "Stop work, keep clear and report immediately",
              "Cover them with cardboard",
              "Pull them away by hand",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "48",
          questions: [
            {
              id: "ops-48",
              question: "What precaution should be taken when working near overhead power lines?",
              options: [
              "Wear rubber boots",
              "Maintain a safe distance and use goal posts where needed",
              "Work only at night",
              "Cover the lines with tarpaulin",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-98",
              question: "How can you reduce the risk of Weil\'s disease?",
              options: [
              "Wear ear protection",
              "Cover cuts, wash hands, and wear gloves when working near water or soil",
              "Take antibiotics daily",
              "Avoid drinking tea on site",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-148",
              question: "What is the risk of wearing loose clothing near rotating machinery?",
              options: [
              "It looks unprofessional",
              "It can be caught in the machinery causing serious injury",
              "It gets dirty faster",
              "There is no risk",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-198",
              question: "What should you do if a colleague is found unconscious on site?",
              options: [
              "Shake them vigorously",
              "Check for danger, call for help, check breathing and start first aid if trained",
              "Give them water",
              "Leave them and continue working",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-248",
              question: "What is a common early sign of hand-arm vibration syndrome?",
              options: [
              "Red eyes",
              "Tingling or numb fingers",
              "Backache after lunch",
              "A sore throat",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-298",
              question: "Which action is safest when carrying a long load by hand?",
              options: [
              "Carry it at head height",
              "Check the route is clear and watch for others",
              "Drag it behind you",
              "Swing it round corners",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "49",
          questions: [
            {
              id: "ops-49",
              question: "What is the purpose of a banksman on site?",
              options: [
              "To manage finances",
              "To guide vehicles and plant safely",
              "To guard the site entrance",
              "To supervise tea breaks",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-99",
              question: "What is the main purpose of edge protection at excavations?",
              options: [
              "To keep the sides tidy",
              "To prevent people and vehicles falling into the excavation",
              "To stop water getting in",
              "To mark the boundary of the site",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-149",
              question: "What should you do if you see someone not wearing required PPE?",
              options: [
              "Ignore them",
              "Remind them or report it to the supervisor",
              "Take their photo",
              "Lend them yours",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-199",
              question: "What is the recovery position used for?",
              options: [
              "To make someone comfortable while sleeping",
              "To keep an unconscious but breathing person\'s airway clear",
              "To treat broken bones",
              "To stop bleeding",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-249",
              question: "Why should contaminated work clothing be removed before eating?",
              options: [
              "To keep it tidy",
              "To reduce ingestion of harmful substances",
              "To save washing time",
              "To prevent rain damage",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-299",
              question: "Why should tools not be left at height near edges?",
              options: [
              "They may get wet",
              "They could fall and injure someone below",
              "They are harder to find",
              "They cool down too quickly",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "50",
          questions: [
            {
              id: "ops-50",
              question: "What should be in place before any hot work is carried out?",
              options: [
              "A hot drink",
              "A hot work permit and fire extinguisher",
              "Extra lighting",
              "A first aid kit only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-100",
              question: "What should be used to gain safe access to an excavation?",
              options: [
              "Jump in",
              "A properly secured ladder or purpose-built steps",
              "A rope",
              "Slide down the side",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-150",
              question: "What is the main benefit of regular toolbox talks?",
              options: [
              "They give workers a break",
              "They keep workers informed about specific safety issues and reinforce safe behaviours",
              "They replace formal training",
              "They fulfil a legal requirement only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-200",
              question: "Why is it important to wash your hands before eating on a construction site?",
              options: [
              "To keep the canteen clean",
              "To prevent ingesting hazardous substances like lead, cement or bacteria",
              "Because it is good manners",
              "To save on napkins",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-250",
              question: "What is the best control for hazardous dust where possible?",
              options: [
              "Work faster",
              "Use methods that reduce or eliminate dust at source",
              "Wear two hard hats",
              "Open the site gate",
              ],
              correctAnswer: 1,
            },
            {
              id: "ops-300",
              question: "What should you do if a work platform looks overloaded?",
              options: [
              "Add your materials quickly before anyone notices",
              "Stop and report it so the load can be checked",
              "Stand in the middle and continue",
              "Remove the guardrails to create more room",
              ],
              correctAnswer: 1,
            },
          ],
        },
    ],
  },
  "health-safety": {
    "manual-handling": [
        {
          ac: "1",
          questions: [
            {
              id: "mh-1-1",
              question: "Which injury is commonly linked with poor manual handling?",
              options: [
              "Eye strain",
              "Muscular strain",
              "Hearing loss",
              "Toothache",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-1",
              question: "Poor manual handling is most likely to injure the:",
              options: [
              "Back, muscles or joints",
              "Teeth and gums",
              "Eyes only",
              "Ears only",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-3-1",
              question: "Which health issue can develop from repeated poor moving and handling?",
              options: [
              "Skin blistering",
              "Musculoskeletal injury",
              "Hearing damage",
              "Eye infection",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-1",
              question: "Incorrect manual handling may result in:",
              options: [
              "Back injury",
              "Tooth decay",
              "Colour blindness",
              "Hearing improvement",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "2",
          questions: [
            {
              id: "mh-1-2",
              question: "Repeated unsafe lifting is most likely to lead to:",
              options: [
              "Musculoskeletal problems",
              "Skin tanning",
              "Nosebleeds",
              "Ear infections",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-2-2",
              question: "Unsafe lifting over time can contribute to:",
              options: [
              "Musculoskeletal disorders",
              "Hay fever",
              "Burns",
              "Short-sightedness",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-3-2",
              question: "A sudden incorrect lift is most likely to cause:",
              options: [
              "A strain or sprain",
              "Asthma",
              "Migraine only",
              "Sunburn",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-4-2",
              question: "Unsafe repetitive handling can affect the:",
              options: [
              "Muscles, joints and spine",
              "Hair and nails only",
              "Eyes only",
              "Teeth only",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "3",
          questions: [
            {
              id: "mh-1-3",
              question: "What is an employee expected to do before using manual handling equipment?",
              options: [
              "Adapt it for the task",
              "Read and follow the instructions",
              "Lend it to another worker",
              "Service it personally",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-3",
              question: "Which action shows an employee is meeting their duty?",
              options: [
              "Ignoring training if the load seems light",
              "Using equipment correctly",
              "Repairing damaged kit without authorisation",
              "Moving every load manually",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-3",
              question: "Employees should:",
              options: [
              "Follow safe systems of work provided",
              "Create their own lifting rules",
              "Ignore instructions if experienced",
              "Repair equipment before reporting defects",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-4-3",
              question: "An employee using manual handling aids should:",
              options: [
              "Use them in line with training and instruction",
              "Modify them to make the task quicker",
              "Ignore defects if the job is urgent",
              "Use them only with written permission every time",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "4",
          questions: [
            {
              id: "mh-1-4",
              question: "Which duty belongs to the employer?",
              options: [
              "Ignore routine lifting activities",
              "Reduce risk where reasonably practicable",
              "Leave all decisions to staff",
              "Ask workers to buy their own equipment",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-4",
              question: "What should an employer do in relation to manual handling?",
              options: [
              "Eliminate all work tasks",
              "Assess and manage the risks",
              "Ask staff to set their own rules",
              "Avoid providing information",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-4",
              question: "Which is part of an employer\'s duty?",
              options: [
              "Leaving staff to guess safe methods",
              "Providing information, instruction and training",
              "Removing all supervision",
              "Avoiding risk assessments",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-4",
              question: "Which responsibility sits with the employer?",
              options: [
              "Asking employees to manage risk alone",
              "Providing a safer system of work",
              "Avoiding all guidance",
              "Leaving equipment untested",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "5",
          questions: [
            {
              id: "mh-1-5",
              question: "A likely result of non-compliance with manual handling safety rules is:",
              options: [
              "Fewer accidents",
              "Legal action",
              "Higher productivity automatically",
              "Less need for supervision",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-5",
              question: "Not following health and safety requirements may lead to:",
              options: [
              "A pay rise",
              "Increased accidents",
              "Fewer claims",
              "Greater job security",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-5",
              question: "What may happen if manual handling rules are ignored?",
              options: [
              "Fewer incidents",
              "Lost working time through injury",
              "Lower legal exposure",
              "Better morale automatically",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-5",
              question: "A consequence of poor compliance may be:",
              options: [
              "Reduced accident levels",
              "Personal injury claims",
              "Fewer investigations",
              "Easier external moderation",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "6",
          questions: [
            {
              id: "mh-1-6",
              question: "If a business ignores manual handling requirements, it may face:",
              options: [
              "Improved reputation",
              "More workplace injuries",
              "Reduced sickness absence",
              "Lower insurance concerns",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-6",
              question: "Which is a business consequence of poor compliance?",
              options: [
              "Lower absence levels",
              "Damage to reputation",
              "Less need for training",
              "Easier supervision",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-6",
              question: "Failure to meet health and safety requirements can result in:",
              options: [
              "Enforcement action",
              "Easier audits",
              "Reduced costs only",
              "Greater flexibility in lifting",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-4-6",
              question: "Unsafe manual handling practice can lead to:",
              options: [
              "Better efficiency only",
              "Staff absence due to injury",
              "Less management action",
              "Lower business disruption",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "7",
          questions: [
            {
              id: "mh-1-7",
              question: "In manual handling, a hazard is:",
              options: [
              "A safe lifting method",
              "A possible source of harm",
              "A training certificate",
              "A team briefing",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-7",
              question: "Which is the best description of a manual handling hazard?",
              options: [
              "A source with potential to cause harm",
              "A completed assessment form",
              "A type of PPE",
              "A lifting plan",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-3-7",
              question: "Which is an example of a manual handling hazard?",
              options: [
              "A slippery floor during a lift",
              "A signed attendance sheet",
              "A training room",
              "A welfare break",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-4-7",
              question: "In manual handling, which statement best defines hazard?",
              options: [
              "Anything with potential to cause harm",
              "The result of a risk assessment",
              "A lifting team member",
              "A safe carrying route",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "8",
          questions: [
            {
              id: "mh-1-8",
              question: "What does risk mean in manual handling?",
              options: [
              "The cost of the task",
              "The chance that harm may occur",
              "The shape of the load",
              "The weight label on a box",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-8",
              question: "A manual handling risk is best described as:",
              options: [
              "A mechanical aid",
              "The likelihood and severity of harm",
              "A safe route",
              "A training session",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-8",
              question: "Risk in manual handling refers to:",
              options: [
              "The shape of a trolley",
              "The potential for injury from a hazard",
              "The name of the procedure",
              "The number of workers present",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-8",
              question: "Which statement best explains risk?",
              options: [
              "It is the equipment chosen",
              "It is the likelihood of harm occurring",
              "It is the manual handling policy",
              "It is the lifting posture itself",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "9",
          questions: [
            {
              id: "mh-1-9",
              question: "Which factor should be reviewed in a manual handling risk assessment?",
              options: [
              "The worker\'s favourite shift",
              "The load, individual, task and environment",
              "The company logo",
              "The age of the building only",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-9",
              question: "What should be looked at first when assessing a manual handling activity?",
              options: [
              "The colour of the load",
              "The hazards involved in the task",
              "The worker\'s annual leave",
              "The time of day only",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-9",
              question: "A manual handling risk assessment should include the:",
              options: [
              "Task, load, individual and environment",
              "Time sheet, rota and wages",
              "Weather forecast only",
              "Brand of packaging",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-4-9",
              question: "Why should the environment be reviewed during risk assessment?",
              options: [
              "It may affect slips, trips and movement space",
              "It changes the credit value of the unit",
              "It removes the need for training",
              "It predicts the learner result",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "10",
          questions: [
            {
              id: "mh-1-10",
              question: "Before moving a load, the route should be checked mainly to:",
              options: [
              "Reduce paperwork",
              "Identify obstacles and space limits",
              "Confirm who is on break",
              "Avoid using equipment",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-10",
              question: "Why should the individual be considered during risk assessment?",
              options: [
              "To measure popularity",
              "To check capability to perform the task safely",
              "To count years of service only",
              "To reduce paperwork",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-10",
              question: "After identifying hazards, the next step is to:",
              options: [
              "Start the lift immediately",
              "Decide suitable control measures",
              "Ignore anything minor",
              "Reassign the task without review",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-10",
              question: "If conditions change after assessment, the assessor should:",
              options: [
              "Leave the paperwork unchanged",
              "Review and update the assessment",
              "Cancel all manual handling forever",
              "Ignore the change if the task is familiar",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "11",
          questions: [
            {
              id: "mh-1-11",
              question: "What should be considered first in the risk control hierarchy?",
              options: [
              "Wearing gloves",
              "Avoiding the manual handling task where possible",
              "Working faster",
              "Asking two people to lift everything",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-11",
              question: "Which is the strongest control measure?",
              options: [
              "Telling staff to be careful",
              "Avoiding the need for manual handling",
              "Giving verbal reminders only",
              "Wearing gloves alone",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-11",
              question: "Splitting a heavy load into smaller parts is an example of:",
              options: [
              "Doing nothing",
              "Reducing risk",
              "Increasing effort",
              "Eliminating all hazards",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-11",
              question: "Which measure best follows the hierarchy of control?",
              options: [
              "Avoid the task where possible",
              "Lift faster",
              "Carry heavier loads less often",
              "Remove supervision",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "12",
          questions: [
            {
              id: "mh-1-12",
              question: "Providing staff with clear training and instruction is an example of:",
              options: [
              "Risk reduction",
              "Risk removal from the body only",
              "Avoiding all lifting",
              "Ignoring the hierarchy",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-2-12",
              question: "Using a trolley instead of carrying boxes by hand is an example of:",
              options: [
              "Increasing the risk",
              "Applying a control measure",
              "Ignoring safe systems",
              "Replacing training",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-12",
              question: "Which option is weakest if used on its own?",
              options: [
              "Mechanising the task",
              "Changing the layout",
              "Telling workers to be more careful",
              "Providing suitable aids",
              ],
              correctAnswer: 2,
            },
            {
              id: "mh-4-12",
              question: "Rearranging a store so loads travel a shorter distance helps to:",
              options: [
              "Increase risk exposure",
              "Reduce manual handling risk",
              "Remove the need for assessment",
              "Replace equipment testing",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "13",
          questions: [
            {
              id: "mh-1-13",
              question: "A safe movement principle is to keep the load:",
              options: [
              "Away from the body",
              "Close to the waist",
              "Above shoulder level",
              "Held in one hand",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-13",
              question: "Before lifting, the handler should:",
              options: [
              "Test the load\'s weight and stability",
              "Pull sharply upward",
              "Keep feet together",
              "Twist for momentum",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-3-13",
              question: "While carrying a load, the heaviest side should ideally be:",
              options: [
              "Furthest from the body",
              "Closest to the body",
              "Above chest height",
              "Facing behind the handler",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-13",
              question: "A key movement principle is to maintain a natural:",
              options: [
              "Upright posture",
              "Bent wrist",
              "Twisted spine",
              "Locked knee position",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "14",
          questions: [
            {
              id: "mh-1-14",
              question: "When changing direction with a load, the handler should:",
              options: [
              "Twist through the spine",
              "Turn using the feet",
              "Swing the load",
              "Lean sideways",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-14",
              question: "A stable lifting stance usually means:",
              options: [
              "One foot slightly forward",
              "Feet crossed",
              "Standing on tiptoe",
              "Knees locked back",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-3-14",
              question: "When lowering a load, the safest method is to:",
              options: [
              "Drop it from knee height",
              "Reverse the lift in a controlled way",
              "Twist and reach forward",
              "Let go when it is almost down",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-14",
              question: "Good control of a load depends heavily on having:",
              options: [
              "One hand free",
              "A secure grip",
              "Straight arms throughout",
              "A rapid lifting speed",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "15",
          questions: [
            {
              id: "mh-1-15",
              question: "Which item is designed for manual handling tasks?",
              options: [
              "Fire extinguisher",
              "Sack truck",
              "Hard hat",
              "Ear defenders",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-15",
              question: "Which is commonly used to move palletised loads?",
              options: [
              "Pallet truck",
              "Fall arrest harness",
              "Fire blanket",
              "Safety glasses",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-3-15",
              question: "Team lifting is most suitable when:",
              options: [
              "The load is too awkward for one person",
              "The load is empty",
              "The room is quiet",
              "The route is blocked",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-4-15",
              question: "Which item is suitable for raising a load vertically?",
              options: [
              "Electric hoist",
              "Wheel chock",
              "Barrier stand",
              "Safety helmet",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "16",
          questions: [
            {
              id: "mh-1-16",
              question: "Which equipment is suitable for lifting or lowering a load mechanically?",
              options: [
              "Ladder",
              "Electric hoist",
              "High-vis vest",
              "Safety cone",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-16",
              question: "Which item is most suitable for moving a load over distance on wheels?",
              options: [
              "Wheelbarrow",
              "Clipboard",
              "Helmet",
              "Barrier tape",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-3-16",
              question: "Which is an example of manual handling equipment?",
              options: [
              "Wheelbarrow",
              "Harness lanyard",
              "Fire alarm",
              "Safety sign",
              ],
              correctAnswer: 0,
            },
            {
              id: "mh-4-16",
              question: "Which aid is designed mainly to help transport loads over ground?",
              options: [
              "Sack truck",
              "Ear defenders",
              "Harness",
              "Warning triangle",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "17",
          questions: [
            {
              id: "mh-1-17",
              question: "Manual handling equipment should be:",
              options: [
              "Used until it fails",
              "Inspected and maintained regularly",
              "Replaced weekly",
              "Checked only after an incident",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-17",
              question: "Why are pre-use checks important?",
              options: [
              "They replace servicing",
              "They help spot faults before use",
              "They raise load limits",
              "They remove the need for training",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-17",
              question: "Why should lifting equipment be serviced?",
              options: [
              "To increase manual lifting",
              "To keep it safe and fit for use",
              "To avoid staff communication",
              "To remove the need for records",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-17",
              question: "Formal examination of lifting equipment should be completed by:",
              options: [
              "The nearest employee",
              "A competent person",
              "Any visitor with experience",
              "The strongest member of staff",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "18",
          questions: [
            {
              id: "mh-1-18",
              question: "Who should carry out formal servicing or examination of lifting equipment?",
              options: [
              "Any worker on shift",
              "A competent person",
              "The nearest visitor",
              "A learner on day one",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-18",
              question: "If a handling aid has a damaged wheel, it should be:",
              options: [
              "Used carefully for one more shift",
              "Taken out of use and reported",
              "Reserved for managers",
              "Stored and forgotten",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-18",
              question: "A record of inspection is useful because it shows:",
              options: [
              "Which worker is strongest",
              "That checks and maintenance have been completed",
              "How quickly the equipment moves",
              "Which load was heaviest",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-18",
              question: "Why must defective equipment be removed from use?",
              options: [
              "To create storage space",
              "To prevent unsafe use",
              "To avoid paperwork",
              "To reduce training time",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "19",
          questions: [
            {
              id: "mh-1-19",
              question: "When lifting a load from the floor on your own, where should the heavier side of the load be if possible?",
              options: [
              "Furthest from the body",
              "Closest to the body",
              "Above shoulder height",
              "Balanced on one hand",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-19",
              question: "Before pushing a loaded handling aid, the user should first:",
              options: [
              "Travel quickly to save time",
              "Check the equipment and the route",
              "Pull it backwards round corners",
              "Keep hands on the outside edge",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-19",
              question: "A key rule for team handling is that team members must:",
              options: [
              "Move at different speeds",
              "Communicate clearly throughout the task",
              "Lift before discussing the route",
              "Each choose their own method",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-19",
              question: "Before carrying a load with a turn, the handler should:",
              options: [
              "Check the route first",
              "Twist through the body",
              "Hold the load away from the waist",
              "Walk backwards if space is tight",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "20",
          questions: [
            {
              id: "mh-1-20",
              question: "During a team lift, what should happen before the movement begins?",
              options: [
              "Everyone gives instructions at once",
              "One person is nominated to lead and call instructions",
              "The strongest person lifts first alone",
              "The route is ignored if the load is light",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-2-20",
              question: "When carrying a load and turning, the safest method is to:",
              options: [
              "Twist from the waist",
              "Turn with the feet and whole body",
              "Swing the load around",
              "Lean back sharply",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-3-20",
              question: "When pushing a handling aid, the safest travelling speed is generally:",
              options: [
              "Running pace",
              "Walking pace",
              "Sprinting pace",
              "Any speed if the route is clear",
              ],
              correctAnswer: 1,
            },
            {
              id: "mh-4-20",
              question: "If a team lift involves uneven weight, the heavier end should ideally be managed by:",
              options: [
              "The least experienced worker",
              "The stronger team member",
              "Whoever is nearest the door",
              "The person walking backwards",
              ],
              correctAnswer: 1,
            },
          ],
        },
    ],
    "coshh": [
        {
          ac: "1",
          questions: [
            {
              id: "coshh-1-1",
              question: "Which of the following is an employer duty under COSHH?",
              options: [
              "Leaving staff to decide their own controls",
              "Providing safe systems for handling hazardous substances",
              "Allowing substances to be stored anywhere",
              "Asking staff to buy their own PPE",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-1",
              question: "Which of the following is part of an employer\'s COSHH duty?",
              options: [
              "Providing information, training and instruction",
              "Letting workers invent their own procedures",
              "Removing all warning labels",
              "Storing substances without assessment",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-3-1",
              question: "What is an employee\'s key responsibility under COSHH?",
              options: [
              "Designing company policy",
              "Using control measures provided",
              "Buying all cleaning chemicals",
              "Writing the Safety Data Sheet",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-4-1",
              question: "Which of the following is part of safe employer practice under COSHH?",
              options: [
              "Assessing risks from hazardous substances",
              "Using unmarked containers",
              "Leaving disposal methods unclear",
              "Avoiding all staff instruction",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "2",
          questions: [
            {
              id: "coshh-1-2",
              question: "What is an employee expected to do when working with hazardous substances?",
              options: [
              "Ignore labels if the substance is familiar",
              "Follow training, instructions and control measures",
              "Decant substances into any available container",
              "Use personal judgement instead of procedure",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-2",
              question: "Ignoring COSHH duties could lead to:",
              options: [
              "Better staff morale automatically",
              "Increased illness and enforcement action",
              "Fewer incidents being reported",
              "Less need for control measures",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-2",
              question: "Which activity forms part of safe working with hazardous substances?",
              options: [
              "Correct storage and disposal",
              "Reusing unlabelled containers",
              "Mixing unknown chemicals",
              "Leaving lids off for access",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-2",
              question: "Which consequence may follow if COSHH duties are not met?",
              options: [
              "Fewer legal concerns",
              "Increased claims and prosecutions",
              "Better staff retention automatically",
              "Lower need for supervision",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "3",
          questions: [
            {
              id: "coshh-1-3",
              question: "A likely consequence of failing to meet COSHH duties is:",
              options: [
              "Fewer workplace incidents",
              "Harm to health and possible legal action",
              "Reduced need for supervision",
              "Lower business costs",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-3",
              question: "For an organisation, non-compliance with COSHH may result in:",
              options: [
              "Lower claims and fewer complaints",
              "Damage to reputation and financial cost",
              "Reduced training needs",
              "Less paperwork",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-3",
              question: "A likely outcome of poor COSHH compliance is:",
              options: [
              "Reduced health risks",
              "Increased absence due to ill-health",
              "Less need for training",
              "Lower insurance concerns",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-4-3",
              question: "In health and safety terms, risk assessment means:",
              options: [
              "A process for identifying hazards and evaluating risks",
              "A monthly chemical order form",
              "A list of cleaning products",
              "A type of warning sign",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "4",
          questions: [
            {
              id: "coshh-1-4",
              question: "In workplace safety, what is meant by the term risk?",
              options: [
              "A piece of safety equipment",
              "The likelihood that harm may occur",
              "The colour of a warning label",
              "The person carrying out the task",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-4",
              question: "Which option best describes risk?",
              options: [
              "A warning symbol",
              "The chance that a hazard will cause harm",
              "A type of chemical storage area",
              "A safe working method",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-4",
              question: "Which term means anything with the potential to cause harm to health?",
              options: [
              "Incident",
              "Hazardous substance",
              "Risk review",
              "Safe system",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-4-4",
              question: "Which option is an example of a hazardous substance in gaseous form?",
              options: [
              "Vapour",
              "Paste",
              "Granules",
              "Gel",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5",
          questions: [
            {
              id: "coshh-1-5",
              question: "Which statement best defines a hazardous substance?",
              options: [
              "Any substance that is expensive to replace",
              "A substance with the potential to cause harm to health",
              "A substance that smells unpleasant",
              "Any liquid used at work",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-5",
              question: "A hazardous substance is one that:",
              options: [
              "Has no effect unless swallowed",
              "Can cause harm to health",
              "Is only dangerous outside work",
              "Is expensive to handle",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-5",
              question: "A substance that cannot easily be seen may still be hazardous in the form of a:",
              options: [
              "Vapour",
              "Brick",
              "Tool",
              "Cable",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-5",
              question: "Which of the following is a possible form of a hazardous substance?",
              options: [
              "Liquid",
              "Sound",
              "Temperature",
              "Light",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "6",
          questions: [
            {
              id: "coshh-1-6",
              question: "What is a risk assessment?",
              options: [
              "A list of staff qualifications",
              "A process of identifying hazards and deciding controls",
              "A stock-check form",
              "A first-aid checklist",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-6",
              question: "Which statement best explains a risk assessment?",
              options: [
              "A record of past accidents only",
              "A process used to identify hazards and control risks",
              "A cleaning rota",
              "A list of emergency contacts",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-6",
              question: "Which of the following is an example of a solid hazardous substance?",
              options: [
              "Powder",
              "Gas",
              "Mist",
              "Steam",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-6",
              question: "Which health effect may result from breathing in hazardous fumes over time?",
              options: [
              "Respiratory illness",
              "Improved lung capacity",
              "Better memory",
              "Enhanced hearing",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "7",
          questions: [
            {
              id: "coshh-1-7",
              question: "Which of the following is a form that a hazardous substance can take?",
              options: [
              "Noise",
              "Gas",
              "Heat",
              "Vibration",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-7",
              question: "Which of the following is a liquid hazardous substance?",
              options: [
              "Bleach",
              "Dust cloud",
              "Vapour",
              "Fume",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-3-7",
              question: "Which short-term health effect may follow exposure to a hazardous substance?",
              options: [
              "Nausea",
              "Improved circulation",
              "Better eyesight",
              "Increased strength",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-7",
              question: "Which route of entry involves hazardous substances getting into cuts or punctures?",
              options: [
              "Ingestion",
              "Injection",
              "Absorption",
              "Inhalation",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "8",
          questions: [
            {
              id: "coshh-1-8",
              question: "Which example shows a hazardous substance in solid form?",
              options: [
              "Vapour",
              "Powder",
              "Mist",
              "Steam",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-8",
              question: "Which long-term effect may follow repeated exposure to hazardous substances?",
              options: [
              "Cancer",
              "Sunburn",
              "Tooth decay",
              "Improved lung function",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-3-8",
              question: "Which effect is most associated with some corrosive substances?",
              options: [
              "Skin burns",
              "Better grip",
              "Improved alertness",
              "Muscle growth",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-8",
              question: "Eating food with contaminated hands may lead to:",
              options: [
              "Inhalation",
              "Ingestion",
              "Absorption",
              "Elimination",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "9",
          questions: [
            {
              id: "coshh-1-9",
              question: "Which health effect may result from exposure to hazardous substances?",
              options: [
              "Improved breathing",
              "Skin irritation",
              "Better vision",
              "Increased appetite",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-9",
              question: "Exposure to hazardous substances may affect health by causing:",
              options: [
              "Respiratory conditions",
              "Better stamina",
              "Faster healing",
              "Improved concentration",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-3-9",
              question: "A hazardous substance entering through the skin is known as:",
              options: [
              "Inhalation",
              "Ingestion",
              "Absorption",
              "Reflection",
              ],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-9",
              question: "What should happen at the end of the risk assessment process?",
              options: [
              "Controls should be reviewed to ensure they remain effective",
              "The assessment should be discarded",
              "All substances should be removed automatically",
              "PPE should always be increased",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "10",
          questions: [
            {
              id: "coshh-1-10",
              question: "Which is a route by which hazardous substances can enter the body?",
              options: [
              "Reflection",
              "Inhalation",
              "Hearing",
              "Stretching",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-10",
              question: "Swallowing a hazardous substance is known as:",
              options: [
              "Injection",
              "Inhalation",
              "Ingestion",
              "Absorption",
              ],
              correctAnswer: 2,
            },
            {
              id: "coshh-3-10",
              question: "Breathing in harmful dust is an example of:",
              options: [
              "Ingestion",
              "Injection",
              "Inhalation",
              "Absorption",
              ],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-10",
              question: "Which is part of a standard risk assessment process?",
              options: [
              "Recording findings",
              "Ignoring low-likelihood hazards",
              "Avoiding consultation",
              "Replacing all substances immediately",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "11",
          questions: [
            {
              id: "coshh-1-11",
              question: "If a contaminated sharp object pierces the skin, this is known as:",
              options: [
              "Absorption",
              "Ingestion",
              "Injection",
              "Inhalation",
              ],
              correctAnswer: 2,
            },
            {
              id: "coshh-2-11",
              question: "What should happen after risks have been evaluated?",
              options: [
              "Findings should be recorded and controls implemented",
              "The substance should always be banned",
              "Labels should be removed",
              "Staff should decide individually what to do",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-3-11",
              question: "Which step comes before recording findings in a risk assessment?",
              options: [
              "Identify hazards and evaluate risks",
              "Dispose of all substances",
              "Train only new starters",
              "Call the supplier",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-11",
              question: "Risk assessments contribute to safety by:",
              options: [
              "Helping stop accidents before they happen",
              "Replacing emergency procedures",
              "Removing the need for labels",
              "Focusing only on severe injuries after the event",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "12",
          questions: [
            {
              id: "coshh-1-12",
              question: "What is the first step in the risk assessment process?",
              options: [
              "Record findings",
              "Review controls",
              "Identify hazards",
              "Buy PPE",
              ],
              correctAnswer: 2,
            },
            {
              id: "coshh-2-12",
              question: "Why should risk assessments be reviewed?",
              options: [
              "To make paperwork longer",
              "To check that controls remain effective",
              "To avoid training staff",
              "To replace incident reporting",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-12",
              question: "Why are risk assessments important in COSHH?",
              options: [
              "They remove the need for procedures",
              "They help prevent harm by controlling exposure",
              "They ensure all substances are banned",
              "They replace labels",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-4-12",
              question: "Which control measure is lowest in the hierarchy?",
              options: [
              "Elimination",
              "Substitution",
              "Engineering controls",
              "PPE",
              ],
              correctAnswer: 3,
            },
          ],
        },
        {
          ac: "13",
          questions: [
            {
              id: "coshh-1-13",
              question: "After identifying hazards, the next stage is to:",
              options: [
              "Ignore low-level risks",
              "Evaluate the risks and decide controls",
              "Dispose of all substances",
              "Call emergency services",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-13",
              question: "Risk assessments reduce accidents because they:",
              options: [
              "Delay action until an incident occurs",
              "Help identify hazards before harm happens",
              "Remove all responsibility from staff",
              "Focus only on PPE",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-13",
              question: "Risk assessments support safer work by:",
              options: [
              "Waiting for an accident before acting",
              "Helping employers decide suitable controls",
              "Focusing on cost only",
              "Avoiding staff consultation",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-4-13",
              question: "Changing the process so less hazardous substance is produced is an example of:",
              options: [
              "Engineering control",
              "Ingestion control",
              "First aid",
              "Labelling only",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "14",
          questions: [
            {
              id: "coshh-1-14",
              question: "How do risk assessments help reduce ill-health at work?",
              options: [
              "By removing the need for training",
              "By identifying hazards and applying control measures",
              "By focusing only on major accidents",
              "By replacing supervision",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-14",
              question: "Which control comes before PPE in the hierarchy?",
              options: [
              "Substitution",
              "Reporting",
              "Compensation",
              "Inspection only",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-3-14",
              question: "Which is an engineering control?",
              options: [
              "Wearing gloves",
              "Fully enclosing a process",
              "Reducing time spent on a task",
              "Reading a notice",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-4-14",
              question: "Which symbol indicates a substance hazardous to the environment?",
              options: [
              "Flame over circle",
              "Dead tree and fish",
              "Gas cylinder",
              "Exclamation mark only",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "15",
          questions: [
            {
              id: "coshh-1-15",
              question: "What is the main aim of the risk control hierarchy?",
              options: [
              "To ensure PPE is always used first",
              "To eliminate or minimise exposure",
              "To avoid recording incidents",
              "To speed up the task",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-15",
              question: "Replacing a harmful chemical with a less harmful one is called:",
              options: [
              "Elimination",
              "Substitution",
              "Absorption",
              "Isolation failure",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-15",
              question: "Reducing the amount of time workers are exposed is an example of:",
              options: [
              "Administrative control",
              "Elimination",
              "Substitution",
              "Acute toxicity",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-15",
              question: "Which symbol is used for gas under pressure?",
              options: [
              "Gas cylinder",
              "Skull and crossbones",
              "Corrosion",
              "Environment",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "16",
          questions: [
            {
              id: "coshh-1-16",
              question: "Which control measure sits highest in the hierarchy?",
              options: [
              "PPE",
              "Administrative controls",
              "Elimination",
              "Training",
              ],
              correctAnswer: 2,
            },
            {
              id: "coshh-2-16",
              question: "Which symbol is used for substances that are flammable?",
              options: [
              "Flame",
              "Corrosion",
              "Dead tree and fish",
              "Health hazard silhouette",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-3-16",
              question: "Which COSHH symbol warns that a substance is corrosive?",
              options: [
              "Test tubes damaging a hand/surface",
              "Skull and crossbones",
              "Flame",
              "Exploding bomb",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-16",
              question: "Which type of information is especially useful for safe identification of a hazardous substance?",
              options: [
              "Labelling",
              "Staff uniform colour",
              "Delivery driver name",
              "Room booking sheet",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "17",
          questions: [
            {
              id: "coshh-1-17",
              question: "Which COSHH symbol shows acute toxicity?",
              options: [
              "Flame",
              "Skull and crossbones",
              "Exclamation mark",
              "Gas cylinder",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-17",
              question: "Which symbol indicates a substance may cause serious longer-term health effects?",
              options: [
              "Gas cylinder",
              "Serious health hazard silhouette",
              "Exploding bomb",
              "Flame over circle",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-17",
              question: "What should labels on hazardous substances help workers do?",
              options: [
              "Recognise the substance and its hazards",
              "Track payroll",
              "Check holiday entitlement",
              "Identify the cheapest supplier",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-17",
              question: "Why should workers consult the Safety Data Sheet?",
              options: [
              "To check promotional offers",
              "To understand hazards, precautions and emergency action",
              "To compare suppliers only",
              "To avoid reading labels",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "18",
          questions: [
            {
              id: "coshh-1-18",
              question: "Which source should be checked for safe storage, handling and disposal information?",
              options: [
              "Staff rota",
              "Safety Data Sheet",
              "Wage slip",
              "Delivery note only",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-18",
              question: "Which information source helps identify emergency measures and first aid?",
              options: [
              "Product advert",
              "Safety Data Sheet",
              "Delivery schedule",
              "Staff noticeboard",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-18",
              question: "For safe use of a hazardous substance, workers should refer to:",
              options: [
              "Social media comments",
              "Labels and Safety Data Sheets",
              "Verbal rumours only",
              "Cleaning rota alone",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-4-18",
              question: "Which procedure should be in place for hazardous substance incidents?",
              options: [
              "Emergency arrangements for spills and accidents",
              "A rule to clean everything immediately",
              "A policy to ignore near misses",
              "A ban on all reporting",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "19",
          questions: [
            {
              id: "coshh-1-19",
              question: "What is the main purpose of a product label on a hazardous substance?",
              options: [
              "To advertise the brand",
              "To identify hazards and key precautions",
              "To show the price",
              "To record staff signatures",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-19",
              question: "What general procedure should be in place for spillages?",
              options: [
              "Staff improvise each time",
              "Clear emergency procedures and reporting arrangements",
              "Always mop it immediately without checking",
              "Wait until the end of the shift",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-19",
              question: "If there is an accident involving a hazardous substance, procedures should include:",
              options: [
              "Reporting and emergency response arrangements",
              "Deleting all records",
              "Waiting to see if symptoms develop",
              "Continuing work as normal",
              ],
              correctAnswer: 0,
            },
            {
              id: "coshh-4-19",
              question: "Why should near misses involving hazardous substances be reported?",
              options: [
              "Because they show where controls may need improving",
              "Because they always involve injury",
              "Because they replace risk assessments",
              "Because they reduce labelling needs",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "20",
          questions: [
            {
              id: "coshh-1-20",
              question: "What should happen first in an incident involving a hazardous substance?",
              options: [
              "Clean it up immediately without checking",
              "Identify the substance and assess the risk",
              "Restart work as quickly as possible",
              "Dispose of all stock nearby",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-2-20",
              question: "A near miss involving hazardous substances should be:",
              options: [
              "Ignored because nobody was hurt",
              "Reported and dealt with under site procedures",
              "Recorded only if a customer saw it",
              "Left to the next shift",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-20",
              question: "What is the main reason for having COSHH incident procedures?",
              options: [
              "To reduce stock levels",
              "To make sure incidents are dealt with safely and promptly",
              "To avoid all training",
              "To stop labels being used",
              ],
              correctAnswer: 1,
            },
            {
              id: "coshh-4-20",
              question: "Which of the following is part of safe employee practice?",
              options: [
              "Following procedures for storage, handling and disposal",
              "Mixing substances to save time",
              "Removing labels after opening",
              "Using damaged containers until empty",
              ],
              correctAnswer: 0,
            },
          ],
        },
    ],
    "risk-assessment": [
        {
          ac: "1.1a",
          questions: [
            {
              id: "ra-1-1",
              question: "In health and safety, what is a hazard?",
              options: [
              "The likelihood that harm will occur",
              "Anything with the potential to cause harm",
              "A written accident report",
              "A completed training record",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-1",
              question: "Which option best describes a hazard at work?",
              options: [
              "The possibility that someone may be harmed",
              "Something that can cause injury or ill health",
              "A completed risk matrix",
              "An accident that has already happened",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.1b",
          questions: [
            {
              id: "ra-1-2",
              question: "What does the term risk mean in relation to health and safety?",
              options: [
              "A type of control measure",
              "The chance that a hazard may cause harm",
              "A legal document",
              "A workplace injury",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-2",
              question: "In workplace safety, risk refers to:",
              options: [
              "A list of control measures",
              "The likelihood and severity of harm from a hazard",
              "A warning sign",
              "A legal duty only",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.1c",
          questions: [
            {
              id: "ra-1-3",
              question: "Which statement best defines an accident?",
              options: [
              "An unplanned event that results in injury or damage",
              "A dangerous substance on site",
              "A hazard that has been removed",
              "A planned emergency procedure",
              ],
              correctAnswer: 0,
            },
            {
              id: "ra-2-3",
              question: "An accident is best described as:",
              options: [
              "A hazard that has been reported",
              "An undesired event causing harm, loss or damage",
              "A near miss recorded in the accident book",
              "A training failure",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.1d",
          questions: [
            {
              id: "ra-1-4",
              question: "What is a near miss?",
              options: [
              "An incident causing major injury",
              "An event that could have caused harm but did not",
              "A formal inspection",
              "A written method statement",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-4",
              question: "Which example best shows a near miss?",
              options: [
              "A worker breaks a finger using machinery",
              "A box falls from a shelf but lands without injuring anyone",
              "A spill causes a slip injury",
              "A worker receives first aid for a cut",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.1e",
          questions: [
            {
              id: "ra-1-5",
              question: "What is a risk assessment?",
              options: [
              "A list of employees on shift",
              "A process for identifying hazards and deciding suitable controls",
              "A maintenance record",
              "A first-aid plan",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-5",
              question: "Why is a risk assessment carried out?",
              options: [
              "To discipline employees",
              "To identify hazards and decide how risks will be controlled",
              "To reduce insurance paperwork only",
              "To replace workplace inspections",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.1f",
          questions: [
            {
              id: "ra-1-6",
              question: "What is the purpose of the risk control hierarchy?",
              options: [
              "To rank employees by responsibility",
              "To show the preferred order of control measures",
              "To record accidents by date",
              "To identify who needs training first",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-6",
              question: "The hierarchy of control is used to:",
              options: [
              "Choose control measures in order of effectiveness",
              "Record who is responsible for accidents",
              "Rank hazards by colour",
              "Show who signs a policy",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.1g",
          questions: [
            {
              id: "ra-1-7",
              question: "If a risk assessment is described as suitable and sufficient, it means it:",
              options: [
              "Has been completed quickly",
              "Covers the significant hazards and appropriate controls",
              "Has been signed by all staff",
              "Contains only legal terms",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-7",
              question: "A suitable and sufficient risk assessment should:",
              options: [
              "Include all trivial details but ignore major issues",
              "Address the significant hazards and relevant controls",
              "Be written in complex legal language",
              "Be completed only after an incident",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.1h",
          questions: [
            {
              id: "ra-1-8",
              question: "In risk assessment, competence means having:",
              options: [
              "Access to PPE only",
              "The right level of knowledge, training and experience",
              "Management authority",
              "A copy of the accident book",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-8",
              question: "A competent person carrying out a risk assessment should have:",
              options: [
              "Only managerial authority",
              "Appropriate training, knowledge and experience",
              "The longest service in the organisation",
              "Access to all company records",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.1i",
          questions: [
            {
              id: "ra-1-9",
              question: "The phrase so far as is reasonably practicable means:",
              options: [
              "No money should ever be spent on safety",
              "Risk should be reduced unless the cost is grossly disproportionate to the benefit",
              "All risks can be ignored if work is urgent",
              "Only simple controls should be used",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-9",
              question: "Reducing risk so far as is reasonably practicable means:",
              options: [
              "Doing nothing unless an accident happens",
              "Balancing the level of risk against the time, trouble and cost of controls",
              "Using the cheapest controls available",
              "Only controlling risks that are easy to fix",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.2",
          questions: [
            {
              id: "ra-1-10",
              question: "Which of the following is an employer duty in relation to risk assessment?",
              options: [
              "Leaving staff to identify hazards without support",
              "Ensuring significant risks are assessed and controlled",
              "Avoiding written records",
              "Reviewing assessments only after prosecution",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-10",
              question: "What should employers do with risk assessments after an accident or near miss?",
              options: [
              "Archive them permanently",
              "Review and update them if needed",
              "Ignore them if no one was prosecuted",
              "Rewrite them from scratch every time",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "1.2",
          questions: [
            {
              id: "ra-1-11",
              question: "If an organisation has 5 or more employees, what is normally required of a risk assessment?",
              options: [
              "It must be approved by a client",
              "It must be written down",
              "It must be completed daily",
              "It must be sent to the police",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-11",
              question: "Which of the following is part of employer duty in relation to risk assessment?",
              options: [
              "Consulting employees and/or their representatives",
              "Keeping the findings confidential from employees",
              "Avoiding written records",
              "Leaving precautions to individual judgement",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.3",
          questions: [
            {
              id: "ra-1-12",
              question: "A major cause of workplace injury is:",
              options: [
              "Effective housekeeping",
              "Slips, trips and falls",
              "Good supervision",
              "Suitable training",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-12",
              question: "Which of the following is a common cause of work-related fatalities?",
              options: [
              "Being struck by moving vehicles",
              "Reading safety signs",
              "Wearing PPE",
              "Completing inductions",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.3",
          questions: [
            {
              id: "ra-1-13",
              question: "Which of the following is commonly linked to work-related ill health?",
              options: [
              "Exposure to harmful substances",
              "Clear signage",
              "Safe systems of work",
              "Proper maintenance",
              ],
              correctAnswer: 0,
            },
            {
              id: "ra-2-13",
              question: "Work-related ill health may be caused by:",
              options: [
              "Exposure to noise, dust or hazardous substances",
              "Good welfare arrangements",
              "Effective risk control",
              "Proper supervision",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.4",
          questions: [
            {
              id: "ra-1-14",
              question: "Which of the following is a financial cost of work-related accidents?",
              options: [
              "Loss of reputation",
              "Insurance increases and lost productivity",
              "Breach of moral duty",
              "Damage to staff morale only",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-14",
              question: "Which of the following is a legal cost of an accident at work?",
              options: [
              "Investigation, prosecution or fines",
              "Staff anxiety only",
              "Reduced morale",
              "Time spent in induction",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.4",
          questions: [
            {
              id: "ra-1-15",
              question: "What is meant by the moral cost of work-related ill health?",
              options: [
              "The cost of replacing damaged tools",
              "The human impact on injured workers and families",
              "The fine issued by a court",
              "The price of legal advice",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-15",
              question: "How does risk assessment help prevent ill health at work?",
              options: [
              "By identifying harmful exposures and suitable controls",
              "By removing all need for monitoring",
              "By replacing safe systems of work",
              "By focusing only on accidents",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.5",
          questions: [
            {
              id: "ra-1-16",
              question: "What is the main role of risk assessment in preventing accidents?",
              options: [
              "To predict staff absences",
              "To identify hazards before they cause harm",
              "To replace all training",
              "To remove the need for supervision",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-16",
              question: "A good risk assessment should ensure that:",
              options: [
              "Only financial risks are considered",
              "Current controls are reasonable and remaining risk is reduced as low as reasonably practicable",
              "Only managers see the results",
              "It is never changed once completed",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "2.1",
          questions: [
            {
              id: "ra-1-17",
              question: "Which is a requirement of a risk assessment?",
              options: [
              "It should focus only on hazards that caused previous accidents",
              "It should identify who may be harmed",
              "It should be completed by employees only",
              "It should not be reviewed once signed",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-17",
              question: "After identifying hazards and deciding who might be harmed, what is the next step?",
              options: [
              "Evaluate the risks and decide on precautions",
              "Buy PPE immediately",
              "Remove all equipment",
              "Record findings before checking controls",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "2.2",
          questions: [
            {
              id: "ra-1-18",
              question: "Which step comes first in a simple risk assessment process?",
              options: [
              "Review and revise",
              "Identify the hazards",
              "Record the findings",
              "Consult insurers",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-18",
              question: "Which of the following is an administrative control?",
              options: [
              "Elimination",
              "Training and safe systems of work",
              "Substitution",
              "Enclosure",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "2.3",
          questions: [
            {
              id: "ra-1-19",
              question: "Which control measure sits highest in the hierarchy of control?",
              options: [
              "PPE",
              "Elimination",
              "Signs",
              "Training",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-19",
              question: "Which control measure is generally used last in the hierarchy?",
              options: [
              "PPE",
              "Engineering controls",
              "Elimination",
              "Substitution",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "2.4",
          questions: [
            {
              id: "ra-1-20",
              question: "A simple method of evaluating risk may use which scale?",
              options: [
              "Safe, unsafe, dangerous",
              "Low, medium, high",
              "Cheap, moderate, expensive",
              "Minor, average, complete",
              ],
              correctAnswer: 1,
            },
            {
              id: "ra-2-20",
              question: "Why is a simple risk evaluation method useful?",
              options: [
              "It helps show whether control measures reduce risk",
              "It replaces the need to identify hazards",
              "It removes the need to review assessments",
              "It is only used after an accident",
              ],
              correctAnswer: 0,
            },
          ],
        },
    ],
  },
  "water-safety": {
    "pool-lifeguard": [
        {
          ac: "1.1",
          questions: [
            {
              id: "pl-1-1",
              question: "What is one of the lifeguard’s main responsibilities?",
              options: [
              "Selling memberships",
              "Accident prevention",
              "Repairing plant equipment",
              "Setting pool prices",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-1-2",
              question: "Professionalism as a lifeguard may include:",
              options: [
              "Punctuality and correct uniform",
              "Ignoring customers",
              "Avoiding team communication",
              "Leaving poolside without cover",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-1-3",
              question: "Teamwork is important for lifeguards because it:",
              options: [
              "Helps maintain safe and smooth pool operation",
              "Removes the need for supervision",
              "Allows lifeguards to ignore customers",
              "Replaces the EAP",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-1-4",
              question: "Which statement best reflects one of the core responsibilities of a pool lifeguard?",
              options: [
              "Setting ticket prices",
              "Preventing accidents before they happen",
              "Servicing filtration equipment",
              "Writing payroll reports",
              ],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "2.1",
          questions: [
            {
              id: "pl-2-1",
              question: "Which of the following would usually be included in the Normal Operating Plan?",
              options: [
              "A customer’s holiday details",
              "Lifeguard duties and responsibilities",
              "Payroll procedures",
              "Staff uniform sizes",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-2-2",
              question: "Which topic would normally sit within the NOP?",
              options: [
              "Safe systems of work",
              "Employee mortgage advice",
              "Supplier birthdays",
              "Holiday booking forms",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-2-3",
              question: "Which NOP area would help a lifeguard understand daily work instructions?",
              options: [
              "Detailed work instructions",
              "Staff holiday forms",
              "Wage records",
              "Catering menu",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-2-4",
              question: "Which topic would normally be included in the Normal Operating Plan?",
              options: [
              "Lifeguard duties and responsibilities",
              "Staff holiday destinations",
              "Membership direct debits",
              "Retail stock levels",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "2.2",
          questions: [
            {
              id: "pl-3-1",
              question: "Which incident would normally be covered by the Emergency Action Plan?",
              options: [
              "A routine stock check",
              "Discovery of a casualty in the water",
              "Staff rota changes",
              "Lost property enquiries",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-3-2",
              question: "Which of the following may be included in an EAP?",
              options: [
              "Fire and evacuation",
              "Payroll deadlines",
              "Shift swaps",
              "Reception sales targets",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-3-3",
              question: "Which contamination incident may be covered by the EAP?",
              options: [
              "Faecal contamination",
              "Lost goggles",
              "Wet towel on a chair",
              "Empty first aid box checklist",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-3-4",
              question: "Which of the following would usually be covered in the Emergency Action Plan?",
              options: [
              "A serious injury to a member of the public",
              "A timetable request for swimming lessons",
              "End-of-day cleaning rota only",
              "Café pricing changes",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "2.3",
          questions: [
            {
              id: "pl-4-1",
              question: "Which policy area may affect the role of a lifeguard?",
              options: [
              "Equality and diversity",
              "Mortgage policy",
              "Vehicle taxation",
              "Pension contributions",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-4-2",
              question: "Which other policy can influence lifeguard practice?",
              options: [
              "Waste management policy",
              "Car leasing policy",
              "Staff discount policy",
              "Uniform laundry policy",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-4-3",
              question: "Which policy principle may affect lifeguard decision-making?",
              options: [
              "Environmental policy",
              "Mortgage repayment policy",
              "Private holiday policy",
              "Sales bonus policy",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-4-4",
              question: "Which policy principle may directly affect how a lifeguard treats pool users?",
              options: [
              "Equality and diversity",
              "Car parking permits",
              "Payroll processing",
              "Uniform laundry schedule",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "3.1",
          questions: [
            {
              id: "pl-5-1",
              question: "Under health and safety law, an employer should:",
              options: [
              "Leave safety decisions entirely to staff",
              "Provide a safe working environment",
              "Ignore minor hazards",
              "Avoid staff training",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-5-2",
              question: "An employer’s duty of care includes:",
              options: [
              "Providing information, instruction and support for safety",
              "Leaving all hazards unmanaged",
              "Allowing unsafe equipment to remain in use",
              "Preventing staff from reporting issues",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-5-3",
              question: "Employers have responsibility to:",
              options: [
              "Provide safe equipment and safe systems",
              "Avoid maintenance checks",
              "Leave training optional for all staff",
              "Ignore near misses",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-5-4",
              question: "Under health and safety law, an employer is expected to:",
              options: [
              "Provide a safe place of work",
              "Leave all safety decisions to staff",
              "Avoid formal training",
              "Ignore minor defects",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "3.2",
          questions: [
            {
              id: "pl-6-1",
              question: "Which is a key employee responsibility?",
              options: [
              "Setting admission prices",
              "Taking reasonable care for health and safety",
              "Rewriting the NOP alone",
              "Approving pool design changes",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-6-2",
              question: "Under health and safety law, employees must:",
              options: [
              "Take reasonable care and cooperate with safety arrangements",
              "Rewrite legislation",
              "Inspect chemicals without training",
              "Approve risk assessments for the whole site",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-6-3",
              question: "Employees should report:",
              options: [
              "Hazards and defects affecting safety",
              "Only customer compliments",
              "Only staffing issues unrelated to safety",
              "Pool temperature preferences",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-6-4",
              question: "Which action is part of an employee’s responsibility?",
              options: [
              "Taking reasonable care of themselves and others",
              "Rewriting legal guidance",
              "Setting pool capacity limits alone",
              "Approving all emergency procedures",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "3.3",
          questions: [
            {
              id: "pl-7-1",
              question: "The Management of Health and Safety at Work Regulations require employers to consider:",
              options: [
              "Marketing plans only",
              "Risk assessment, capability and training",
              "Social media activity",
              "Membership targets",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-7-2",
              question: "The Management Regulations are relevant because they cover:",
              options: [
              "Staff social events",
              "Risk assessment and staff capability",
              "Advertising campaigns",
              "Building insurance only",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-7-3",
              question: "Training is relevant under the Management Regulations because staff must be:",
              options: [
              "Competent for their role",
              "Able to swim the fastest",
              "Responsible for all legal interpretation",
              "Free to ignore procedures",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-7-4",
              question: "The Management of Health and Safety at Work Regulations are relevant because they require attention to:",
              options: [
              "Risk assessment, staff capability and training",
              "Customer advertising campaigns",
              "Retail sales targets",
              "Water temperature preferences only",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "3.4",
          questions: [
            {
              id: "pl-8-1",
              question: "Swimming pool guidance is relevant because it helps operators:",
              options: [
              "Increase retail sales",
              "Maintain safe supervision standards",
              "Reduce water use only",
              "Change lesson prices",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-8-2",
              question: "HSE swimming pool guidance is important because it supports:",
              options: [
              "Safe operation and supervision",
              "Only customer complaints handling",
              "Retail display layout",
              "Swimwear sales",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-8-3",
              question: "BS EN 15288 guidance is relevant to pools because it covers:",
              options: [
              "Safety requirements for design and operation",
              "Social media marketing",
              "Café opening times",
              "Payroll compliance",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-8-4",
              question: "Why is recognised swimming pool guidance important to pool operators?",
              options: [
              "It supports safe operation and supervision",
              "It replaces all local procedures",
              "It is only used for pool design marketing",
              "It applies only to outdoor beaches",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "4.1",
          questions: [
            {
              id: "pl-9-1",
              question: "Which pool feature may create a hazard if not managed correctly?",
              options: [
              "Noticeboard",
              "Starting blocks",
              "Reception desk",
              "Vending machine",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-9-2",
              question: "Which item could become hazardous if damaged or badly positioned?",
              options: [
              "Lane rope",
              "Noticeboard pin",
              "Office mug",
              "Reception lamp",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-9-3",
              question: "Which feature may create a hazard if operated incorrectly?",
              options: [
              "Movable floor",
              "Staff noticeboard",
              "Office shelf",
              "Vending machine sign",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-9-4",
              question: "Which pool item may present a hazard if incorrectly used or poorly maintained?",
              options: [
              "Pool steps",
              "Reception leaflet",
              "Staff noticeboard",
              "Office computer",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "4.2",
          questions: [
            {
              id: "pl-10-1",
              question: "Before opening the pool, a visual safety check should include:",
              options: [
              "Checking water quality",
              "Counting café sales",
              "Reviewing marketing leaflets",
              "Ordering uniforms",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-10-2",
              question: "A pre-opening visual safety check should include inspection of:",
              options: [
              "Safety equipment and alarms",
              "Café chairs only",
              "Car park markings only",
              "Staff lockers only",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-10-3",
              question: "Which is part of a pre-opening visual check?",
              options: [
              "Looking for hazards on poolside",
              "Counting locker keys only",
              "Reviewing staff appraisals",
              "Updating the café menu",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-10-4",
              question: "A visual safety check before opening should include:",
              options: [
              "Checking safety equipment and alarms",
              "Counting café stock",
              "Reviewing staff payslips",
              "Ordering stationery",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "4.3",
          questions: [
            {
              id: "pl-11-1",
              question: "Why are cleaning duties important in a pool environment?",
              options: [
              "They replace supervision",
              "They help reduce slips and contamination risks",
              "They increase admissions",
              "They remove the need for signage",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-11-2",
              question: "Cleaning duties support pool safety because they help:",
              options: [
              "Prevent slips and maintain hygiene",
              "Reduce the need for rescue equipment",
              "Remove the need for risk assessment",
              "Increase noise levels",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-11-3",
              question: "Cleaning duties matter because they help keep:",
              options: [
              "The environment hygienic and serviceable",
              "Membership fees low",
              "Marketing posters bright",
              "Office paperwork brief",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-11-4",
              question: "Why are cleaning duties important in pool safety?",
              options: [
              "They help reduce hygiene and slip risks",
              "They replace the need for supervision",
              "They remove the need for PPE",
              "They guarantee no incidents",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "4.4",
          questions: [
            {
              id: "pl-12-1",
              question: "When handling pool chemicals, suitable PPE is important because it:",
              options: [
              "Improves staff appearance",
              "Helps protect against chemical exposure",
              "Replaces safe storage",
              "Makes chemicals weaker",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-12-2",
              question: "PPE for using pool chemicals may include:",
              options: [
              "Suitable gloves and eye protection",
              "Whistle and stopwatch",
              "Flip-flops and shorts only",
              "Towel and goggles for swimming",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-12-3",
              question: "PPE requirements when using chemicals are important to:",
              options: [
              "Reduce exposure to harmful substances",
              "Improve lifeguard rotation",
              "Replace emergency procedures",
              "Increase customer satisfaction scores only",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-12-4",
              question: "Why is suitable PPE needed when handling chemicals?",
              options: [
              "To reduce exposure to hazardous substances",
              "To replace safe storage procedures",
              "To make chemicals easier to carry only",
              "To avoid using labels",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.1",
          questions: [
            {
              id: "pl-13-1",
              question: "Which supervision technique helps a lifeguard systematically observe bathers?",
              options: [
              "Scanning",
              "Filing",
              "Stock rotation",
              "Chlorination",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-13-2",
              question: "Zoning in pool supervision means:",
              options: [
              "Dividing responsibility into defined areas",
              "Closing the pool at intervals",
              "Increasing water temperature",
              "Recording all accidents",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-13-3",
              question: "Passing on vital information during supervision is important because it:",
              options: [
              "Supports continuity of safety cover",
              "Replaces scanning",
              "Is only for customer service",
              "Removes the need for zones",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-13-4",
              question: "Which method of supervision involves systematically watching the water and bathers?",
              options: [
              "Scanning",
              "Filing",
              "Filtering",
              "Recording",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.2",
          questions: [
            {
              id: "pl-14-1",
              question: "One advantage of swimming pool technology is that it can:",
              options: [
              "Replace all lifeguards",
              "Support monitoring and safety systems",
              "Remove the need for training",
              "Eliminate all hazards",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-14-2",
              question: "One advantage of pool technology is that it can:",
              options: [
              "Assist with alarm systems and monitoring",
              "Replace legal duties",
              "Remove the need for lifeguard rotation",
              "Guarantee zero incidents",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-14-3",
              question: "Which is an example of swimming pool technology?",
              options: [
              "Alarm and communication systems",
              "Lost property label",
              "Staff rota board",
              "Café till receipt",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-14-4",
              question: "One benefit of swimming pool technology is that it can:",
              options: [
              "Support safety monitoring",
              "Eliminate the need for lifeguards",
              "Remove all hazards",
              "Replace communication between staff",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.3",
          questions: [
            {
              id: "pl-15-1",
              question: "Which is a common swimming pool hazard?",
              options: [
              "Poolside running",
              "Locked office drawer",
              "Completed timetable",
              "Dry noticeboard",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-15-2",
              question: "Which environment may create particular pool hazards?",
              options: [
              "Free-form leisure pool",
              "Locked office",
              "Empty classroom",
              "Dry store room",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-15-3",
              question: "Which hazard is associated with certain pool designs?",
              options: [
              "Diving pit risk",
              "Office stationery",
              "Dry corridor carpet",
              "Staff room kettle",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-15-4",
              question: "Which of the following is a common swimming pool hazard?",
              options: [
              "Running on poolside",
              "Quiet office work",
              "Folded towels on a shelf",
              "Completed attendance sheets",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.4",
          questions: [
            {
              id: "pl-16-1",
              question: "Lane swimming may require different supervision from a play session because:",
              options: [
              "The activities create different risks",
              "Lifeguards prefer lane swimming",
              "It is always quieter",
              "It removes the need for zoning",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-16-2",
              question: "Which activity may require altered supervision methods because of participant movement and behaviour?",
              options: [
              "Play session",
              "Staff briefing",
              "Stock order",
              "Reception handover",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-16-3",
              question: "Which feature may require a specific supervision method because users move quickly through it?",
              options: [
              "Water slide or flume",
              "Reception desk",
              "Changing room bench",
              "Office door",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-16-4",
              question: "Why may supervision methods differ between lane swimming and a play session?",
              options: [
              "The activities create different risks and behaviours",
              "Lane swimming needs no supervision",
              "Play sessions are always quieter",
              "Pool depth becomes irrelevant",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.5",
          questions: [
            {
              id: "pl-17-1",
              question: "Lifeguard numbers may need to increase during:",
              options: [
              "A quiet pool closure",
              "An inflatable session",
              "A staff meeting",
              "Routine filing",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-17-2",
              question: "What could affect the number of lifeguards needed?",
              options: [
              "Type of activity being supervised",
              "Staff favourite shift",
              "Café menu",
              "Reception opening time",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-17-3",
              question: "Lifeguard numbers may change because of:",
              options: [
              "Pool features and activity type",
              "Poster design",
              "Cleaning chemical brand only",
              "Staff birthdays",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-17-4",
              question: "Which factor may affect how many lifeguards are needed?",
              options: [
              "The type of activity taking place",
              "The colour of staff uniform",
              "Reception opening hours only",
              "The age of the building only",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.6",
          questions: [
            {
              id: "pl-18-1",
              question: "Which factor could significantly reduce a lifeguard’s field of vision?",
              options: [
              "Good lighting",
              "Glare from windows",
              "Empty poolside bins",
              "Quiet reception music",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-18-2",
              question: "Which condition may reduce visibility through the water?",
              options: [
              "Poor water clarity",
              "Correct signage",
              "Empty bins",
              "Quiet music",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-18-3",
              question: "Which factor may make it harder to see casualties below the surface?",
              options: [
              "Bathers and activity levels",
              "Staff shoes",
              "Reception noise",
              "Noticeboard wording",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-18-4",
              question: "Which factor could significantly reduce a lifeguard’s field of vision?",
              options: [
              "Glare on the water surface",
              "Clear signage",
              "A tidy plant room",
              "A full first aid kit",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.7",
          questions: [
            {
              id: "pl-19-1",
              question: "A key purpose of lifeguard rotation is to:",
              options: [
              "Help maintain concentration and vigilance",
              "Give customers directions to reception",
              "Reduce chemical checks",
              "Replace team communication",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-19-2",
              question: "Lifeguard rotation helps by:",
              options: [
              "Reducing fatigue and maintaining alertness",
              "Avoiding all communication",
              "Replacing NOP training",
              "Increasing crowding",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-19-3",
              question: "The principle of rotation is linked to:",
              options: [
              "Maintaining concentration over time",
              "Selling more sessions",
              "Completing payroll on time",
              "Reducing cleaning duties",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-19-4",
              question: "Lifeguard rotations are used mainly to:",
              options: [
              "Maintain concentration and alertness",
              "Avoid customer contact",
              "Reduce communication between staff",
              "Replace zoning",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.8",
          questions: [
            {
              id: "pl-20-1",
              question: "A lifeguard may be required to supervise which type of zone?",
              options: [
              "Shared zone",
              "Retail zone",
              "Finance zone",
              "Social zone",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-20-2",
              question: "When might a shared zone be used?",
              options: [
              "When supervision responsibility is split across a larger or changing area",
              "Only when the pool is empty",
              "Only in reception",
              "Only during staff breaks",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-20-3",
              question: "An individual zone is one that:",
              options: [
              "Is supervised by a single lifeguard",
              "Covers only dry-side areas",
              "Is closed to bathers",
              "Belongs to reception staff",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-20-4",
              question: "A lifeguard supervising a designated section alone is working in a:",
              options: [
              "Specific individual zone",
              "Dry-side admin zone",
              "Shared retail zone",
              "Maintenance zone",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "7.1",
          questions: [
            {
              id: "pl-21-1",
              question: "Which is a key component of effective customer communication?",
              options: [
              "Clear instructions",
              "Raised voice at all times",
              "Technical jargon only",
              "Silence",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-21-2",
              question: "Active listening in customer communication means:",
              options: [
              "Paying attention and responding appropriately",
              "Interrupting quickly",
              "Speaking over the customer",
              "Ignoring questions",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-21-3",
              question: "Open questions can be useful in customer communication because they:",
              options: [
              "Help gather fuller information",
              "Prevent customers from speaking",
              "Replace all whistle signals",
              "Always shorten conversations",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-21-4",
              question: "Which is a key feature of effective communication with customers?",
              options: [
              "Clear and confident instructions",
              "Ignoring questions during busy periods",
              "Technical language only",
              "Avoiding eye contact completely",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "7.2",
          questions: [
            {
              id: "pl-22-1",
              question: "Which is a recognised communication method for lifeguards?",
              options: [
              "Hand signals",
              "Personal email",
              "Newsletter design",
              "Social media posting",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-22-2",
              question: "Which item can be used as a customer communication method?",
              options: [
              "Whistle",
              "Mop bucket",
              "Membership card",
              "Chlorine drum",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-22-3",
              question: "Which communication method may be used to attract immediate attention?",
              options: [
              "Whistle signal",
              "Payslip",
              "Maintenance log",
              "Pool timetable",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-22-4",
              question: "Which method can a lifeguard use to communicate quickly on poolside?",
              options: [
              "Whistle signal",
              "Payroll form",
              "Purchase order",
              "Membership invoice",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "7.3",
          questions: [
            {
              id: "pl-23-1",
              question: "When providing customer feedback, a lifeguard should:",
              options: [
              "Remain calm and professional",
              "Ignore the customer",
              "Blame another team member",
              "Use sarcasm",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-23-2",
              question: "When responding to customer feedback, a lifeguard should:",
              options: [
              "Listen and respond professionally",
              "Argue immediately",
              "Walk away",
              "Mock the concern",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-23-3",
              question: "The role of a lifeguard in customer feedback includes:",
              options: [
              "Providing clear, respectful information",
              "Ignoring complaints entirely",
              "Offering legal advice",
              "Blaming the customer",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-23-4",
              question: "When giving feedback to a customer, a lifeguard should be:",
              options: [
              "Professional and respectful",
              "Sarcastic and abrupt",
              "Dismissive if busy",
              "Silent unless challenged",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "2.2",
          questions: [
            {
              id: "pl-24-1",
              question: "Early intervention means:",
              options: [
              "Waiting for an emergency to become serious",
              "Proactively dealing with risks before they worsen",
              "Avoiding communication with customers",
              "Leaving minor issues to reception",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-24-2",
              question: "The principle of early intervention is important because it can:",
              options: [
              "Prevent a situation from developing into an emergency",
              "Eliminate all need for rescue skills",
              "Replace supervision techniques",
              "Avoid customer communication",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-24-3",
              question: "Early intervention in a pool context could involve:",
              options: [
              "Challenging risky behaviour before an incident occurs",
              "Waiting until a rescue is needed",
              "Leaving supervision to technology only",
              "Closing the pool after every warning",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-24-4",
              question: "In pool emergencies, early intervention means:",
              options: [
              "Acting before a developing situation becomes more serious",
              "Waiting until a rescue is unavoidable",
              "Avoiding all verbal warnings",
              "Allowing poor behaviour to continue",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.1",
          questions: [
            {
              id: "pl-25-1",
              question: "One responsibility of a lifeguard acting as a first aider is to:",
              options: [
              "Dispense prescription medicine",
              "Provide appropriate first aid within training",
              "Diagnose medical conditions",
              "Ignore minor incidents",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-25-2",
              question: "A first aider’s role includes:",
              options: [
              "Summoning appropriate assistance when needed",
              "Offering prescription drugs",
              "Diagnosing illnesses independently",
              "Ignoring post-incident stress",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-25-3",
              question: "Which is part of the first aider role?",
              options: [
              "Prioritising treatment appropriately",
              "Prescribing antibiotics",
              "Ignoring infection control",
              "Guaranteeing casualty recovery",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-25-4",
              question: "Which is one of the first aider responsibilities of a pool lifeguard?",
              options: [
              "Prioritising treatment within their training",
              "Diagnosing complex illnesses",
              "Prescribing medication",
              "Ignoring post-incident stress",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.2",
          questions: [
            {
              id: "pl-26-1",
              question: "For an unconscious casualty, consent to first aid is usually:",
              options: [
              "Not needed under any circumstances",
              "Implied",
              "Given only by a friend",
              "Delayed until recovery",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-26-2",
              question: "Consent should be considered:",
              options: [
              "Only once at the end of treatment",
              "On a continual basis when providing first aid",
              "Only if paperwork is available",
              "Only for minor injuries",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-26-3",
              question: "If a conscious casualty refuses help, the first aider should generally:",
              options: [
              "Respect the refusal where appropriate and monitor the situation",
              "Force treatment",
              "Leave without speaking",
              "Start CPR",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-26-4",
              question: "When treating an unresponsive casualty, consent is normally:",
              options: [
              "Implied",
              "Unnecessary in all first aid cases",
              "Given only by a manager",
              "Delayed until the casualty wakes",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.3",
          questions: [
            {
              id: "pl-27-1",
              question: "Which action helps minimise the risk of infection?",
              options: [
              "Wearing gloves where appropriate",
              "Reusing dressings",
              "Leaving sharps on poolside",
              "Avoiding hand hygiene",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-27-2",
              question: "Which is the safest way to dispose of a used needle?",
              options: [
              "In a sharps container",
              "In a standard bin",
              "In a towel",
              "In a paper bag",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-27-3",
              question: "Which item helps reduce cross-infection during rescue breaths?",
              options: [
              "Pocket mask",
              "Towel",
              "Stopwatch",
              "Float",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-27-4",
              question: "Which measure helps minimise risk of cross infection?",
              options: [
              "Using gloves and good hygiene practice",
              "Reusing dressings if clean-looking",
              "Leaving sharps on poolside briefly",
              "Sharing pocket masks between casualties without cleaning",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "1.4",
          questions: [
            {
              id: "pl-28-1",
              question: "Why is accurate recording of accidents, incidents or near misses important?",
              options: [
              "To update café stock",
              "To support investigation and prevention",
              "To advertise services",
              "To increase lesson numbers",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-28-2",
              question: "Recording accidents accurately is important because it helps:",
              options: [
              "Prevent reoccurrence and support investigation",
              "Reduce the need for treatment",
              "Increase sales figures",
              "Replace witness statements",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-28-3",
              question: "Accident and incident records are useful because they:",
              options: [
              "Provide an accurate account of what happened",
              "Replace witness evidence in all cases",
              "Remove the need for debriefing",
              "Are only for customer complaints",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-28-4",
              question: "Why is it important to record accidents, incidents and near misses?",
              options: [
              "To support review and future prevention",
              "To replace first aid treatment",
              "To avoid speaking to witnesses",
              "To increase customer numbers",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "3.6",
          questions: [
            {
              id: "pl-29-1",
              question: "During a seizure, appropriate first aid includes:",
              options: [
              "Restraining the casualty",
              "Protecting the head and timing the seizure",
              "Putting something in the mouth",
              "Giving food immediately",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-29-2",
              question: "What should a first aider avoid doing during a seizure?",
              options: [
              "Timing the seizure",
              "Restraining the casualty",
              "Protecting the head",
              "Removing nearby hazards",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-29-3",
              question: "After a seizure has stopped, the casualty should be:",
              options: [
              "Monitored and given appropriate aftercare",
              "Forced to stand up immediately",
              "Given food while unconscious",
              "Left alone without assessment",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-29-4",
              question: "If a casualty is having a seizure, the first aider should:",
              options: [
              "Protect them from injury and monitor the episode",
              "Hold them down firmly",
              "Put an object in their mouth",
              "Force them to stand quickly afterwards",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "3.7",
          questions: [
            {
              id: "pl-30-1",
              question: "CPR should be started when a casualty is unresponsive and:",
              options: [
              "Breathing normally",
              "Not breathing normally",
              "Talking clearly",
              "Has a minor cut",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-30-2",
              question: "Which breathing pattern may indicate the need for CPR?",
              options: [
              "Normal calm breathing",
              "Infrequent slow gasps",
              "Regular deep breathing",
              "Mild panting after exercise only",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-30-3",
              question: "Which statement about CPR is correct?",
              options: [
              "Agonal gasps are not normal breathing",
              "CPR is only for drowning casualties",
              "CPR should wait for a doctor",
              "CPR is not needed if the casualty is unresponsive",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-30-4",
              question: "CPR should be given when a casualty is unresponsive and:",
              options: [
              "Not breathing normally",
              "Sitting up and speaking",
              "Bleeding slightly from a graze",
              "Asking for water",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.1",
          questions: [
            {
              id: "pl-31-1",
              question: "External bleeding is life-threatening when it is:",
              options: [
              "Minor and already stopped",
              "Severe or uncontrolled",
              "From a small graze only",
              "Dry and sealed",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-31-2",
              question: "Blood spurting from a wound suggests:",
              options: [
              "Minor bleeding",
              "Potential life-threatening bleeding",
              "No need for urgency",
              "A healed wound",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-31-3",
              question: "What makes external bleeding particularly dangerous?",
              options: [
              "It may lead to shock from blood loss",
              "It always stops quickly",
              "It improves circulation",
              "It never needs urgent attention",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-31-4",
              question: "Which type of external bleeding is most likely to be life threatening?",
              options: [
              "Severe uncontrolled bleeding",
              "A small, sealed cut",
              "Slight oozing from a graze",
              "A fading bruise",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "6.1",
          questions: [
            {
              id: "pl-32-1",
              question: "Which is appropriate first aid for a minor graze?",
              options: [
              "Clean and apply a suitable dressing",
              "Apply a hot pack immediately",
              "Ignore it",
              "Use chemical cleaner only",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-32-2",
              question: "Appropriate first aid for a nosebleed usually includes:",
              options: [
              "Leaning forward and pinching the soft part of the nose",
              "Leaning back and swallowing blood",
              "Lying flat with legs raised",
              "Applying heat to the neck",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-32-3",
              question: "First aid for a small splinter may involve:",
              options: [
              "Safe removal if appropriate and cleaning the area",
              "Cutting the skin open",
              "Ignoring pain or redness",
              "Applying a hot compress only",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-32-4",
              question: "What is appropriate first aid for a small cut?",
              options: [
              "Clean it and apply a suitable dressing",
              "Encourage the casualty to ignore it",
              "Apply heat immediately",
              "Immerse it in pool water",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "8.1",
          questions: [
            {
              id: "pl-33-1",
              question: "When taking a casualty history, which information is useful?",
              options: [
              "Favourite colour",
              "Medication and allergies",
              "Income details",
              "Car registration",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-33-2",
              question: "Which mnemonic helps gather casualty history information?",
              options: [
              "SAMPLE",
              "PASS",
              "SAFE",
              "RICE",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-33-3",
              question: "In casualty history taking, the “A” in SAMPLE stands for:",
              options: [
              "Allergies",
              "Age only",
              "Address",
              "Activity session booked",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-33-4",
              question: "Which information is useful when gathering a casualty history?",
              options: [
              "Medication currently being taken",
              "Favourite swimming stroke",
              "Locker number only",
              "Membership type",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "10.1",
          questions: [
            {
              id: "pl-34-1",
              question: "Which is a possible sign of a head injury?",
              options: [
              "Dilated pupil",
              "Itchy arm",
              "Sneezing",
              "Mild thirst",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-34-2",
              question: "Which may indicate a suspected spinal injury?",
              options: [
              "Pain or loss of movement after trauma",
              "Mild cough",
              "Sneezing only",
              "Bruise to the hand",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-34-3",
              question: "Which is a recognised sign that may suggest stroke rather than a minor injury?",
              options: [
              "Facial weakness",
              "Small graze",
              "Mild muscle ache",
              "Sore toe",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-34-4",
              question: "Which may indicate a suspected spinal injury?",
              options: [
              "Pain and loss of movement after trauma",
              "Mild thirst after exercise",
              "Dry skin on the hand",
              "Small bruise on the shin",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "10.2",
          questions: [
            {
              id: "pl-35-1",
              question: "For a suspected serious head injury, a lifeguard should:",
              options: [
              "Encourage the casualty to walk around",
              "Keep head, neck and body aligned and seek urgent help",
              "Give food and drink",
              "Apply a heat pack",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-35-2",
              question: "For a suspected head injury, a lifeguard should seek urgent help if the casualty:",
              options: [
              "Has serious symptoms such as confusion or reduced consciousness",
              "Has a small paper cut",
              "Is hungry",
              "Wants to stand up quickly",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-35-3",
              question: "For a suspected head injury, the casualty should generally be:",
              options: [
              "Monitored carefully and urgent help sought if serious symptoms are present",
              "Given food immediately",
              "Encouraged to dive back in",
              "Forced to keep walking",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-35-4",
              question: "First aid for a suspected head injury should include:",
              options: [
              "Monitoring carefully and seeking urgent help if needed",
              "Giving food straight away",
              "Encouraging the casualty to continue activity",
              "Applying a hot pack to the head",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "11.1",
          questions: [
            {
              id: "pl-36-1",
              question: "With a suspected penetrating chest injury, appropriate first aid includes:",
              options: [
              "Giving the casualty a drink",
              "Helping them into a suitable position and seeking urgent help",
              "Pressing hard directly into the wound with both hands",
              "Asking them to lie flat with legs raised",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-36-2",
              question: "For suspected fractured ribs, first aid may include:",
              options: [
              "Supporting the casualty in a comfortable position and seeking help",
              "Forcing deep breaths",
              "Applying abdominal thrusts",
              "Giving food immediately",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-36-3",
              question: "In a suspected penetrating chest injury, the first aider should:",
              options: [
              "Seek urgent help and manage the casualty carefully",
              "Push hard into the wound cavity",
              "Give a hot drink",
              "Apply a tourniquet to the chest",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-36-4",
              question: "For a suspected fractured rib injury, the casualty should usually be:",
              options: [
              "Helped into a comfortable position and monitored",
              "Forced to lie flat with legs raised",
              "Given abdominal thrusts",
              "Sent back into the water",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "12.1",
          questions: [
            {
              id: "pl-37-1",
              question: "The severity of a burn can be affected by:",
              options: [
              "The casualty’s shoe size",
              "Depth and size of the burn",
              "Their favourite drink",
              "Time of pool opening",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-37-2",
              question: "Which factor can make a burn more severe?",
              options: [
              "Cause of the burn, such as electricity or chemicals",
              "Colour of the casualty’s clothing only",
              "Pool timetable",
              "Room number",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-37-3",
              question: "Which factor affects burn severity?",
              options: [
              "Area of body affected",
              "Lifeguard rota",
              "Pool admission policy",
              "Casualty’s haircut",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-37-4",
              question: "Which factor can affect the severity of a burn?",
              options: [
              "The depth and size of the burn",
              "The casualty’s shoe size",
              "Pool timetable",
              "Lifeguard rota",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "12.2",
          questions: [
            {
              id: "pl-38-1",
              question: "For a thermal burn, first aid should usually include:",
              options: [
              "Cooling the burn with cool running water",
              "Applying butter",
              "Bursting blisters",
              "Covering with cotton wool",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-38-2",
              question: "For a chemical burn to the skin, first aid generally includes:",
              options: [
              "Safe irrigation and following emergency procedures",
              "Applying cream immediately",
              "Covering with ice",
              "Brushing with a towel",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-38-3",
              question: "Which burn type is specifically included in this unit content?",
              options: [
              "Electrical burn",
              "Friction from paper only",
              "Minor shaving rash",
              "Bruising from impact",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-38-4",
              question: "What is a correct first aid response for a burn caused by heat?",
              options: [
              "Cool the area with cool running water",
              "Apply butter to the burn",
              "Burst any blisters",
              "Cover tightly with adhesive tape",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "13.1",
          questions: [
            {
              id: "pl-39-1",
              question: "If a casualty has a chemical eye injury, first aid should include:",
              options: [
              "Immediate irrigation with clean water",
              "Rubbing the eye",
              "Using a dry dressing only",
              "Waiting for symptoms to settle",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-39-2",
              question: "If an object is embedded in the eye, the first aider should:",
              options: [
              "Leave it in place and seek medical help",
              "Remove it with fingers",
              "Ask the casualty to rub the eye",
              "Apply heat",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-39-3",
              question: "For dust in the eye, first aid may include:",
              options: [
              "Irrigation if appropriate and avoiding rubbing",
              "Using tweezers inside the eye",
              "Applying a heat pack",
              "Pressing firmly on the eyeball",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-39-4",
              question: "If a casualty has an embedded object in the eye, the first aider should:",
              options: [
              "Leave it in place and seek medical help",
              "Remove it immediately with fingers",
              "Ask the casualty to rub the eye",
              "Apply pressure directly over the eyeball",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "14.1",
          questions: [
            {
              id: "pl-40-1",
              question: "Which route can poison take to enter the body?",
              options: [
              "Inhalation",
              "Rotation",
              "Reflection",
              "Echo",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-40-2",
              question: "Which route of poisoning involves swallowing a harmful substance?",
              options: [
              "Ingestion",
              "Injection",
              "Absorption",
              "Inhalation",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-40-3",
              question: "Which poisoning route involves substance entry through the skin?",
              options: [
              "Absorption",
              "Rotation",
              "Dilution",
              "Compression",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-40-4",
              question: "Which is a route by which poison may enter the body?",
              options: [
              "Ingestion",
              "Rotation",
              "Reflection",
              "Compression",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "14.2",
          questions: [
            {
              id: "pl-41-1",
              question: "If sudden poisoning is suspected, the first aider should:",
              options: [
              "Encourage vomiting immediately",
              "Seek urgent medical help and follow safe first aid practice",
              "Give the casualty food",
              "Ignore the substance involved",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-41-2",
              question: "In sudden poisoning, why is identifying the substance important?",
              options: [
              "It helps emergency responders provide appropriate advice and treatment",
              "It replaces first aid",
              "It reduces the need to monitor the casualty",
              "It is only for insurance",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-41-3",
              question: "What should a lifeguard avoid in suspected poisoning unless specifically instructed by professionals?",
              options: [
              "Inducing vomiting",
              "Monitoring the casualty",
              "Calling 999/112 when necessary",
              "Checking what was taken",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-41-4",
              question: "In a case of suspected sudden poisoning, the first aider should:",
              options: [
              "Seek urgent help and follow safe first aid practice",
              "Encourage vomiting immediately",
              "Give the casualty food without assessment",
              "Ignore what substance was involved",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "15.1",
          questions: [
            {
              id: "pl-42-1",
              question: "Which is a common sign of anaphylaxis?",
              options: [
              "Swelling of the airway",
              "Mild thirst only",
              "Sore knee",
              "Dry hair",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-42-2",
              question: "Which is a common trigger for anaphylaxis?",
              options: [
              "Certain foods or insect stings",
              "Minor bruising",
              "Cold water only",
              "A cut finger",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-42-3",
              question: "Which symptom may occur in anaphylaxis?",
              options: [
              "Difficulty breathing",
              "Minor bruise only",
              "Tired legs after exercise",
              "Tooth sensitivity",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-42-4",
              question: "Which is a recognised sign of anaphylaxis?",
              options: [
              "Breathing difficulty and swelling",
              "A mild bruise only",
              "Muscle cramp after exercise",
              "Dry lips after swimming",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "15.2",
          questions: [
            {
              id: "pl-43-1",
              question: "Appropriate first aid for anaphylaxis includes:",
              options: [
              "Assisting with an adrenaline auto-injector if available and seeking urgent help",
              "Giving a sugary drink first",
              "Asking the casualty to exercise",
              "Applying ice to both hands only",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-43-2",
              question: "After assisting with an adrenaline auto-injector, the lifeguard should:",
              options: [
              "Seek urgent medical assistance and monitor the casualty",
              "Leave the casualty alone",
              "Give them hot food",
              "Encourage vigorous exercise",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-43-3",
              question: "A casualty with anaphylaxis may need to be:",
              options: [
              "Laid or sat in the most appropriate position and closely monitored while urgent help is arranged",
              "Sent home alone",
              "Given a heat pack",
              "Encouraged to swim slowly",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-43-4",
              question: "Appropriate first aid for a casualty with suspected anaphylaxis includes:",
              options: [
              "Urgent medical help and assistance with an auto-injector if available",
              "Telling them to continue normal activity",
              "Giving them a hot drink first",
              "Leaving them unattended to recover",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "16.1",
          questions: [
            {
              id: "pl-44-1",
              question: "Which group lists major illnesses included in this unit?",
              options: [
              "Stroke, asthma attack and heart attack",
              "Toothache, sunburn and cramp",
              "Sprain, bruise and cut",
              "Hay fever, rash and blisters",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-44-2",
              question: "Which sign may suggest hypoglycaemia?",
              options: [
              "Confusion and trembling",
              "Broken bone and bruising",
              "Headache after suncream",
              "Mild itching only",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-44-3",
              question: "Which major illness may present with chest pain?",
              options: [
              "Heart attack",
              "Small cut",
              "Sprain",
              "Nosebleed",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-44-4",
              question: "Which of the following is a major illness covered in this unit?",
              options: [
              "Stroke",
              "Small splinter",
              "Minor graze",
              "Simple bruise",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "16.2",
          questions: [
            {
              id: "pl-45-1",
              question: "If a casualty is having an asthma attack, a lifeguard should:",
              options: [
              "Lie them flat and give food",
              "Help them use their reliever inhaler as appropriate and monitor",
              "Make them run to improve breathing",
              "Give a heat pack",
              ],
              correctAnswer: 1,
            },
            {
              id: "pl-45-2",
              question: "If a casualty is having a diabetic emergency and is conscious, a lifeguard may:",
              options: [
              "Give a sugary drink if appropriate",
              "Force them to stand",
              "Give a diet drink only",
              "Ignore the symptoms",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-45-3",
              question: "With suspected stroke, first aid should include:",
              options: [
              "Calling 999/112, keeping the casualty comfortable and monitoring",
              "Giving sugary food immediately",
              "Telling them to continue swimming",
              "Applying a bandage to the arm",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-45-4",
              question: "If a casualty is having an asthma attack, the lifeguard should:",
              options: [
              "Help them use their reliever inhaler if appropriate and monitor them",
              "Make them lie flat immediately",
              "Give them food first",
              "Ask them to hold their breath",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "17.1",
          questions: [
            {
              id: "pl-46-1",
              question: "For a casualty who is hyperventilating, first aid should include:",
              options: [
              "Reassuring them and encouraging control of breathing",
              "Forcing them into a paper bag",
              "Giving abdominal thrusts",
              "Cooling a burn",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-46-2",
              question: "Which approach is appropriate for hyperventilation?",
              options: [
              "Calm reassurance and coaching slower breathing",
              "Restraining the casualty",
              "Giving burns treatment",
              "Forcing water into the mouth",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-46-3",
              question: "Hyperventilation can often be helped by:",
              options: [
              "Calm reassurance in a safe environment",
              "Shouting instructions repeatedly",
              "Cooling a burn",
              "Forcing the casualty to lie face down",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-46-4",
              question: "What is an appropriate first aid response for hyperventilation?",
              options: [
              "Reassure the casualty and encourage controlled breathing",
              "Force them into strenuous exercise",
              "Treat for choking in every case",
              "Apply a bandage to the chest",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "18.1",
          questions: [
            {
              id: "pl-47-1",
              question: "A casualty with suspected hypothermia should be:",
              options: [
              "Moved to a warm place and kept warm",
              "Placed under a cold shower",
              "Given ice packs",
              "Left in wet clothes",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-47-2",
              question: "A casualty with heat exhaustion should generally be:",
              options: [
              "Moved to a cool place and cooled appropriately",
              "Wrapped in thick blankets",
              "Left in direct sun",
              "Given hot soup first",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-47-3",
              question: "For suspected heat exhaustion, appropriate care may include:",
              options: [
              "Cooling, rest and fluids if appropriate",
              "Heavy blankets and hot drinks first",
              "Immediate vigorous exercise",
              "Keeping the casualty in the sun",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-47-4",
              question: "A casualty with suspected hypothermia should be:",
              options: [
              "Moved somewhere warm and protected from further heat loss",
              "Left in wet clothing",
              "Placed in cold water",
              "Encouraged to run to warm up",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "2.2",
          questions: [
            {
              id: "pl-48-1",
              question: "Which event is most likely to trigger Emergency Action Plan procedures?",
              options: [
              "A bomb threat or building lockdown",
              "A routine swim lesson booking",
              "A staff lunch break",
              "A timetable update",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-48-2",
              question: "Which NOP topic helps control who may enter and use the pool?",
              options: [
              "Admissions policy",
              "Staff birthdays",
              "Payroll access",
              "Car parking permit list",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-48-3",
              question: "Which practice supports effective scanning?",
              options: [
              "Continuous observation pattern with concentration maintained",
              "Looking only at the deepest point",
              "Watching one swimmer for the whole shift",
              "Talking constantly to colleagues",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-48-4",
              question: "Which additional event may be included in an Emergency Action Plan?",
              options: [
              "Toxic gas emission or chemical spill",
              "Staff uniform order",
              "Lost locker key",
              "Swim lesson booking issue",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "5.4",
          questions: [
            {
              id: "pl-49-1",
              question: "Which activity may need different supervision because equipment changes the risk profile?",
              options: [
              "Inflatable session",
              "Staff induction",
              "Café cleaning",
              "Membership sales",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-49-2",
              question: "Which combination could reduce a lifeguard’s field of vision?",
              options: [
              "Reflection and turbulence",
              "Good lighting and clear water",
              "Empty pool and bright signage",
              "Quiet reception and clean office",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-49-3",
              question: "Which activity is likely to need different supervision because participants may bunch together unpredictably?",
              options: [
              "Wave session",
              "Empty training lane",
              "Staff meeting",
              "Quiet office work",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-49-4",
              question: "Which activity may require altered supervision because users and equipment create additional moving hazards?",
              options: [
              "Inflatable session",
              "Closed pool inspection",
              "Office filing session",
              "Staff lunch break",
              ],
              correctAnswer: 0,
            },
          ],
        },
        {
          ac: "16.1",
          questions: [
            {
              id: "pl-50-1",
              question: "Which sign is strongly associated with stroke?",
              options: [
              "Facial weakness and slurred speech",
              "Itchy ankle and sneezing",
              "Earache and hiccups",
              "Bruising to the shin",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-50-2",
              question: "If a casualty is showing signs of heart attack, first aid includes:",
              options: [
              "Helping them rest in a comfortable position and calling 999/112",
              "Giving food immediately",
              "Making them swim slowly",
              "Applying a cold shower",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-50-3",
              question: "Which of the following may trigger anaphylaxis?",
              options: [
              "Medication",
              "Small bruise",
              "Mild cramp",
              "Cold towel only",
              ],
              correctAnswer: 0,
            },
            {
              id: "pl-50-4",
              question: "Which symptom is strongly linked with stroke?",
              options: [
              "Facial droop with arm weakness",
              "Sore thumb after writing",
              "Mild sunburn on shoulders",
              "Ankle stiffness after walking",
              ],
              correctAnswer: 0,
            },
          ],
        },
    ],
  },
};
