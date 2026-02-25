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
              "To identify hazards and control risks",
              "To order equipment",
              "To record attendance",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_1-2",
            question: "What is the main purpose of a method statement?",
            options: [
              "To outline how work will be carried out safely",
              "To advertise site rules",
              "To replace all training",
              "To record payroll details",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_1-3",
            question: "Which statement best describes the difference between a risk assessment and a method statement?",
            options: [
              "Risk assessments list staff names; method statements list wages",
              "Risk assessments identify hazards; method statements explain safe working steps and controls",
              "Risk assessments are optional; method statements are legal permits",
              "They are exactly the same thing",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_1-4",
            question: "Why are risk assessments and method statements used together?",
            options: [
              "To increase paperwork only",
              "To plan holidays and shifts",
              "To identify risks and explain safe controls for the task",
              "To avoid supervision on site",
            ],
            correctAnswer: 2,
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
              "It is a legal requirement",
              "It is optional guidance only",
              "It is only for large companies",
              "It is only needed after an accident",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_2-2",
            question: "Who is generally responsible for ensuring risk assessments are in place at work?",
            options: [
              "Visitors",
              "Employers",
              "Members of the public",
              "Delivery drivers",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_2-3",
            question: "Which statement is correct about method statements in construction safety?",
            options: [
              "They help demonstrate planned safe systems of work",
              "They are only used for payroll",
              "They remove the need for competence",
              "They are only for office tasks",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_2-4",
            question: "What is a key legal expectation regarding workplace risk control?",
            options: [
              "Hazards should be ignored if work is urgent",
              "Risks should be assessed and controlled appropriately",
              "Only workers decide controls individually",
              "Controls are only needed after enforcement action",
            ],
            correctAnswer: 1,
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
              "Hit by vehicles",
              "Ear infection",
              "Hay fever",
              "Eyestrain",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_3-3",
            question: "Which is a common cause of work-related injury?",
            options: [
              "Slips, trips and falls",
              "Eating lunch too quickly",
              "Wearing clean gloves",
              "Taking breaks",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_3-4",
            question: "Which activity is commonly linked to work-related injuries?",
            options: [
              "Incorrect manual handling",
              "Reading site signs",
              "Signing in at reception",
              "Wearing PPE",
            ],
            correctAnswer: 0,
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
              "Improved morale",
              "Increased injuries and harm",
              "Faster promotions",
              "Lower training needs",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_4-2",
            question: "What can poor health and safety control lead to for a business?",
            options: [
              "Fewer delays in all cases",
              "Lost time and disruption",
              "Guaranteed profit",
              "Reduced need for supervision",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_4-3",
            question: "What may happen if ill health at work is not prevented?",
            options: [
              "Workers may suffer long-term health problems",
              "PPE becomes unnecessary",
              "Site rules become simpler",
              "Risk assessments are no longer needed",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_4-4",
            question: "Which is a possible consequence of poor accident prevention?",
            options: [
              "Damage to people, property and reputation",
              "Better public confidence",
              "Reduced insurance requirements",
              "Less need to report incidents",
            ],
            correctAnswer: 0,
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
              "A planned event",
              "An unplanned event causing injury or damage",
              "A hazard that has not happened yet",
              "A risk assessment error only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_5-2",
            question: "What is a near miss?",
            options: [
              "An event that caused serious injury",
              "An unplanned event that could have caused harm but did not",
              "A hazard warning sign",
              "A permit to work",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_5-3",
            question: "What is a hazard?",
            options: [
              "The chance of harm happening",
              "Anything with the potential to cause harm",
              "A person supervising work",
              "A completed accident report",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_5-4",
            question: "What does competence mean in health and safety?",
            options: [
              "Working quickly without supervision",
              "Experience, knowledge and ability to do a task safely",
              "Owning PPE",
              "Having worked on one site before",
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
              "Better access routes",
              "Lower fire risk",
              "Improved segregation",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_6-2",
            question: "Which is a typical risk linked to services on site?",
            options: [
              "Fractured gas pipe",
              "Smoother vehicle movement",
              "Improved trench access",
              "Reduced flooding risk",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_6-3",
            question: "Which is a typical risk linked to wastes in construction?",
            options: [
              "Oil leaking into soil",
              "Better water quality",
              "Reduced contamination",
              "Improved air quality",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_6-4",
            question: "Which is a typical risk linked to work activities?",
            options: [
              "Exposure to noise/vibration causing ill health",
              "Improved welfare provision",
              "Reduced need for supervision",
              "Better housekeeping",
            ],
            correctAnswer: 0,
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
              "To identify hazards before someone is harmed",
              "To increase blame",
              "To avoid training",
              "To replace inspections",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_7-2",
            question: "Why should accidents be reported?",
            options: [
              "To support investigation and corrective action",
              "To delay work",
              "To reduce supervision",
              "To avoid records being kept",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_7-3",
            question: "What can reporting accidents and near misses help improve?",
            options: [
              "Health and safety performance",
              "Staff uniforms",
              "Fuel costs only",
              "Pay rates",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_7-4",
            question: "What is a key reason for reporting incidents promptly?",
            options: [
              "Details are more likely to be accurate",
              "It removes the need for witnesses",
              "It prevents all legal duties automatically",
              "It guarantees no repeat incidents",
            ],
            correctAnswer: 0,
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
              "Wait until the end of the month",
              "Tell a friend only",
              "Post it on social media",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_8-2",
            question: "What should accident reporting usually include?",
            options: [
              "Key facts about what happened and who was involved",
              "Personal opinions only",
              "Rumours from other workers",
              "Payroll information",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_8-3",
            question: "When should an accident normally be reported?",
            options: [
              "Within the required workplace timescale",
              "Only if emergency services attend",
              "Only at annual review",
              "Whenever convenient weeks later",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_8-4",
            question: "Which record is commonly used in accident reporting procedures?",
            options: [
              "Accident book/report form",
              "Delivery note only",
              "Method statement only",
              "Permit to work only",
            ],
            correctAnswer: 0,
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
              "Supervisor or manager",
              "Any visitor",
              "The public",
              "Delivery driver",
            ],
            correctAnswer: 0,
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
              "Accident reports are usually the responsibility of designated workplace management/supervision",
              "Only the injured person can report accidents",
              "Only emergency services can make reports",
              "No one is responsible unless serious injury occurs",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_9-4",
            question: "Why is having a responsible person for accident reporting important?",
            options: [
              "It helps ensure incidents are recorded correctly and promptly",
              "It removes the need for witnesses",
              "It prevents all accidents",
              "It replaces risk assessments",
            ],
            correctAnswer: 0,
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
              "A yearly site audit",
              "On-the-spot assessment of changing hazards",
              "A written method statement only",
              "A financial risk review",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_10-2",
            question: "Why are dynamic risk assessments important?",
            options: [
              "They help workers respond safely to changing conditions",
              "They replace competence",
              "They remove the need for planning",
              "They are only for office work",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_10-3",
            question: "When is a dynamic risk assessment most useful?",
            options: [
              "When hazards change during the task",
              "Only before work starts",
              "After the site closes",
              "During payroll checks",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_10-4",
            question: "What is the purpose of a dynamic risk assessment in simple terms?",
            options: [
              "To make quick safety decisions based on current hazards",
              "To allocate tools",
              "To inspect welfare facilities",
              "To record attendance",
            ],
            correctAnswer: 0,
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
              "To reduce risk of injury to workers",
              "To increase load weights",
              "To avoid using PPE",
              "To remove need for supervision",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_1-2",
            question: "Manual handling refers to:",
            options: [
              "Any transporting or supporting of a load by hand or bodily force",
              "Driving plant vehicles only",
              "Lifting with cranes only",
              "Storing materials only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_1-3",
            question: "Why should safe manual handling be used when moving materials?",
            options: [
              "To protect health and improve safety",
              "To speed up all tasks",
              "To avoid using equipment",
              "To reduce communication",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_1-4",
            question: "What is a key reason for following manual handling guidance?",
            options: [
              "To reduce strains and musculoskeletal injuries",
              "To avoid risk assessments",
              "To increase manual lifting only",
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
              "Ear infection",
              "Tooth decay",
              "Hay fever",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_2-2",
            question: "Which health problem may result from poor lifting technique?",
            options: [
              "Musculoskeletal disorders",
              "Improved posture",
              "Better stamina",
              "Improved flexibility",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_2-3",
            question: "Incorrect manual handling may cause injury to which body area?",
            options: [
              "Back, shoulders or limbs",
              "Hair only",
              "Fingernails only",
              "Teeth only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_2-4",
            question: "Which outcome is linked to repeated poor manual handling?",
            options: [
              "Long-term strain or sprain injuries",
              "Lower exposure to risk",
              "Better balance automatically",
              "Reduced need for rest breaks",
            ],
            correctAnswer: 0,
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
              "Follow training and safe systems of work",
              "Lift however they prefer",
              "Ignore unsafe conditions",
              "Remove warning signs",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_3-2",
            question: "When moving and storing materials, employees should:",
            options: [
              "Store items safely and report hazards/problems",
              "Stack anything anywhere",
              "Block access routes if quicker",
              "Work without instruction",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_3-3",
            question: "What is an employee’s responsibility regarding mechanical lifting aids?",
            options: [
              "Use them correctly in line with guidance and training",
              "Use them without checks",
              "Use them even if damaged",
              "Ignore exclusion zones",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_3-4",
            question: "If a manual handling task appears unsafe, the employee should:",
            options: [
              "Follow procedure and report the issue",
              "Continue to save time",
              "Ask a friend only",
              "Leave it unreported",
            ],
            correctAnswer: 0,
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
              "Assess the load and route before lifting",
              "Lift first and check route later",
              "Twist while lifting",
              "Keep load away from body",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_4-2",
            question: "What is a safer lifting technique?",
            options: [
              "Use legs and keep back in a safe position",
              "Bend the back and jerk upward",
              "Lift with arms outstretched",
              "Twist sharply while rising",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_4-3",
            question: "Why should the load be kept close to the body where possible?",
            options: [
              "To reduce strain and improve control",
              "To make it look professional",
              "To increase speed only",
              "To avoid using hands properly",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_4-4",
            question: "What should be avoided during lifting?",
            options: [
              "Sudden movements and twisting",
              "Planning the route",
              "Asking for help",
              "Using aids",
            ],
            correctAnswer: 0,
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
              "It helps reduce injury risk",
              "It increases load weight",
              "It removes need for training",
              "It replaces supervision",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_5-2",
            question: "Which statement best explains the value of safety equipment on site?",
            options: [
              "It supports safer handling and movement of materials",
              "It is mainly for appearance",
              "It is only for visitors",
              "It is used only after accidents",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_5-3",
            question: "Using appropriate site safety equipment can help prevent:",
            options: [
              "Accidents and manual handling injuries",
              "Pay disputes",
              "Weather changes",
              "Shift changes",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_5-4",
            question: "What is a key reason to use equipment provided for handling tasks?",
            options: [
              "It forms part of safe working practice",
              "It avoids the need for communication",
              "It allows unsafe lifting methods",
              "It replaces all risk assessments",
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
              "Sack truck/trolley",
              "Laptop",
              "Fire extinguisher",
              "Clipboard",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_6-2",
            question: "Which item can assist with lifting or moving loads?",
            options: [
              "Hoist or mechanical lifting aid",
              "Warning sign",
              "High-vis vest only",
              "Hand sanitiser",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_6-3",
            question: "Which of the following may help reduce manual lifting effort?",
            options: [
              "Pallet truck",
              "Ear defenders",
              "First aid box",
              "Permit form",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_6-4",
            question: "Which is an example of equipment used to support manual handling tasks?",
            options: [
              "Slings/harnesses used with lifting operations",
              "Welfare unit",
              "Accident book",
              "Site map",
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
              "Stop and report the issue / request assistance or aid",
              "Lift it quickly anyway",
              "Drag it without control",
              "Leave it in a walkway",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_7-3",
            question: "Applying safe manual handling practice includes:",
            options: [
              "Using provided aids and reporting defects/problems",
              "Hiding damaged equipment",
              "Twisting to save time",
              "Lifting beyond capability",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_7-4",
            question: "Why is reporting manual handling problems important?",
            options: [
              "It helps prevent injury and unsafe conditions continuing",
              "It delays work unnecessarily",
              "It replaces supervision",
              "It removes legal duties",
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
              "Any work outdoors",
              "Any work where a fall could cause injury",
              "Any work above ground floor only",
              "Any lifting task",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_1-2",
            question: "A person is working where they could fall and be injured. This is:",
            options: [
              "Manual handling only",
              "Working at height",
              "Dynamic risk assessment only",
              "Lone working only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_1-3",
            question: "Which statement best defines working at height?",
            options: [
              "Work done on ladders only",
              "Work done on roofs only",
              "Any work where a person could fall a distance causing injury",
              "Work done in bad weather only",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-3_1-4",
            question: "Which task could count as working at height?",
            options: [
              "Working near an unprotected edge where a fall is possible",
              "Completing paperwork in a cabin",
              "Eating in the welfare area",
              "Driving on a public road",
            ],
            correctAnswer: 0,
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
              "Follow training, instructions and safe systems",
              "Remove edge protection if it slows work",
              "Work at height without checks",
              "Ignore weather conditions",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_2-2",
            question: "Before working at height, employees should:",
            options: [
              "Use suitable equipment correctly and report defects",
              "Use any available equipment regardless of condition",
              "Stand on materials to gain extra height",
              "Work without supervision in all cases",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_2-3",
            question: "If a ladder or platform appears unsafe, the employee should:",
            options: [
              "Stop using it and report the problem",
              "Use it carefully anyway",
              "Ask a co-worker to test it first",
              "Hide the defect",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_2-4",
            question: "Working at height responsibilities include:",
            options: [
              "Cooperating with safety measures and controls",
              "Ignoring exclusion zones",
              "Throwing debris to save time",
              "Overreaching to finish faster",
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
              "Falls due to uneven ground or overreaching",
              "Better access to work area",
              "Reduced need for PPE",
              "Lower weather exposure",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_3-2",
            question: "What is the main risk from overhead cables when working at height?",
            options: [
              "Electrocution from contact or arcing",
              "Noise only",
              "Heat rash",
              "Slips on wet ground only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_3-3",
            question: "Which is a risk linked to scaffolds?",
            options: [
              "Incomplete boarding or unauthorised changes",
              "Improved edge protection",
              "Reduced loading concerns",
              "Better housekeeping automatically",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_3-4",
            question: "Which hazard can be associated with other people in the working area?",
            options: [
              "Horseplay or unsafe behaviour",
              "Correct training",
              "Proper supervision",
              "Safe segregation",
            ],
            correctAnswer: 0,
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
              "Use exclusion zones and secure materials/tools",
              "Throw materials carefully",
              "Work faster",
              "Remove barriers",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_4-2",
            question: "How can ladder risks be reduced?",
            options: [
              "Ensure stable footing, correct angle and proper use",
              "Overreach to avoid moving ladder",
              "Use ladders in high winds without review",
              "Stand on top rung",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_4-3",
            question: "How can overhead cable risks be controlled?",
            options: [
              "Keep safe distances and follow safe systems",
              "Use metal poles near cables",
              "Ignore arcing risk",
              "Touch cables to test if live",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_4-4",
            question: "What is a key control for working at height generally?",
            options: [
              "Suitable equipment, planning and supervision",
              "Personal judgement only",
              "Fewer signs",
              "Less training",
            ],
            correctAnswer: 0,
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
              "Work at Height Regulations",
              "RIDDOR only",
              "Food Safety Regulations",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_5-2",
            question: "The main regulation specifically linked to work at height equipment is:",
            options: [
              "PPE at Work Regulations only",
              "Work at Height Regulations",
              "Manual Handling Operations Regulations only",
              "Electricity at Work Regulations only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_5-3",
            question: "Which regulation is most relevant when selecting safe ladders/platforms for height work?",
            options: [
              "Work at Height Regulations",
              "Environmental Protection Act only",
              "Data Protection legislation",
              "Equality Act",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_5-4",
            question: "What is the correct regulation for suitable equipment used during height work?",
            options: [
              "Work at Height Regulations",
              "Control of Noise Regulations",
              "COSHH only",
              "PUWER only (as the only answer)",
            ],
            correctAnswer: 0,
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
              "Dust (such as silica/cement)",
              "Clean drinking water",
              "Brickwork tools",
              "Site fencing",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_1-2",
            question: "Which group is included under substances hazardous to health?",
            options: [
              "Micro-organisms such as bacteria and viruses",
              "Weather conditions only",
              "Plant movements",
              "Manual handling loads",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_1-3",
            question: "Which is listed as a hazardous substance group in construction?",
            options: [
              "Chemicals such as paints, glues and thinners",
              "Timber offcuts only",
              "Welfare supplies",
              "Office stationery",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_1-4",
            question: "Which of the following is recognised as hazardous to health in construction guidance?",
            options: [
              "Asbestos",
              "Cardboard packaging only",
              "Plastic cones",
              "Clean sandbags only",
            ],
            correctAnswer: 0,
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
              "Exposure to dust affecting breathing",
              "Better hydration",
              "Lower noise levels",
              "Reduced strain risk",
            ],
            correctAnswer: 0,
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
              "Skin irritation from substances/materials",
              "Reduced chance of illness",
              "Guaranteed clean air",
              "No fatigue risk",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_2-4",
            question: "What can prolonged exposure to harmful dusts and fumes cause?",
            options: [
              "Ill health, including respiratory problems",
              "Better lung function",
              "Improved fitness",
              "No effect if outdoors",
            ],
            correctAnswer: 0,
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
              "By improving reaction times",
              "By increasing competence",
              "By reducing all hazards",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_3-2",
            question: "What is a safety risk linked to drug/alcohol use on site?",
            options: [
              "Unsafe operation of tools or machinery",
              "Better concentration",
              "Improved communication",
              "Better balance",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_3-3",
            question: "Drugs and alcohol can lead to:",
            options: [
              "Increased accidents due to poor decision-making",
              "Fewer incidents automatically",
              "Better compliance with rules",
              "Improved eyesight",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_3-4",
            question: "Why is working under the influence dangerous in construction?",
            options: [
              "It can affect behaviour, awareness and response to hazards",
              "It reduces the need for PPE",
              "It improves hazard recognition",
              "It removes manual handling risk",
            ],
            correctAnswer: 0,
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
              "To reduce fire and explosion risk",
              "To improve appearance only",
              "To reduce paperwork",
              "To increase stock turnover only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_4-2",
            question: "Why should chemicals be stored correctly on site?",
            options: [
              "To prevent spills, contamination and dangerous reactions",
              "To avoid training requirements",
              "To make transport easier only",
              "To reduce signage",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_4-3",
            question: "Improper storage of flammable materials may lead to:",
            options: [
              "Fire/explosion",
              "Improved ventilation",
              "Better segregation",
              "Lower risk",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_4-4",
            question: "Correct storage helps protect:",
            options: [
              "Workers, site and environment",
              "Payroll records only",
              "Shift rota only",
              "Vehicle fuel economy only",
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
              "It replaces PPE",
              "It removes dust hazards",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_5-2",
            question: "Good personal hygiene can help reduce:",
            options: [
              "Risk from hazardous substances being transferred to mouth/skin",
              "Need for supervision",
              "Weather-related hazards",
              "Vehicle movements",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_5-3",
            question: "Which is a reason for washing hands before eating on site?",
            options: [
              "To reduce ingestion of harmful substances",
              "To improve manual handling strength",
              "To reduce noise exposure",
              "To improve sign visibility",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_5-4",
            question: "Personal hygiene is especially important after handling:",
            options: [
              "Hazardous materials and wastes",
              "Clean paperwork",
              "Welfare notices",
              "Site maps",
            ],
            correctAnswer: 0,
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
              "Bruising",
              "Sprained ankle",
              "Eye strain",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_6-2",
            question: "Asbestos fibres are dangerous mainly when they are:",
            options: [
              "Inhaled",
              "Seen from a distance",
              "Stored correctly",
              "Labelled",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_6-3",
            question: "Exposure to asbestos can cause:",
            options: [
              "Serious long-term lung disease",
              "Immediate improved breathing",
              "Better immunity",
              "Minor temporary headache only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_6-4",
            question: "Why must asbestos disturbance be controlled?",
            options: [
              "It can release hazardous fibres harmful to health",
              "It improves visibility",
              "It reduces waste needs",
              "It hardens concrete",
            ],
            correctAnswer: 0,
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
              "Chrysotile (white asbestos)",
              "Limestone",
              "Fibreglass",
              "Carbon fibre",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_7-2",
            question: "Which asbestos type is also known as amosite?",
            options: [
              "Brown asbestos",
              "White asbestos",
              "Green asbestos",
              "Grey asbestos",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_7-3",
            question: "Which asbestos type is crocidolite?",
            options: [
              "Blue asbestos",
              "Brown asbestos",
              "White asbestos",
              "Yellow asbestos",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_7-4",
            question: "Which option contains only listed asbestos types from the guidance?",
            options: [
              "Amosite, crocidolite, chrysotile",
              "Silica, cement, lead",
              "Resin, coating, thinner",
              "Bitumen, tar, lime",
            ],
            correctAnswer: 0,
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
              "Respiratory protective equipment and coveralls",
              "Flip-flops and shorts",
              "Sunglasses only",
              "Office gloves only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_8-2",
            question: "What type of PPE may help protect against chemical exposure?",
            options: [
              "Chemical-resistant gloves/suits",
              "Cotton hat only",
              "High-vis only",
              "Tool belt only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_8-3",
            question: "Which PPE combination is most suitable for some hazardous material tasks?",
            options: [
              "Respirator, gloves, suitable coveralls",
              "Earplugs only",
              "Hard hat only",
              "Safety boots only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-4_8-4",
            question: "Why is correct PPE selection important for hazardous materials?",
            options: [
              "Different substances create different exposure risks",
              "PPE is only for appearance",
              "One type of PPE protects against all hazards equally",
              "PPE replaces safe systems of work",
            ],
            correctAnswer: 0,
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
              "By striking or crushing a person",
              "By improving visibility",
              "By reducing noise",
              "By increasing welfare access",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_1-2",
            question: "Which is a way machinery can injure someone?",
            options: [
              "Entanglement with moving parts",
              "Better grip on tools",
              "Lower fatigue",
              "Improved balance",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_1-3",
            question: "What injury risk is linked to moving equipment?",
            options: [
              "Trapping/crushing injuries",
              "Reduced manual handling strain",
              "Better posture",
              "Better hearing",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_1-4",
            question: "Plant movement can cause injury by:",
            options: [
              "Reversing into pedestrians or workers",
              "Improving site segregation",
              "Reducing obstruction risks",
              "Preventing slips automatically",
            ],
            correctAnswer: 0,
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
              "Noise exposure",
              "Clean welfare area",
              "Accurate signage",
              "Hand hygiene",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_2-2",
            question: "Which risk may be linked to machinery use?",
            options: [
              "Cutting/shearing/entanglement",
              "Better communication",
              "Reduced vibration",
              "Better housekeeping",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_2-3",
            question: "What is a hazard associated with some plant equipment?",
            options: [
              "Electrocution risk",
              "Better access control",
              "Lower fuel use",
              "Improved storage",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_2-4",
            question: "Which statement is correct about plant and equipment risks?",
            options: [
              "Risks can include mechanical, noise and contact hazards",
              "Risks are only from weather",
              "PPE removes all plant hazards",
              "Trained workers face no plant risk",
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
              "To increase speed only",
              "To replace training",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_3-2",
            question: "What is the importance of guards/barriers around equipment?",
            options: [
              "They help prevent injury and accidental contact",
              "They reduce the need for supervision",
              "They are only for visitors",
              "They remove noise hazards completely",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_3-3",
            question: "Safeguards near plant are important because they:",
            options: [
              "Form part of risk control measures",
              "Increase manual handling demands",
              "Replace method statements",
              "Allow closer access while operating",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_3-4",
            question: "Removing or bypassing safeguards can:",
            options: [
              "Increase the likelihood of serious injury",
              "Improve safety",
              "Eliminate hazards",
              "Reduce need for reporting",
            ],
            correctAnswer: 0,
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
              "To reduce noise complaints only",
              "To improve fuel efficiency",
              "To avoid paperwork",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_4-2",
            question: "What is meant by clear contact with the operator?",
            options: [
              "The operator has seen/acknowledged you and it is safe to approach",
              "Standing near the machine silently",
              "Touching the machine body",
              "Calling out from any distance and walking in",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_4-3",
            question: "Approaching plant without operator acknowledgement increases risk of:",
            options: [
              "Being struck or crushed",
              "Better communication",
              "Faster work completion",
              "Reduced visibility",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_4-4",
            question: "What is the safest approach around moving plant?",
            options: [
              "Stay clear until clear communication/acknowledgement is made",
              "Walk behind reversing vehicles quickly",
              "Assume the operator can see you",
              "Enter blind spots to get attention",
            ],
            correctAnswer: 0,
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
              "They outline safe procedures and controls for the task",
              "They replace supervision",
              "They remove all hazards",
              "They are only for office use",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_5-2",
            question: "A method statement may help by defining:",
            options: [
              "Safe sequence of work and control measures",
              "Staff holiday entitlement",
              "Payroll deductions",
              "Vehicle tax details",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_5-3",
            question: "Why are method statements important when plant is operating nearby?",
            options: [
              "They help workers understand safe zones, roles and precautions",
              "They allow workers to improvise",
              "They reduce need for communication",
              "They remove need for competence",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_5-4",
            question: "Which statement best describes method statement value around machinery?",
            options: [
              "It supports consistent safe working practice",
              "It only lists tools",
              "It is used only after an accident",
              "It is not linked to risk control",
            ],
            correctAnswer: 0,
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
              "Segregate pedestrians and vehicles",
              "Remove warning signs",
              "Allow horseplay in work areas",
              "Ignore operator blind spots",
            ],
            correctAnswer: 0,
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
              "Trained operators, clear communication and exclusion zones",
              "Unauthorised use by any worker",
              "Turning off alarms",
              "Standing in reversing areas",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_6-4",
            question: "Which action helps eliminate/control plant risks?",
            options: [
              "Inspect and maintain equipment and report defects",
              "Use damaged equipment until it fails",
              "Remove safeguards to improve access",
              "Ignore noise and entanglement hazards",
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
              "Warning sign",
              "Mandatory sign",
              "Information sign only",
              "Fire exit sign",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_7-2",
            question: "A warning sign is typically used to indicate:",
            options: [
              "A hazard or danger ahead",
              "A required action only",
              "A prohibited action only",
              "First aid location only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_7-3",
            question: "Why is it important to recognise hazard warning signs around plant?",
            options: [
              "They alert workers to danger and help prevent accidents",
              "They replace all supervision",
              "They remove all risks",
              "They are for visitors only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_7-4",
            question: "When operating near machinery, hazard symbols should be:",
            options: [
              "Obeyed and understood before entering the area",
              "Ignored if experienced",
              "Covered if unclear",
              "Followed only after an incident",
            ],
            correctAnswer: 0,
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
              "Use safe manual handling methods",
              "Tell co-workers about every hazard before starting",
              "Buy their own PPE",
              "Ask permission before lifting anything",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m1-2",
            question: "Why should you stay clear of plant or machinery until the operator has acknowledged you?",
            options: [
              "To avoid slowing the task down",
              "To stop tools being damaged",
              "To stop unauthorised use",
              "To reduce injury risk from unexpected movement",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m1-3",
            question: "Why is personal hygiene important on a construction site?",
            options: [
              "It improves appearance standards",
              "It helps prevent the spread of infection",
              "It improves team morale",
              "It supports dress code rules",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m1-4",
            question: "What is one likely result of poor accident prevention and weak health controls at work?",
            options: [
              "Better work-life balance",
              "Greater business growth",
              "Harm to workers’ wellbeing",
              "More promotion opportunities",
            ],
            correctAnswer: 2,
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
              "Immediate supervisor/manager",
              "The injured person only",
              "Safety committee only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m2-2",
            question: "When working at height, what is an employee’s responsibility under legislation/guidance?",
            options: [
              "Follow safe systems and instructions provided",
              "Leave the area without informing anyone",
              "Ask colleagues for permission before each task",
              "Wear whatever feels most comfortable",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m2-3",
            question: "Which regulations specifically deal with suitable equipment for working at height?",
            options: [
              "COSHH Regulations",
              "Health and Safety at Work etc. Act",
              "PPE at Work Regulations",
              "Work at Height Regulations",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m2-4",
            question: "Which is a common hazard linked to heavy machinery on site?",
            options: [
              "Loud noise exposure",
              "Poor lighting only",
              "Food contamination",
              "Slips from rainwater only",
            ],
            correctAnswer: 0,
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
              "Promote company accreditations",
              "Set project budgets",
              "Identify hazards and assess risk",
              "Allocate annual leave",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m3-2",
            question: "Why are method statements included when planning work involving plant/machinery/equipment?",
            options: [
              "To choose insurance cover",
              "To ensure safe procedures are followed",
              "To plan staff appraisals",
              "To replace training",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m3-3",
            question: "What is the purpose of a dynamic risk assessment?",
            options: [
              "To manage risk as conditions change during the task",
              "To replace all planned risk assessments",
              "To remove every risk completely",
              "To assign blame after an incident",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m3-4",
            question: "What is the main danger from overhead cables?",
            options: [
              "Noise nuisance",
              "Heat exposure",
              "Electrical shock/electrocution",
              "Poor visibility",
            ],
            correctAnswer: 2,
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
              "Poor handwriting",
              "Vision strain from screens",
              "Stress from meetings",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m4-2",
            question: "Why should guards/safeguards be positioned near plant and equipment in use?",
            options: [
              "To improve appearance",
              "To reduce accident and injury risk",
              "To add storage space",
              "To restrict tool access only",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m4-3",
            question: "Which sign type is typically used to alert people to machinery dangers?",
            options: [
              "General information sign",
              "Detailed notice sign",
              "Prohibition sign",
              "Warning sign",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m4-4",
            question: "Why is site safety equipment important when handling materials/equipment?",
            options: [
              "It improves productivity",
              "It increases load capacity",
              "It helps reduce injury and accident risk",
              "It meets project branding",
            ],
            correctAnswer: 2,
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
              "Reduce PPE use",
              "Rely on personal judgement",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m5-2",
            question: "Who is generally responsible for carrying out risk assessments and producing method statements?",
            options: [
              "Employer",
              "Local authority",
              "Any subcontractor",
              "Site visitors",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m5-3",
            question: "What is a common requirement in accident reporting procedures?",
            options: [
              "Let the injured person investigate themselves",
              "Report the incident within the required timeframe",
              "Submit partial details only",
              "Report only serious injuries",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m5-4",
            question: "What does “working at height” mean?",
            options: [
              "Any work done while standing",
              "Working above ground floor only",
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
              "Better stock control",
              "Tidier work area",
              "Reduced fire/explosion risk",
              "Reduced theft",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m6-2",
            question: "A key risk from using plant/equipment is:",
            options: [
              "Entanglement",
              "Food poisoning",
              "Sunburn",
              "Office fatigue",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m6-3",
            question: "Which option is a main group of hazardous substances found in construction?",
            options: [
              "Air pollutants",
              "Food pathogens",
              "Office detergents",
              "Domestic waste only",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m6-4",
            question: "According to safe lifting guidance, which technique is correct?",
            options: [
              "Bend the back and keep knees straight",
              "Lift quickly to reduce strain",
              "Use the legs and keep the back in a safe position",
              "Lift with arms stretched out",
            ],
            correctAnswer: 2,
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
              "A situation with no harm potential",
              "An unlikely event only",
              "Anything with the potential to cause harm",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m7-2",
            question: "What injury could result from moving machine parts?",
            options: [
              "Eye strain",
              "Amputation or fracture",
              "Dehydration",
              "Stress-related illness",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m7-3",
            question: "What is a common workplace risk linked to drugs or alcohol use?",
            options: [
              "Chemical burns",
              "Better coordination",
              "Poor judgement leading to accidents",
              "Reduced fire risk",
            ],
            correctAnswer: 2,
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
              "Weather exposure",
              "Damage to property",
              "Falling if it tips/collapses",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m8-2",
            question: "Which of the following is a manual handling aid?",
            options: [
              "Computer monitor",
              "First aid kit",
              "Hand sanitiser",
              "Slings and harnesses",
            ],
            correctAnswer: 3,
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
              "Gloves, aprons and earplugs",
              "Hi-vis and fall arrest harnesses",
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
              "Incorrect use of tools/equipment",
              "Regular ergonomics checks",
              "Taking breaks",
            ],
            correctAnswer: 1,
          },
          {
            id: "hscon-m9-2",
            question: "Why should accidents and near misses be reported?",
            options: [
              "To allocate blame",
              "To avoid paperwork later",
              "To discourage minor reporting",
              "To identify hazards and support corrective action",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m9-3",
            question: "How can employees follow safe practice during manual handling?",
            options: [
              "Follow procedures and use the equipment provided",
              "Ignore guidance to save time",
              "Keep manual handling concerns to themselves",
              "Only ask for training instead of following procedure",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m9-4",
            question: "Which is an example of a workplace hazard?",
            options: [
              "Faulty electrical socket/outlet",
              "A tea break",
              "Suitable office seating",
              "Well-lit stairs",
            ],
            correctAnswer: 0,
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
              "Better agility",
              "Improved lung function",
              "Musculoskeletal injuries, including back injury",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m10-2",
            question: "What risk is commonly associated with obstructions in the workplace?",
            options: [
              "Chemical exposure",
              "Poor signage only",
              "Inadequate emergency training",
              "Slips, trips and falls",
            ],
            correctAnswer: 3,
          },
          {
            id: "hscon-m10-3",
            question: "What health risk is associated with asbestos exposure?",
            options: [
              "Allergic reaction only",
              "Strains",
              "Respiratory disease",
              "Vision problems",
            ],
            correctAnswer: 2,
          },
          {
            id: "hscon-m10-4",
            question: "Which of the following is a type of asbestos?",
            options: [
              "Carbon",
              "Chrysotile",
              "Clay",
              "Creosote",
            ],
            correctAnswer: 1,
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
              "Slips, trips and falls",
              "Improved segregation",
              "Lower injury risk",
              "Better access control",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m11-2",
            question: "What risk may occur if stacked materials are stored badly?",
            options: [
              "Collapse of stacked materials",
              "Reduced fire risk",
              "Better drainage",
              "Easier manual handling",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m11-3",
            question: "Which is a risk associated with fragile roofs?",
            options: [
              "Falling through the roof",
              "Better grip underfoot",
              "Reduced need for edge protection",
              "Lower weather exposure",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m11-4",
            question: "Why is competence important in construction health and safety?",
            options: [
              "It helps ensure tasks are done safely and correctly",
              "It removes need for risk assessments",
              "It replaces site supervision",
              "It is only about speed",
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
              "Better access",
              "Lower contamination risk",
              "Reduced support needs",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m12-2",
            question: "What can happen if workers fail to follow safe systems of work?",
            options: [
              "Increased risk of accidents and ill health",
              "Automatic legal compliance",
              "Elimination of hazards",
              "Less need for reporting",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m12-3",
            question: "Which risk can result from driving at speed on site?",
            options: [
              "Collision",
              "Improved fuel efficiency",
              "Lower braking distance",
              "Better visibility",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m12-4",
            question: "What is a possible risk from contaminated waste such as asbestos?",
            options: [
              "Harmful exposure and environmental contamination",
              "Improved air quality",
              "Reduced disposal controls",
              "Lower health risk than normal waste",
            ],
            correctAnswer: 0,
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
              "Falls due to missing boards/edge protection",
              "Better access to workface",
              "Lower loading risk",
              "Reduced inspection needs",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m13-2",
            question: "What is a likely consequence of overreaching on a ladder?",
            options: [
              "Loss of balance and fall",
              "Improved stability",
              "Better reach with less risk",
              "Reduced need to reposition ladder",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m13-3",
            question: "Which risk may arise from unauthorised changes to scaffolds?",
            options: [
              "Structural instability and fall risk",
              "Improved performance",
              "Better load distribution",
              "Reduced inspection frequency",
            ],
            correctAnswer: 0,
          },
          {
            id: "hscon-m13-4",
            question: "Why should near misses be treated seriously even when no one is hurt?",
            options: [
              "They show that controls may be failing and harm could happen next time",
              "They save time on paperwork",
              "They are only relevant to managers",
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
        ],
      },
    ],
  },
};
