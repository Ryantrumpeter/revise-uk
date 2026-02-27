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

function shuffleOptions(q: Question): Question {
  const correctOption = q.options[q.correctAnswer];
  const shuffledOptions = shuffleArray([...q.options]);
  return {
    ...q,
    options: shuffledOptions,
    correctAnswer: shuffledOptions.indexOf(correctOption),
  };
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
        selected.push(shuffleOptions(group.questions[bankIndex]));
      } else {
        const randomIndex = Math.floor(Math.random() * group.questions.length);
        selected.push(shuffleOptions(group.questions[randomIndex]));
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

  return shuffleArray((data as Question[]).map((q) => shuffleOptions(q)));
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
"To identify hazards and control risks",
"To record attendance",
"To allocate job roles",
"To order equipment",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_1-2",
            question: "What is the main purpose of a method statement?",
            options: [
"To advertise site rules",
"To outline how work will be carried out safely",
"To record payroll details",
"To replace all training",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_1-3",
            question: "Which statement best describes the difference between a risk assessment and a method statement?",
            options: [
"Risk assessments list staff names; method statements list wages",
"They are exactly the same thing",
"Risk assessments identify hazards; method statements explain safe working steps and controls",
"Risk assessments are optional; method statements are legal permits",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_1-4",
            question: "Why are risk assessments and method statements used together?",
            options: [
"To increase paperwork only",
"To plan holidays and shifts",
"To avoid supervision on site",
"To identify risks and explain safe controls for the task",
],
            correctAnswer: 3,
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
"It is only needed after an accident",
"It is only for large companies",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_2-2",
            question: "Who is generally responsible for ensuring risk assessments are in place at work?",
            options: [
"Members of the public",
"Employers",
"Visitors",
"Delivery drivers",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_2-3",
            question: "Which statement is correct about method statements in construction safety?",
            options: [
"They are only used for payroll",
"They remove the need for competence",
"They help demonstrate planned safe systems of work",
"They are only for office tasks",
],
            correctAnswer: 2,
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
"Hit by vehicles",
"Ear infection",
"Hay fever",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_3-3",
            question: "Which is a common cause of work-related injury?",
            options: [
"Wearing clean gloves",
"Eating lunch too quickly",
"Slips, trips and falls",
"Taking breaks",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_3-4",
            question: "Which activity is commonly linked to work-related injuries?",
            options: [
"Signing in at reception",
"Reading site signs",
"Wearing PPE",
"Incorrect manual handling",
],
            correctAnswer: 3,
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
"Increased injuries and harm",
"Faster promotions",
"Lower training needs",
"Improved morale",
],
            correctAnswer: 0,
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
"Better public confidence",
"Reduced insurance requirements",
"Damage to people, property and reputation",
],
            correctAnswer: 3,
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
"An unplanned event that could have caused harm but did not",
"An event that caused serious injury",
"A hazard warning sign",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_5-3",
            question: "What is a hazard?",
            options: [
"The chance of harm happening",
"A person supervising work",
"Anything with the potential to cause harm",
"A completed accident report",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_5-4",
            question: "What does competence mean in health and safety?",
            options: [
"Working quickly without supervision",
"Owning PPE",
"Having worked on one site before",
"Experience, knowledge and ability to do a task safely",
],
            correctAnswer: 3,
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
"Fractured gas pipe",
"Reduced flooding risk",
"Improved trench access",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_6-3",
            question: "Which is a typical risk linked to wastes in construction?",
            options: [
"Better water quality",
"Reduced contamination",
"Oil leaking into soil",
"Improved air quality",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_6-4",
            question: "Which is a typical risk linked to work activities?",
            options: [
"Improved welfare provision",
"Reduced need for supervision",
"Better housekeeping",
"Exposure to noise/vibration causing ill health",
],
            correctAnswer: 3,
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
"To avoid training",
"To replace inspections",
"To increase blame",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_7-2",
            question: "Why should accidents be reported?",
            options: [
"To reduce supervision",
"To support investigation and corrective action",
"To avoid records being kept",
"To delay work",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_7-3",
            question: "What can reporting accidents and near misses help improve?",
            options: [
"Fuel costs only",
"Pay rates",
"Health and safety performance",
"Staff uniforms",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_7-4",
            question: "What is a key reason for reporting incidents promptly?",
            options: [
"It guarantees no repeat incidents",
"It prevents all legal duties automatically",
"It removes the need for witnesses",
"Details are more likely to be accurate",
],
            correctAnswer: 3,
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
"Key facts about what happened and who was involved",
"Rumours from other workers",
"Personal opinions only",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_8-3",
            question: "When should an accident normally be reported?",
            options: [
"Only at annual review",
"Only if emergency services attend",
"Within the required workplace timescale",
"Whenever convenient weeks later",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_8-4",
            question: "Which record is commonly used in accident reporting procedures?",
            options: [
"Permit to work only",
"Method statement only",
"Delivery note only",
"Accident book/report form",
],
            correctAnswer: 3,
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
"The public",
"Delivery driver",
"Any visitor",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-1_9-2",
            question: "If a worker is injured, who would usually ensure the accident is formally recorded?",
            options: [
"The nearest subcontractor not involved",
"The line manager/supervisor",
"The canteen staff",
"Security guard only",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-1_9-3",
            question: "Which statement is most accurate?",
            options: [
"No one is responsible unless serious injury occurs",
"Only the injured person can report accidents",
"Accident reports are usually the responsibility of designated workplace management/supervision",
"Only emergency services can make reports",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-1_9-4",
            question: "Why is having a responsible person for accident reporting important?",
            options: [
"It removes the need for witnesses",
"It replaces risk assessments",
"It prevents all accidents",
"It helps ensure incidents are recorded correctly and promptly",
],
            correctAnswer: 3,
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
"They remove the need for planning",
"They help workers respond safely to changing conditions",
"They replace competence",
"They are only for office work",
],
            correctAnswer: 1,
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
"To reduce risk of injury to workers",
"To remove need for supervision",
"To increase load weights",
"To avoid using PPE",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_1-2",
            question: "Manual handling refers to:",
            options: [
"Lifting with cranes only",
"Any transporting or supporting of a load by hand or bodily force",
"Driving plant vehicles only",
"Storing materials only",
],
            correctAnswer: 1,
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
"To replace training",
"To increase manual lifting only",
"To avoid risk assessments",
"To reduce strains and musculoskeletal injuries",
],
            correctAnswer: 3,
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
"Musculoskeletal disorders",
"Improved flexibility",
"Better stamina",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-2_2-3",
            question: "Incorrect manual handling may cause injury to which body area?",
            options: [
"Fingernails only",
"Teeth only",
"Back, shoulders or limbs",
"Hair only",
],
            correctAnswer: 2,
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
"Follow training and safe systems of work",
"Lift however they prefer",
"Remove warning signs",
"Ignore unsafe conditions",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_3-2",
            question: "When moving and storing materials, employees should:",
            options: [
"Work without instruction",
"Store items safely and report hazards/problems",
"Stack anything anywhere",
"Block access routes if quicker",
],
            correctAnswer: 1,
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
"Leave it unreported",
"Follow procedure and report the issue",
],
            correctAnswer: 3,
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
"Twist while lifting",
"Keep load away from body",
"Lift first and check route later",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-2_4-2",
            question: "What is a safer lifting technique?",
            options: [
"Bend the back and jerk upward",
"Use legs and keep back in a safe position",
"Lift with arms outstretched",
"Twist sharply while rising",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-2_4-3",
            question: "Why should the load be kept close to the body where possible?",
            options: [
"To make it look professional",
"To increase speed only",
"To reduce strain and improve control",
"To avoid using hands properly",
],
            correctAnswer: 2,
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
"It is mainly for appearance",
"It supports safer handling and movement of materials",
"It is only for visitors",
"It is used only after accidents",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-2_5-3",
            question: "Using appropriate site safety equipment can help prevent:",
            options: [
"Weather changes",
"Shift changes",
"Accidents and manual handling injuries",
"Pay disputes",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-2_5-4",
            question: "What is a key reason to use equipment provided for handling tasks?",
            options: [
"It allows unsafe lifting methods",
"It avoids the need for communication",
"It replaces all risk assessments",
"It forms part of safe working practice",
],
            correctAnswer: 3,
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
"Clipboard",
"Fire extinguisher",
"Laptop",
],
            correctAnswer: 0,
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
"Pallet truck",
"Permit form",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-2_6-4",
            question: "Which is an example of equipment used to support manual handling tasks?",
            options: [
"Accident book",
"Site map",
"Welfare unit",
"Slings/harnesses used with lifting operations",
],
            correctAnswer: 3,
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
"Stop and report the issue / request assistance or aid",
"Lift it quickly anyway",
"Leave it in a walkway",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-2_7-3",
            question: "Applying safe manual handling practice includes:",
            options: [
"Lifting beyond capability",
"Twisting to save time",
"Using provided aids and reporting defects/problems",
"Hiding damaged equipment",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-2_7-4",
            question: "Why is reporting manual handling problems important?",
            options: [
"It replaces supervision",
"It delays work unnecessarily",
"It removes legal duties",
"It helps prevent injury and unsafe conditions continuing",
],
            correctAnswer: 3,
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
"Any work where a fall could cause injury",
"Any lifting task",
"Any work outdoors",
"Any work above ground floor only",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_1-2",
            question: "A person is working where they could fall and be injured. This is:",
            options: [
"Lone working only",
"Working at height",
"Manual handling only",
"Dynamic risk assessment only",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_1-3",
            question: "Which statement best defines working at height?",
            options: [
"Work done on roofs only",
"Work done in bad weather only",
"Any work where a person could fall a distance causing injury",
"Work done on ladders only",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-3_1-4",
            question: "Which task could count as working at height?",
            options: [
"Completing paperwork in a cabin",
"Driving on a public road",
"Eating in the welfare area",
"Working near an unprotected edge where a fall is possible",
],
            correctAnswer: 3,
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
"Ignore weather conditions",
"Remove edge protection if it slows work",
"Work at height without checks",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_2-2",
            question: "Before working at height, employees should:",
            options: [
"Stand on materials to gain extra height",
"Use suitable equipment correctly and report defects",
"Work without supervision in all cases",
"Use any available equipment regardless of condition",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_2-3",
            question: "If a ladder or platform appears unsafe, the employee should:",
            options: [
"Hide the defect",
"Use it carefully anyway",
"Stop using it and report the problem",
"Ask a co-worker to test it first",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-3_2-4",
            question: "Working at height responsibilities include:",
            options: [
"Throwing debris to save time",
"Overreaching to finish faster",
"Ignoring exclusion zones",
"Cooperating with safety measures and controls",
],
            correctAnswer: 3,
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
"Reduced need for PPE",
"Better access to work area",
"Lower weather exposure",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_3-2",
            question: "What is the main risk from overhead cables when working at height?",
            options: [
"Noise only",
"Electrocution from contact or arcing",
"Slips on wet ground only",
"Heat rash",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_3-3",
            question: "Which is a risk linked to scaffolds?",
            options: [
"Reduced loading concerns",
"Better housekeeping automatically",
"Incomplete boarding or unauthorised changes",
"Improved edge protection",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-3_3-4",
            question: "Which hazard can be associated with other people in the working area?",
            options: [
"Correct training",
"Proper supervision",
"Safe segregation",
"Horseplay or unsafe behaviour",
],
            correctAnswer: 3,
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
"Work faster",
"Remove barriers",
"Throw materials carefully",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_4-2",
            question: "How can ladder risks be reduced?",
            options: [
"Stand on top rung",
"Ensure stable footing, correct angle and proper use",
"Overreach to avoid moving ladder",
"Use ladders in high winds without review",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-3_4-3",
            question: "How can overhead cable risks be controlled?",
            options: [
"Use metal poles near cables",
"Ignore arcing risk",
"Keep safe distances and follow safe systems",
"Touch cables to test if live",
],
            correctAnswer: 2,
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
"Work at Height Regulations",
"RIDDOR only",
"COSHH Regulations",
"Food Safety Regulations",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-3_5-2",
            question: "The main regulation specifically linked to work at height equipment is:",
            options: [
"PPE at Work Regulations only",
"Work at Height Regulations",
"Electricity at Work Regulations only",
"Manual Handling Operations Regulations only",
],
            correctAnswer: 1,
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
"COSHH only",
"Work at Height Regulations",
],
            correctAnswer: 3,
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
"Site fencing",
"Clean drinking water",
"Brickwork tools",
],
            correctAnswer: 0,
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
"Chemicals such as paints, glues and thinners",
"Timber offcuts only",
],
            correctAnswer: 2,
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
"Improved posture from all tasks",
"Noise and vibration exposure",
"No risk from chemicals",
"No risk from fumes",
],
            correctAnswer: 1,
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
"Improved fitness",
"No effect if outdoors",
"Ill health, including respiratory problems",
],
            correctAnswer: 3,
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
"Improved eyesight",
"Increased accidents due to poor decision-making",
"Better compliance with rules",
],
            correctAnswer: 2,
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
"To avoid training requirements",
"To prevent spills, contamination and dangerous reactions",
"To reduce signage",
"To make transport easier only",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-4_4-3",
            question: "Improper storage of flammable materials may lead to:",
            options: [
"Better segregation",
"Improved ventilation",
"Fire/explosion",
"Lower risk",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-4_4-4",
            question: "Correct storage helps protect:",
            options: [
"Shift rota only",
"Vehicle fuel economy only",
"Payroll records only",
"Workers, site and environment",
],
            correctAnswer: 3,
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
"Risk from hazardous substances being transferred to mouth/skin",
"Weather-related hazards",
"Vehicle movements",
],
            correctAnswer: 1,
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
"Clean paperwork",
"Hazardous materials and wastes",
],
            correctAnswer: 3,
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
"It improves visibility",
"It can release hazardous fibres harmful to health",
],
            correctAnswer: 3,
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
"Grey asbestos",
"Brown asbestos",
"Green asbestos",
"White asbestos",
],
            correctAnswer: 1,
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
"Bitumen, tar, lime",
"Amosite, crocidolite, chrysotile",
],
            correctAnswer: 3,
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
"Sunglasses only",
"Flip-flops and shorts",
"Office gloves only",
],
            correctAnswer: 0,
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
"One type of PPE protects against all hazards equally",
"Different substances create different exposure risks",
],
            correctAnswer: 3,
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
"By increasing welfare access",
"By reducing noise",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_1-2",
            question: "Which is a way machinery can injure someone?",
            options: [
"Lower fatigue",
"Entanglement with moving parts",
"Better grip on tools",
"Improved balance",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-5_1-3",
            question: "What injury risk is linked to moving equipment?",
            options: [
"Better hearing",
"Better posture",
"Trapping/crushing injuries",
"Reduced manual handling strain",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-5_1-4",
            question: "Plant movement can cause injury by:",
            options: [
"Reducing obstruction risks",
"Improving site segregation",
"Preventing slips automatically",
"Reversing into pedestrians or workers",
],
            correctAnswer: 3,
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
"Reduced vibration",
"Cutting/shearing/entanglement",
"Better communication",
"Better housekeeping",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-5_2-3",
            question: "What is a hazard associated with some plant equipment?",
            options: [
"Better access control",
"Improved storage",
"Electrocution risk",
"Lower fuel use",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-5_2-4",
            question: "Which statement is correct about plant and equipment risks?",
            options: [
"PPE removes all plant hazards",
"Risks are only from weather",
"Trained workers face no plant risk",
"Risks can include mechanical, noise and contact hazards",
],
            correctAnswer: 3,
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
"Form part of risk control measures",
"Allow closer access while operating",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-5_3-4",
            question: "Removing or bypassing safeguards can:",
            options: [
"Eliminate hazards",
"Reduce need for reporting",
"Improve safety",
"Increase the likelihood of serious injury",
],
            correctAnswer: 3,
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
"Faster work completion",
"Reduced visibility",
"Being struck or crushed",
"Better communication",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-5_4-4",
            question: "What is the safest approach around moving plant?",
            options: [
"Enter blind spots to get attention",
"Walk behind reversing vehicles quickly",
"Assume the operator can see you",
"Stay clear until clear communication/acknowledgement is made",
],
            correctAnswer: 3,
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
"They remove all hazards",
"They are only for office use",
"They replace supervision",
],
            correctAnswer: 0,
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
"They remove need for competence",
"They allow workers to improvise",
"They help workers understand safe zones, roles and precautions",
"They reduce need for communication",
],
            correctAnswer: 2,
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
"Segregate pedestrians and vehicles",
"Allow horseplay in work areas",
"Remove warning signs",
"Ignore operator blind spots",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-5_6-2",
            question: "What is an effective risk control measure for machinery hazards?",
            options: [
"Rely on personal judgement only",
"Use guards, barriers and safe systems of work",
"Work faster near moving parts",
"Reduce training",
],
            correctAnswer: 1,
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
"Use damaged equipment until it fails",
"Ignore noise and entanglement hazards",
"Remove safeguards to improve access",
"Inspect and maintain equipment and report defects",
],
            correctAnswer: 3,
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
"A prohibited action only",
"A hazard or danger ahead",
"A required action only",
"First aid location only",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-5_7-3",
            question: "Why is it important to recognise hazard warning signs around plant?",
            options: [
"They are for visitors only",
"They replace all supervision",
"They alert workers to danger and help prevent accidents",
"They remove all risks",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-5_7-4",
            question: "When operating near machinery, hazard symbols should be:",
            options: [
"Covered if unclear",
"Followed only after an incident",
"Ignored if experienced",
"Obeyed and understood before entering the area",
],
            correctAnswer: 3,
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
"To stop unauthorised use",
"To reduce injury risk from unexpected movement",
"To stop tools being damaged",
"To avoid slowing the task down",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-m1-3",
            question: "Why is personal hygiene important on a construction site?",
            options: [
"It improves appearance standards",
"It supports dress code rules",
"It helps prevent the spread of infection",
"It improves team morale",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m1-4",
            question: "What is one likely result of poor accident prevention and weak health controls at work?",
            options: [
"Greater business growth",
"More promotion opportunities",
"Better work-life balance",
"Harm to workers’ wellbeing",
],
            correctAnswer: 3,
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
"Immediate supervisor/manager",
"Safety committee only",
"The injured person only",
"HR department",
],
            correctAnswer: 0,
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
"To ensure safe procedures are followed",
"To replace training",
"To choose insurance cover",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-m3-3",
            question: "What is the purpose of a dynamic risk assessment?",
            options: [
"To replace all planned risk assessments",
"To remove every risk completely",
"To manage risk as conditions change during the task",
"To assign blame after an incident",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m3-4",
            question: "What is the main danger from overhead cables?",
            options: [
"Heat exposure",
"Poor visibility",
"Noise nuisance",
"Electrical shock/electrocution",
],
            correctAnswer: 3,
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
"Prohibition sign",
"Warning sign",
"Detailed notice sign",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m4-4",
            question: "Why is site safety equipment important when handling materials/equipment?",
            options: [
"It improves productivity",
"It meets project branding",
"It increases load capacity",
"It helps reduce injury and accident risk",
],
            correctAnswer: 3,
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
"Put in place fall prevention/protection measures",
"Use inexperienced workers for simple height tasks",
"Rely on personal judgement",
"Reduce PPE use",
],
            correctAnswer: 0,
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
"Report only serious injuries",
"Submit partial details only",
"Report the incident within the required timeframe",
"Let the injured person investigate themselves",
],
            correctAnswer: 2,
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
"Reduced fire/explosion risk",
"Reduced theft",
"Better stock control",
"Tidier work area",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-m6-2",
            question: "A key risk from using plant/equipment is:",
            options: [
"Office fatigue",
"Entanglement",
"Sunburn",
"Food poisoning",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-m6-3",
            question: "Which option is a main group of hazardous substances found in construction?",
            options: [
"Food pathogens",
"Office detergents",
"Air pollutants",
"Domestic waste only",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m6-4",
            question: "According to safe lifting guidance, which technique is correct?",
            options: [
"Bend the back and keep knees straight",
"Lift quickly to reduce strain",
"Lift with arms stretched out",
"Use the legs and keep the back in a safe position",
],
            correctAnswer: 3,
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
"Anything with the potential to cause harm",
"An unlikely event only",
"A situation with no harm potential",
"A minor inconvenience",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-m7-2",
            question: "What injury could result from moving machine parts?",
            options: [
"Dehydration",
"Amputation or fracture",
"Eye strain",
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
"Training only without controls",
"Discipline only",
"Work faster",
"Engineering controls and safe working practices",
],
            correctAnswer: 3,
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
"Falling if it tips/collapses",
"Poor visibility",
"Weather exposure",
"Damage to property",
],
            correctAnswer: 0,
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
"Electrical shock (primarily a safety risk)",
"Food handling contamination",
"Air pollution/respiratory irritants",
"Stationery cuts",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m8-4",
            question: "Which PPE is commonly used for hazardous materials?",
            options: [
"Hi-vis and fall arrest harnesses",
"Gloves, aprons and earplugs",
"Hard hats and boots only",
"Respirators, coveralls and chemical-resistant suits",
],
            correctAnswer: 3,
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
"Incorrect use of tools/equipment",
"Taking breaks",
"Team-building activities",
"Regular ergonomics checks",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-m9-2",
            question: "Why should accidents and near misses be reported?",
            options: [
"To avoid paperwork later",
"To identify hazards and support corrective action",
"To allocate blame",
"To discourage minor reporting",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-m9-3",
            question: "How can employees follow safe practice during manual handling?",
            options: [
"Only ask for training instead of following procedure",
"Keep manual handling concerns to themselves",
"Follow procedures and use the equipment provided",
"Ignore guidance to save time",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m9-4",
            question: "Which is an example of a workplace hazard?",
            options: [
"A tea break",
"Well-lit stairs",
"Suitable office seating",
"Faulty electrical socket/outlet",
],
            correctAnswer: 3,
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
"Musculoskeletal injuries, including back injury",
"Improved lung function",
"Better agility",
"Improved fitness",
],
            correctAnswer: 0,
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
"Vision problems",
"Respiratory disease",
"Strains",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m10-4",
            question: "Which of the following is a type of asbestos?",
            options: [
"Clay",
"Creosote",
"Carbon",
"Chrysotile",
],
            correctAnswer: 3,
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
"Reduced fire risk",
"Collapse of stacked materials",
"Easier manual handling",
"Better drainage",
],
            correctAnswer: 1,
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
"It replaces site supervision",
"It removes need for risk assessments",
"It is only about speed",
"It helps ensure tasks are done safely and correctly",
],
            correctAnswer: 3,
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
"Better visibility",
"Collision",
"Lower braking distance",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m12-4",
            question: "What is a possible risk from contaminated waste such as asbestos?",
            options: [
"Reduced disposal controls",
"Lower health risk than normal waste",
"Improved air quality",
"Harmful exposure and environmental contamination",
],
            correctAnswer: 3,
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
"Lower loading risk",
"Reduced inspection needs",
"Better access to workface",
],
            correctAnswer: 0,
          },
          {
            id: "hscon-m13-2",
            question: "What is a likely consequence of overreaching on a ladder?",
            options: [
"Reduced need to reposition ladder",
"Loss of balance and fall",
"Better reach with less risk",
"Improved stability",
],
            correctAnswer: 1,
          },
          {
            id: "hscon-m13-3",
            question: "Which risk may arise from unauthorised changes to scaffolds?",
            options: [
"Better load distribution",
"Improved performance",
"Structural instability and fall risk",
"Reduced inspection frequency",
],
            correctAnswer: 2,
          },
          {
            id: "hscon-m13-4",
            question: "Why should near misses be treated seriously even when no one is hurt?",
            options: [
"They prove the system is safe",
"They are only relevant to managers",
"They save time on paperwork",
"They show that controls may be failing and harm could happen next time",
],
            correctAnswer: 3,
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
"Assessing an incident and prioritising treatment",
"Discharging casualties from hospital",
"Diagnosing medical conditions",
"Prescribing medication",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.1-2",
            question: "Which task is part of a first aider’s role after first aid has been given?",
            options: [
"Sharing incident details with colleagues for discussion",
"Recording incidents and actions taken",
"Waiting for a manager to complete all records",
"Destroying all notes to protect privacy",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.1-3",
            question: "A first aider’s responsibilities may include which of the following?",
            options: [
"Giving prescription-only medicines",
"Issuing fit notes",
"Preventing cross-infection and using available equipment safely",
"Carrying out X-rays",
],
            correctAnswer: 2,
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
"Leave it beside the casualty",
"Rinse and reuse it",
"Dispose of it safely and appropriately",
"Put it in a normal bin pocket and dispose later",
],
            correctAnswer: 2,
          },
          {
            id: "efaw-1.2-4",
            question: "To minimise infection risk to self and others, a first aider should:",
            options: [
"Share PPE with colleagues during treatment",
"Leave their own cuts uncovered",
"Avoid cleaning hands after glove removal",
"Cover their own cuts and use appropriate dressings",
],
            correctAnswer: 3,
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
"Ask a bystander to decide",
"Wait for written permission only",
"Begin treatment without speaking",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-1.3-2",
            question: "Why is consent important in first aid?",
            options: [
"It replaces the need for risk assessment",
"It respects the casualty’s choice and autonomy",
"It is only needed in hospitals",
"It guarantees treatment success",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-1.3-3",
            question: "If a casualty is unresponsive and urgent first aid is needed, consent is usually:",
            options: [
"Not relevant because help cannot be given",
"Refused automatically",
"Implied consent",
"Only given by a colleague",
],
            correctAnswer: 2,
          },
          {
            id: "efaw-1.3-4",
            question: "A casualty is conscious and refuses first aid. What should the first aider do?",
            options: [
"Ask witnesses to persuade them physically",
"Treat anyway if the injury looks serious",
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
"Giving medication immediately",
"Checking for further danger",
"Moving all casualties straight away",
"Starting CPR on every casualty",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
"The casualty’s bank details",
"The casualty’s GP surgery opening times",
"The number of casualties and what happened",
"The cause of the accident for legal reporting only",
],
            correctAnswer: 2,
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
"Danger, Response, Airway, Breathing, Circulation",
"Danger, Airway, Response, Breathing, Circulation",
"Airway, Danger, Response, Breathing, Circulation",
"Response, Airway, Breathing, Circulation, Danger",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
"Temperature",
"Response",
"Circulation",
"Breathing",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-2.2-3",
            question: "In the DRABC sequence, what comes after checking Response?",
            options: [
"Skin colour",
"Pulse",
"Airway",
"Circulation",
],
            correctAnswer: 2,
          },
          {
            id: "efaw-2.2-4",
            question: "Why is a primary survey used in first aid?",
            options: [
"To diagnose all injuries fully",
"To decide whether to transport the casualty",
"To complete paperwork before treatment",
"To identify life-threatening problems in a structured order",
],
            correctAnswer: 3,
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
"Send a text message only",
"Wait silently for someone to notice",
"Leave without telling anyone",
],
            correctAnswer: 0,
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
"Get a drink and return later",
"Avoid dealing with the incident",
"Call 999/112 when no other option is available",
"Find someone to complete paperwork",
],
            correctAnswer: 2,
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
"30:2",
"10:1",
"20:2",
"15:2",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.2-2",
            question: "What is the recommended adult chest compression depth during CPR?",
            options: [
"4 cm",
"5 to 6 cm",
"2 to 3 cm",
"More than 7 cm",
],
            correctAnswer: 1,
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
"A casualty who is walking around",
"A casualty with a bruise only",
"A casualty whose airway is at risk from fluids",
"A casualty who is fully conscious and talking normally",
],
            correctAnswer: 2,
          },
          {
            id: "efaw-3.3-4",
            question: "Why might an injured casualty be placed in the recovery position?",
            options: [
"To stop all bleeding",
"To avoid calling emergency services",
"To improve comfort only",
"If the airway is at risk or the first aider must leave briefly to get help",
],
            correctAnswer: 3,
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
"To maintain a stable, open, draining airway",
"To reduce all pain immediately",
"To make them sleep",
"To avoid monitoring breathing",
],
            correctAnswer: 0,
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
"Their right side",
"Their back",
"Their left side",
],
            correctAnswer: 3,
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
"To avoid calling emergency services",
"To help the casualty sleep",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-3.5-2",
            question: "What should the first aider keep checking in a casualty in the recovery position?",
            options: [
"Shoe size",
"Normal breathing",
"Appetite",
"Blood group",
],
            correctAnswer: 1,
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
"Reduce anxiety in bystanders only",
"Avoid moving the casualty again",
"Complete records accurately",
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
"Leave them alone to recover",
"Offer food immediately",
"Open the airway and check breathing",
"Sit the casualty upright straight away",
],
            correctAnswer: 2,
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
"The casualty can cough, speak and breathe",
"The casualty cannot speak at all",
"The casualty is unable to breathe",
"The casualty is unconscious",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
"Mild throat discomfort only",
"Inability to cough effectively and inability to speak",
"Normal breathing and conversation",
"Effective coughing and clear speech",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-4.1-3",
            question: "A casualty is in visible distress and struggling to breathe. Which condition should be suspected?",
            options: [
"Nosebleed",
"Minor burn",
"Severe choking",
"Mild bruising",
],
            correctAnswer: 2,
          },
          {
            id: "efaw-4.1-4",
            question: "Which of the following may indicate severe choking?",
            options: [
"Able to breathe and talk normally",
"Small cough after eating",
"Sneezing repeatedly",
"Unconsciousness",
],
            correctAnswer: 3,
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
"Encourage them to cough",
"Give water",
"Start CPR",
"Give abdominal thrusts immediately",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-4.2-2",
            question: "If severe choking is present and coughing is ineffective, the first aider should give:",
            options: [
"A drink of water",
"Up to 5 back blows",
"A cold compress",
"Rescue breaths first",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-4.2-3",
            question: "If back blows do not clear the obstruction in a conscious adult, what is the next step?",
            options: [
"Blind finger sweep",
"Ask them to eat bread",
"Up to 5 abdominal thrusts",
"Lie the casualty flat and wait",
],
            correctAnswer: 2,
          },
          {
            id: "efaw-4.2-4",
            question: "If required during choking first aid, the first aider should:",
            options: [
"Continue abdominal thrusts only after unconsciousness",
"Avoid calling emergency services until 20 minutes have passed",
"Give a drink to wash the obstruction down",
"Call 999/112 and provide CPR if the casualty becomes unconscious",
],
            correctAnswer: 3,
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
"Blood spurts in time with the heartbeat and may be under pressure",
"Blood appears only after dressing removal",
"Blood is dry around the wound edges",
"Blood trickles slowly from the wound",
],
            correctAnswer: 0,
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
"Blood spurts in short bursts with the heartbeat only",
"No visible bleeding occurs",
"Blood flows profusely from the wound",
"Blood trickles lightly from a graze",
],
            correctAnswer: 2,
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
"Aseptic technique where possible",
"Reusing soiled dressings",
"Touching the wound directly with bare hands",
"Cleaning the wound with unclean cloths",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-5.2-2",
            question: "Which action is appropriate when managing a casualty with external bleeding?",
            options: [
"Make them stand and walk around",
"Sit or lay the casualty and examine the wound",
"Delay looking at the wound until paperwork is complete",
"Give food and drink immediately",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
"Leave the wound uncovered to air dry",
"Apply heat before pressure",
"Apply direct pressure onto (or into) the wound and dress it",
"Massage around the wound",
],
            correctAnswer: 2,
          },
          {
            id: "efaw-5.2-4",
            question: "Which may be included in treatment for catastrophic bleeding?",
            options: [
"Elevation only",
"Cold compress only",
"Adhesive plaster only",
"Wound packing or tourniquet application",
],
            correctAnswer: 3,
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
"Slow deep breathing",
"Warm, dry flushed skin",
"Reduced pulse rate",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.1-2",
            question: "Which breathing pattern may suggest hypovolaemic shock?",
            options: [
"Slow, regular breathing after exercise",
"Fast, shallow breathing",
"Snoring while asleep",
"Breath-holding on command",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
"Pulse becomes permanently irregular only",
"Pulse rate always drops",
"Rise in pulse rate",
"Pulse stops immediately in all cases",
],
            correctAnswer: 2,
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
"Treat the cause, such as bleeding",
"Apply heat directly to the skin",
"Encourage the casualty to walk",
"Give food and drink",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-6.2-2",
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
            id: "efaw-6.2-3",
            question: "What emergency action may be required for a casualty in shock?",
            options: [
"Call only the workplace receptionist",
"Call 111 instead of 999/112 in all cases",
"Call 999/112",
"Wait and review after one hour",
],
            correctAnswer: 2,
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
"Squeeze the skin hard until it comes out",
"Cover, ignore, review next week",
"Clean the area, remove with tweezers, dress",
"Cut the skin open with scissors",
],
            correctAnswer: 2,
          },
          {
            id: "efaw-7.1-4",
            question: "Which advice is appropriate for a nosebleed?",
            options: [
"Blow the nose repeatedly while pinching",
"Put tissue high into the nose and tilt head back",
"Lie flat, head back, swallow blood",
"Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
],
            correctAnswer: 3,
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
"20 minutes",
"10 minutes",
"30 seconds",
"5 minutes",
],
            correctAnswer: 0,
          },
          {
            id: "efaw-7.2-2",
            question: "During first aid for a minor burn/scald, what should be removed if possible?",
            options: [
"Blisters",
"Jewellery and loose clothing",
"Stuck clothing only",
"Dressings already applied",
],
            correctAnswer: 1,
          },
          {
            id: "efaw-7.2-3",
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
            id: "efaw-7.2-4",
            question: "Which is an important part of minor burn/scald first aid?",
            options: [
"Covering before cooling",
"Applying ice directly",
"Delaying cooling until pain increases",
"Determining when to seek advice",
],
            correctAnswer: 3,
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
"Assessing an incident and prioritising treatment",
"Prescribing medicines for children",
"Deciding hospital discharge",
"Diagnosing medical conditions",
],
            correctAnswer: 0,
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
"Giving any medicine without instruction",
"Performing X-rays",
"Safe use of available equipment and knowledge of paediatric first aid contents",
"Issuing prescriptions",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-1.1-4",
            question: "Which is an appropriate responsibility following a distressing paediatric incident?",
            options: [
"Ignoring emotional impact completely",
"Discussing the child’s details publicly",
"Blaming colleagues",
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
"Sling",
"Barrier device",
"Ice pack",
"Cotton wool",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-1.2-3",
            question: "How should contaminated first aid waste be handled?",
            options: [
"Put in a pocket for later",
"Left beside the casualty",
"Disposed of safely and appropriately",
"Rinsed and reused",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-1.2-4",
            question: "To minimise infection risk to self and others, a paediatric first aider should:",
            options: [
"Share PPE between casualties",
"Leave their own cuts uncovered",
"Avoid hand cleaning after removing gloves",
"Cover their own cuts and use appropriate dressings",
],
            correctAnswer: 3,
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
"Under 1 year old",
"Under 2 years old",
"Under 6 months old",
"1 to 5 years old",
],
            correctAnswer: 0,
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
"Infant = under 1 year; child = 1 to 18 years",
"Infant = newborn only; child = over 5 years",
],
            correctAnswer: 2,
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
"To identify hazards and make the area as safe as possible",
"To diagnose the casualty’s illness",
"To complete paperwork before treatment",
"To clean the area first",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.1-2",
            question: "Which action is part of a scene survey?",
            options: [
"Giving medication immediately",
"Checking for further danger",
"Starting CPR on everyone",
"Moving every casualty straight away",
],
            correctAnswer: 1,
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
"Danger, Response, Airway, Breathing, Circulation",
"Response, Airway, Breathing, Circulation, Danger",
"Danger, Airway, Response, Breathing, Circulation",
"Airway, Breathing, Circulation, Danger, Response",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.2-2",
            question: "In the primary survey, what should be checked immediately after Danger?",
            options: [
"Breathing",
"Response",
"Temperature",
"Circulation",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-2.2-3",
            question: "In the DRABC sequence, what follows Response?",
            options: [
"Colour",
"Pulse only",
"Airway",
"Circulation",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-2.2-4",
            question: "Why is a primary survey used?",
            options: [
"To diagnose all injuries fully",
"To replace a head to toe survey",
"To complete records",
"To identify life-threatening problems in a structured order",
],
            correctAnswer: 3,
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
"Send a social message only",
"Leave without telling anyone",
"Wait quietly",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-2.3-2",
            question: "What is an appropriate method for contacting emergency services urgently?",
            options: [
"Ask permission before every emergency call",
"Call 999/112 via speakerphone or ask a bystander to call",
"Wait until treatment is finished",
"Call only 111 for all emergencies",
],
            correctAnswer: 1,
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
"DVLA",
"Citizens Advice",
"HMRC",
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
            id: "epfa-3.1-1",
            question: "CPR should be started when an infant or child is unresponsive and:",
            options: [
"Not breathing or not breathing normally",
"Sleeping",
"Crying loudly",
"Breathing normally",
],
            correctAnswer: 0,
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
"Normal breathing has returned",
"This may be agonal breathing and CPR may be required",
"CPR is never used in children",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.1-4",
            question: "Which statement best matches the indicative content for paediatric CPR?",
            options: [
"Start CPR only after 10 minutes of observation",
"Start CPR only if there is no pulse",
"Start CPR for all sleeping infants",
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
"100 to 120 per minute",
"60 to 80 per minute",
"80 to 100 per minute",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.2-3",
            question: "Which statement about paediatric rescue breaths is correct?",
            options: [
"Take 20 seconds to deliver 2 breaths",
"Blow as hard as possible",
"Blow steadily for about 1 second to make the chest rise",
"Rescue breaths are not used in paediatric CPR",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.2-4",
            question: "When an AED is available during paediatric CPR, the first aider should:",
            options: [
"Remove pads if the casualty moves",
"Wait for a doctor before turning it on",
"Ignore it and continue CPR only",
"Follow AED instructions and place pads correctly",
],
            correctAnswer: 3,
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
"During severe choking while conscious",
"When fully alert and walking",
"When not breathing normally",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.3-2",
            question: "Which casualty may still need recovery position despite injury?",
            options: [
"A fully alert casualty with a bruise",
"A casualty whose airway is at risk from fluids",
"A casualty who is eating and drinking",
"A casualty walking normally",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.3-3",
            question: "An infant or child with lowered response, normal breathing and no need for CPR should usually be:",
            options: [
"Given food",
"Started on CPR",
"Placed in the recovery position",
"Sat upright unsupported",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.3-4",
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
"Only if they wake up",
"Every 5 minutes",
"Onto the opposite side every 30 minutes",
"Only when parents arrive",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.4-4",
            question: "Which statement about recovery position monitoring is correct?",
            options: [
"No further checks are needed after positioning",
"Monitoring is only for children, not infants",
"Breathing checks are only needed every hour",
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
"Appetite",
"Normal breathing",
"Weight",
"Hair colour",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.5-3",
            question: "If an infant or child in the recovery position stops breathing normally, the first aider should:",
            options: [
"Place on their front",
"Give water",
"Reassess and start CPR as appropriate",
"Continue to monitor",
],
            correctAnswer: 2,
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
"Keep the casualty safe by removing dangers",
"Put something in the mouth",
"Restrain the casualty",
"Force them upright",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-3.6-2",
            question: "What should be noted during a seizure?",
            options: [
"Eye colour",
"Time started and duration",
"Favourite food",
"School year",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-3.6-3",
            question: "After a seizure has stopped, the first aider should:",
            options: [
"Offer food immediately",
"Sit the casualty up at once",
"Open the airway and check breathing",
"Leave them alone",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
"Giving a drink during the seizure",
"Putting fingers in the mouth",
"Preventing all movement by holding them down",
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
            id: "epfa-4.1-1",
            question: "Which sign suggests mild choking in an infant or child?",
            options: [
"Able to cough, cry/speak and breathe",
"Unable to breathe",
"Unconsciousness",
"Silent distress only",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-4.1-2",
            question: "Which sign suggests severe choking?",
            options: [
"Sneezing",
"Unable to cough effectively and unable to speak or cry",
"Effective cough and normal speech/cry",
"Mild throat irritation only",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-4.1-3",
            question: "Which of the following may indicate severe choking?",
            options: [
"Talking clearly",
"Hiccups after eating",
"Visible distress and struggling to breathe",
"Drinking normally",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-4.1-4",
            question: "Which sign may occur in severe choking?",
            options: [
"Normal breathing",
"Strong effective coughing",
"Playing normally",
"Unconsciousness",
],
            correctAnswer: 3,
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
"Start CPR",
"Give abdominal thrusts immediately",
"Give water",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-4.2-2",
            question: "If severe choking is present, what should the first aider give first?",
            options: [
"5 rescue breaths",
"Up to 5 back blows",
"A cold compress",
"A drink",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-4.2-3",
            question: "If back blows do not clear the obstruction, what may be given next?",
            options: [
"Blind finger sweeps",
"A nose clip",
"Up to 5 abdominal thrusts (or chest thrusts for infants)",
"Food to swallow",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-4.2-4",
            question: "If the infant or child becomes unconscious during choking, the first aider should:",
            options: [
"Continue back blows only",
"Wait for recovery",
"Sit them upright",
"Call 999/112 when required and start CPR",
],
            correctAnswer: 3,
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
"Blood spurts in time with the heartbeat and may be under pressure",
"No visible bleeding",
"Blood is dry around the wound",
"Blood trickles slowly",
],
            correctAnswer: 0,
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
"Blood trickles from a graze",
"Blood dries instantly",
"Blood flows profusely from the wound",
"Blood spurts with the heartbeat only",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
"It spurts under pressure",
"It is usually life-threatening",
"It always needs a tourniquet",
"Blood trickles and is not normally life-threatening",
],
            correctAnswer: 3,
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
"Ignoring contamination",
"Reusing dressings",
"Bare hands on the wound",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-5.2-2",
            question: "Which action is appropriate when managing paediatric external bleeding?",
            options: [
"Delay treatment until records are completed",
"Sit or lay the casualty and examine the wound",
"Make them stand and walk",
"Give food first",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-5.2-3",
            question: "What is a standard first aid measure for external bleeding?",
            options: [
"Apply heat before pressure",
"Leave the wound uncovered",
"Apply direct pressure onto (or into) the wound and dress it",
"Massage around the wound",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-5.2-4",
            question: "Which may be included in catastrophic bleeding treatment?",
            options: [
"Ice pack only",
"Elevation only",
"Plaster only",
"Wound packing or tourniquet application",
],
            correctAnswer: 3,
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
"Slow deep breathing",
"Warm flushed skin",
"Reduced pulse rate",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.1-2",
            question: "Which breathing pattern may suggest shock?",
            options: [
"Slow breathing during sleep",
"Fast, shallow breathing",
"Hiccups",
"Yawning",
],
            correctAnswer: 1,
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
            id: "epfa-6.2-1",
            question: "What is a key first aid priority in hypovolaemic shock?",
            options: [
"Treat the cause, such as bleeding",
"Encourage walking",
"Give food and drink immediately",
"Apply heat directly to skin",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-6.2-2",
            question: "Which may be part of first aid for shock?",
            options: [
"Delaying help",
"Correct casualty positioning and keeping them warm",
"Sitting upright in all cases",
"Giving alcohol",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-6.2-3",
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
"Irrigation, dressing and seeking medical advice",
"Heat and massage",
"Abdominal thrusts",
"Ignoring if the skin is broken",
],
            correctAnswer: 0,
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
"Giving hot drinks",
"Giving sips of cold water and monitoring for allergic reaction",
"Scraping the tongue with a spoon",
],
            correctAnswer: 2,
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
"30:2",
"15:2",
"10:1",
"20:2",
],
            correctAnswer: 0,
          },
          {
            id: "epfa-extra-2",
            question: "Which statement is correct for choking first aid in infants?",
            options: [
"Use abdominal thrusts instead of chest thrusts",
"Use chest thrusts rather than abdominal thrusts",
"Skip back blows",
"Give only rescue breaths",
],
            correctAnswer: 1,
          },
          {
            id: "epfa-extra-3",
            question: "For a bump or bruise in a child, appropriate first aid may include:",
            options: [
"Applying heat immediately",
"Tight bandaging for one hour",
"A cold compress for 10 minutes",
"Cutting the skin to release pressure",
],
            correctAnswer: 2,
          },
          {
            id: "epfa-extra-4",
            question: "For a small splinter in a child (visible and easy to remove), the correct sequence is:",
            options: [
"Cover and ignore",
"Squeeze hard, leave open, monitor",
"Cut skin with scissors, remove, bandage",
"Clean area, remove with tweezers, dress",
],
            correctAnswer: 3,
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
"Follow the AED's spoken and visual prompts",
"Remove the pads if the casualty moves",
"Continue CPR without listening to the AED",
"Turn the AED off until emergency services arrive",
],
            correctAnswer: 0,
          },
          {
            id: "faw-0.0-2",
            question: "Which of the following is the best description of implied consent in first aid?",
            options: [
"Consent given by any bystander",
"Consent assumed when an unresponsive casualty needs urgent first aid",
"Consent given in writing only",
"Consent from a manager on behalf of the casualty",
],
            correctAnswer: 1,
          },
          {
            id: "faw-0.0-3",
            question: "Which sign is most likely to indicate severe choking rather than mild choking?",
            options: [
"The casualty has a sore throat after eating",
"The casualty can breathe and answer questions",
"The casualty is unable to speak and struggling to breathe",
"The casualty can cough and speak",
],
            correctAnswer: 2,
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
"Waiting for a manager to complete all records",
"Recording incidents and actions taken",
"Sharing incident details with colleagues for discussion",
"Destroying all notes to protect privacy",
],
            correctAnswer: 1,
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
"Making public statements about the casualty",
"Ignoring their own reaction and returning to work immediately",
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
            id: "faw-a-1.2-1",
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
"Dispose of it safely and appropriately",
"Leave it beside the casualty",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-1.2-4",
            question: "To minimise infection risk to self and others, a first aider should:",
            options: [
"Share PPE with colleagues during treatment",
"Avoid cleaning hands after glove removal",
"Leave their own cuts uncovered",
"Cover their own cuts and use appropriate dressings",
],
            correctAnswer: 3,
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
"Ask a bystander to decide",
"Wait for written permission only",
],
            correctAnswer: 0,
          },
          {
            id: "faw-a-1.3-2",
            question: "Why is consent important in first aid?",
            options: [
"It guarantees treatment success",
"It respects the casualty’s choice and autonomy",
"It replaces the need for risk assessment",
"It is only needed in hospitals",
],
            correctAnswer: 1,
          },
          {
            id: "faw-a-1.3-3",
            question: "If a casualty is unresponsive and urgent first aid is needed, consent is usually:",
            options: [
"Refused automatically",
"Only given by a colleague",
"Implied consent",
"Not relevant because help cannot be given",
],
            correctAnswer: 2,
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
"To identify hazards and make the area as safe as possible",
"To diagnose the casualty’s illness",
"To question witnesses in detail first",
"To clean the scene before treatment",
],
            correctAnswer: 0,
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
"The cause of the accident for legal reporting only",
"The casualty’s GP surgery opening times",
"The number of casualties and what happened",
"The casualty’s bank details",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-2.1-4",
            question: "During a scene survey, a first aider may need to:",
            options: [
"Ask everyone to leave and lock the area",
"Wait for emergency services before doing anything",
"Treat the loudest casualty first regardless of severity",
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
"Circulation",
"Airway",
"Pulse",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-2.2-4",
            question: "Why is a primary survey used in first aid?",
            options: [
"To complete paperwork before treatment",
"To decide whether to transport the casualty",
"To diagnose all injuries fully",
"To identify life-threatening problems in a structured order",
],
            correctAnswer: 3,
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
"Send a text message only",
"Wait silently for someone to notice",
"Leave without telling anyone",
],
            correctAnswer: 0,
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
"Call 999/112 when no other option is available",
"Avoid dealing with the incident",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
"DVLA",
"HMRC",
"Citizens Advice",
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
"CPR is not needed",
"The casualty is choking only",
"This may be agonal breathing and CPR may be required",
"Normal breathing has returned",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.1-4",
            question: "Which statement best matches the indicative content for starting CPR?",
            options: [
"Start CPR only after 10 minutes of monitoring",
"Start CPR for any unconscious casualty",
"Start CPR only if there is no pulse",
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
            id: "faw-a-3.2-1",
            question: "What is the correct compression to ventilation ratio for adult CPR?",
            options: [
"30:2",
"20:2",
"10:1",
"15:2",
],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.2-2",
            question: "What is the recommended adult chest compression depth during CPR?",
            options: [
"4 cm",
"5 to 6 cm",
"More than 7 cm",
"2 to 3 cm",
],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.2-3",
            question: "What is the recommended chest compression rate for adult CPR?",
            options: [
"80 to 100 per minute",
"60 to 80 per minute",
"100 to 120 per minute",
"120 to 140 per minute",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.2-4",
            question: "Which statement about rescue breaths is correct?",
            options: [
"Deliver each breath as fast as possible",
"Give 5 breaths before any compressions",
"Chest rise is not important",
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
            id: "faw-a-3.3-1",
            question: "When is the recovery position usually appropriate?",
            options: [
"When the casualty is unresponsive, breathing normally and does not need CPR",
"When the casualty is fully alert and walking",
"When the casualty is not breathing normally",
"When the casualty is choking and conscious",
],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.3-2",
            question: "A casualty has a lowered level of response but is breathing normally and is uninjured. What is the most appropriate action?",
            options: [
"Start CPR",
"Place in the recovery position",
"Give food and drink",
"Sit them upright unsupported",
],
            correctAnswer: 1,
          },
          {
            id: "faw-a-3.3-3",
            question: "Which casualty may still need to be placed in the recovery position despite injury?",
            options: [
"A casualty who is walking around",
"A casualty with a bruise only",
"A casualty whose airway is at risk from fluids",
"A casualty who is fully conscious and talking normally",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.3-4",
            question: "Why might an injured casualty be placed in the recovery position?",
            options: [
"To avoid calling emergency services",
"To improve comfort only",
"To stop all bleeding",
"If the airway is at risk or the first aider must leave briefly to get help",
],
            correctAnswer: 3,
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
"To maintain a stable, open, draining airway",
"To reduce all pain immediately",
"To make them sleep",
"To avoid monitoring breathing",
],
            correctAnswer: 0,
          },
          {
            id: "faw-a-3.4-2",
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
            id: "faw-a-3.4-3",
            question: "If a casualty remains in the recovery position for a prolonged period, they should generally be turned:",
            options: [
"Only if they wake up",
"Only when emergency services arrive",
"Onto the opposite side every 30 minutes",
"Every 5 minutes",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.4-4",
            question: "A heavily pregnant casualty requiring the recovery position should be placed on:",
            options: [
"Their back",
"Their right side",
"Their front",
"Their left side",
],
            correctAnswer: 3,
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
"Continue to monitor and wait",
"Reassess and begin CPR as appropriate",
"Give a drink",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.5-4",
            question: "The purpose of continual airway and breathing monitoring is to:",
            options: [
"Reduce anxiety in bystanders only",
"Avoid moving the casualty again",
"Complete records accurately",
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
            id: "faw-a-3.6-1",
            question: "During a generalised seizure, the first aider should:",
            options: [
"Keep the casualty safe by removing nearby dangers",
"Put something in the casualty’s mouth",
"Restrain the casualty firmly",
"Force them into the recovery position immediately",
],
            correctAnswer: 0,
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
"Open the airway and check breathing",
"Offer food immediately",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-3.6-4",
            question: "Which is an appropriate consideration in seizure first aid?",
            options: [
"Placing fingers in the mouth",
"Giving a drink during the seizure",
"Preventing all movement by holding the casualty down",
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
"Inability to cough effectively and inability to speak",
"Effective coughing and clear speech",
"Mild throat discomfort only",
],
            correctAnswer: 1,
          },
          {
            id: "faw-a-4.1-3",
            question: "A casualty is in visible distress and struggling to breathe. Which condition should be suspected?",
            options: [
"Nosebleed",
"Minor burn",
"Severe choking",
"Mild bruising",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-4.1-4",
            question: "Which of the following may indicate severe choking?",
            options: [
"Sneezing repeatedly",
"Able to breathe and talk normally",
"Small cough after eating",
"Unconsciousness",
],
            correctAnswer: 3,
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
"Encourage them to cough",
"Give abdominal thrusts immediately",
"Give water",
"Start CPR",
],
            correctAnswer: 0,
          },
          {
            id: "faw-a-4.2-2",
            question: "If severe choking is present and coughing is ineffective, the first aider should give:",
            options: [
"A drink of water",
"Up to 5 back blows",
"Rescue breaths first",
"A cold compress",
],
            correctAnswer: 1,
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
"Give a drink to wash the obstruction down",
"Avoid calling emergency services until 20 minutes have passed",
"Continue abdominal thrusts only after unconsciousness",
"Call 999/112 and provide CPR if the casualty becomes unconscious",
],
            correctAnswer: 3,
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
"Blood spurts in short bursts with the heartbeat only",
"No visible bleeding occurs",
"Blood flows profusely from the wound",
"Blood trickles lightly from a graze",
],
            correctAnswer: 2,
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
"Aseptic technique where possible",
"Cleaning the wound with unclean cloths",
"Reusing soiled dressings",
"Touching the wound directly with bare hands",
],
            correctAnswer: 0,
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
"Apply direct pressure onto (or into) the wound and dress it",
"Leave the wound uncovered to air dry",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-5.2-4",
            question: "Which may be included in treatment for catastrophic bleeding?",
            options: [
"Elevation only",
"Adhesive plaster only",
"Cold compress only",
"Wound packing or tourniquet application",
],
            correctAnswer: 3,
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
"Slow deep breathing",
"Reduced pulse rate",
"Warm, dry flushed skin",
],
            correctAnswer: 0,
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
"Pulse rate always drops",
"Pulse becomes permanently irregular only",
"Rise in pulse rate",
"Pulse stops immediately in all cases",
],
            correctAnswer: 2,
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
"Treat the cause, such as bleeding",
"Apply heat directly to the skin",
"Give food and drink",
"Encourage the casualty to walk",
],
            correctAnswer: 0,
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
"Call 999/112",
"Call 111 instead of 999/112 in all cases",
],
            correctAnswer: 2,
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
"Firm dressing and elevation only",
"Cold compress for 10 minutes",
"Break the skin to release pressure",
"Warm bath immediately",
],
            correctAnswer: 1,
          },
          {
            id: "faw-a-7.1-3",
            question: "Which sequence best matches first aid for a small splinter (visible and easy to remove)?",
            options: [
"Squeeze the skin hard until it comes out",
"Cover, ignore, review next week",
"Clean the area, remove with tweezers, dress",
"Cut the skin open with scissors",
],
            correctAnswer: 2,
          },
          {
            id: "faw-a-7.1-4",
            question: "Which advice is appropriate for a nosebleed?",
            options: [
"Put tissue high into the nose and tilt head back",
"Blow the nose repeatedly while pinching",
"Lie flat, head back, swallow blood",
"Sit down, head tipped forwards, pinch soft part of nose, breathe through mouth",
],
            correctAnswer: 3,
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
"20 minutes",
"30 seconds",
"5 minutes",
"10 minutes",
],
            correctAnswer: 0,
          },
          {
            id: "faw-a-7.2-2",
            question: "During first aid for a minor burn/scald, what should be removed if possible?",
            options: [
"Dressings already applied",
"Jewellery and loose clothing",
"Blisters",
"Stuck clothing only",
],
            correctAnswer: 1,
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
"Applying ice directly",
"Covering before cooling",
"Delaying cooling until pain increases",
"Determining when to seek advice",
],
            correctAnswer: 3,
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
"SAMPLE",
"AVPU",
"FAST",
"DRABC",
],
            correctAnswer: 0,
          },
          {
            id: "faw-b-1.1-2",
            question: "When gathering a casualty history, which of the following should be collected?",
            options: [
"Holiday plans, next of kin preference",
"Signs and symptoms, event history, last meal",
"Payroll number, job title, salary",
"National Insurance number, address history",
],
            correctAnswer: 1,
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
"As a systematic check once airway is protected/continually monitored",
"Before checking airway and breathing",
"Only on unconscious casualties",
"Only after a full diagnosis is made",
],
            correctAnswer: 0,
          },
          {
            id: "faw-b-1.2-2",
            question: "Which order best reflects a systematic head to toe survey?",
            options: [
"Arms, legs, chest, abdomen, head",
"Head and neck, shoulders and chest, abdomen, legs and arms",
"Chest, head, arms, neck, legs",
"Feet, legs, abdomen, chest, head",
],
            correctAnswer: 1,
          },
          {
            id: "faw-b-1.2-3",
            question: "A head to toe survey may be conducted on a casualty who is:",
            options: [
"Choking and unable to cough",
"Unresponsive with an unprotected airway",
"Conscious, with airway continually monitored",
"Not breathing normally and requiring CPR",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-1.2-4",
            question: "What is the purpose of a head to toe survey?",
            options: [
"To confirm a medical diagnosis",
"To avoid asking questions",
"To replace the primary survey",
"To systematically check for injuries after immediate life-threatening issues are addressed",
],
            correctAnswer: 3,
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
"Hiccups",
"Itching and sneezing",
"Warm hands only",
],
            correctAnswer: 0,
          },
          {
            id: "faw-b-2.1-2",
            question: "Which finding may be associated with a suspected sprain or strain?",
            options: [
"Unequal pupils",
"Swelling or bruising",
"Wheezing",
"Crushing chest pain",
],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.1-3",
            question: "Which term describes a grating sensation/sound that may be present with bone injury?",
            options: [
"Cyanosis",
"Anaphylaxis",
"Crepitus",
"Pallor",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-2.1-4",
            question: "Which combination best supports suspicion of a fracture/dislocation?",
            options: [
"Nausea, diarrhoea, cramps only",
"Sneezing, cough, sore throat",
"Rash, flushing, itching",
"Tenderness, irregularity, loss of power",
],
            correctAnswer: 3,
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
"Immobilise/keep the injury still",
"Encourage movement to test the joint",
"Apply heat immediately",
"Massage the area firmly",
],
            correctAnswer: 0,
          },
          {
            id: "faw-b-2.2-2",
            question: "Which may be appropriate for a suspected fracture or dislocation depending on severity?",
            options: [
"Return to work after 10 minutes",
"Call 999/112 or arrange transport to hospital",
"Ignore if swelling is minor",
"Give food and monitor only",
],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.2-3",
            question: "Which acronym reflects first aid for sprains and strains in the indicative content?",
            options: [
"FAST",
"SAMPLE",
"RICE (Rest, Ice, Compression/comfortable support, Elevation)",
"AVPU",
],
            correctAnswer: 2,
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
"Figure-of-eight bandage",
"Elevated sling",
"Support sling",
"Compression wrap only",
],
            correctAnswer: 1,
          },
          {
            id: "faw-b-2.3-3",
            question: "When applying any sling, the first aider should check:",
            options: [
"The casualty cannot move any fingers",
"The hand is hanging lower than the elbow in all cases",
"The casualty can still feel and move fingers and circulation is not compromised",
"The sling is tied as tightly as possible",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-2.3-4",
            question: "What must be demonstrated for this assessment criterion?",
            options: [
"A support sling only",
"An elevated sling only",
"A tourniquet and a sling",
"Both a support sling and an elevated sling",
],
            correctAnswer: 3,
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
"Occupation",
"Eye colour",
"Shoe size",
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
"Nosebleed after sneezing",
"Bruise on the shin only",
"Pain or tenderness in the neck or back",
"Mild itching on the arm",
],
            correctAnswer: 2,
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
"Tilting the head back repeatedly",
"Maintaining airway and breathing",
"Massaging the scalp firmly",
"Ignoring response levels if breathing is normal",
],
            correctAnswer: 1,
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
"Call 999/112",
"Wait for a manager",
"Call 111 only in all cases",
],
            correctAnswer: 1,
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
"Recovery position is never used in any circumstance",
"Airway takes priority, while protecting the spine as far as possible",
],
            correctAnswer: 3,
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
"Giving food and drink",
"Supporting the injury",
"Massaging the ribs",
"Applying a tourniquet",
],
            correctAnswer: 1,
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
"Elevate both legs immediately",
"Leave the wound open to fresh air",
],
            correctAnswer: 3,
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
"Handedness",
"Time of day",
],
            correctAnswer: 0,
          },
          {
            id: "faw-b-5.1-2",
            question: "Which combination is relevant when assessing burn/scald severity?",
            options: [
"Appetite, blood group and postcode",
"Cause, depth and location",
"Temperature outside and weather forecast",
"Occupation, travel history and height",
],
            correctAnswer: 1,
          },
          {
            id: "faw-b-5.1-3",
            question: "Why is the casualty’s age relevant when assessing burns/scalds?",
            options: [
"It only matters for paperwork",
"It is unrelated to burn management",
"Age can affect risk and severity assessment",
"It is only relevant in electrical burns",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-5.1-4",
            question: "Which of the following is part of recognising burn severity?",
            options: [
"Measuring blood pressure only",
"Checking whether the casualty has eaten",
"Asking about medication first",
"Assessing cause, age, size, depth and location",
],
            correctAnswer: 3,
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
"Neutralising with another chemical",
"Brushing away dry/powder chemicals before irrigation",
"Covering tightly before washing",
"Applying ointment immediately",
],
            correctAnswer: 1,
          },
          {
            id: "faw-b-5.2-3",
            question: "When treating a chemical burn involving the face or eyes, priority should be given to:",
            options: [
"Cooling with ice",
"Waiting to identify the exact chemical before doing anything",
"Treating the face/eyes urgently and irrigating appropriately",
"Bandaging both eyes closed first",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-5.2-4",
            question: "For an electrical burn, the first aider should first:",
            options: [
"Touch the casualty to check responsiveness",
"Move metal objects nearby",
"Apply ice to the burn",
"Ensure it is safe to approach/touch the casualty",
],
            correctAnswer: 3,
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
"Using tweezers to remove particles from the eyeball",
"Covering both eyes immediately",
"Rubbing the eye vigorously",
],
            correctAnswer: 0,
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
"Waiting for the pain to settle",
"Irrigation with large volumes of clean water (unless contraindicated) and calling 999/112",
"Covering the eye without irrigation",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-6.1-4",
            question: "For an embedded object in the eye, first aid may include:",
            options: [
"Irrigating until the object falls out",
"Removing the object carefully with fingers",
"Asking the casualty to blink rapidly",
"Covering the injured eye and arranging urgent medical help",
],
            correctAnswer: 3,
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
"Looking at poison",
"Thinking about poison",
"Hearing about poison",
],
            correctAnswer: 0,
          },
          {
            id: "faw-b-7.1-2",
            question: "Which route describes poison entering through breathing in fumes?",
            options: [
"Ingested",
"Inhalation",
"Injected",
"Absorbed",
],
            correctAnswer: 1,
          },
          {
            id: "faw-b-7.1-3",
            question: "A substance entering through the skin is described as:",
            options: [
"Injected",
"Inhaled",
"Absorbed",
"Ingested",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-7.1-4",
            question: "Which route describes poison entering directly into skin tissue, muscle or blood vessels?",
            options: [
"Ingested",
"Absorbed",
"Inhaled",
"Injected",
],
            correctAnswer: 3,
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
"Induce vomiting",
"Give food immediately",
"Leave the casualty alone",
],
            correctAnswer: 0,
          },
          {
            id: "faw-b-7.2-2",
            question: "For a corrosive substance on the skin, first aid may include:",
            options: [
"Applying ointment first",
"Diluting and washing away with water",
"Covering with a dry dressing only",
"Rubbing the skin to remove the chemical",
],
            correctAnswer: 1,
          },
          {
            id: "faw-b-7.2-3",
            question: "For a swallowed corrosive substance, first aid may include (if sufficiently responsive):",
            options: [
"Giving alcohol",
"Lying flat and waiting",
"Rinsing the mouth, then giving frequent sips of milk or water",
"Forcing vomiting",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-7.2-4",
            question: "In suspected sudden poisoning, first aid may include:",
            options: [
"Giving unknown antidotes from a first aid kit",
"Encouraging vigorous exercise",
"Delaying help until the substance is identified exactly",
"Calling 999/112, protecting airway and breathing, and resuscitation if necessary using PPE/barrier devices",
],
            correctAnswer: 3,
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
"Ear pain",
"Bruise on the arm",
"Nosebleed",
],
            correctAnswer: 0,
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
"Pale, cold clammy skin and fast pulse",
"High temperature and rash only",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-8.1-4",
            question: "Which statement best describes anaphylaxis onset?",
            options: [
"Usually slow and mild over several weeks",
"Never affects breathing",
"Only affects the skin",
"Rapid onset and rapid progression of a life-threatening problem",
],
            correctAnswer: 3,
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
"Give another drink",
"Monitor only",
"Begin resuscitation as required",
],
            correctAnswer: 3,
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
"A training device",
"A live auto-injector",
"A pen torch",
"A syringe with water",
],
            correctAnswer: 0,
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
"To assess safe and correct technique without using a live device",
"To replace emergency services",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-8.3-4",
            question: "Which statement is correct for this criterion?",
            options: [
"The learner may demonstrate on another learner using a live device",
"The learner must inject themselves with a live device",
"The learner only needs to describe it verbally",
"The learner must demonstrate use of a training device, not a live auto-injector",
],
            correctAnswer: 3,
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
"Sudden facial droop and slurred speech only",
"Rash, itching and swelling only",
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
"Inhalation, ingestion, absorption, injection",
"Rest, ice, compression, elevation",
"Aura, tonic phase, clonic phase, recovery phase",
"FAST, AVPU, SAMPLE, DRABC",
],
            correctAnswer: 2,
          },
          {
            id: "faw-b-9.1-4",
            question: "Which signs may suggest a diabetic hypoglycaemic emergency?",
            options: [
"Severe back pain after lifting",
"Slow onset over weeks with rash",
"Crushing chest pain only",
"Fast onset, lowered response, pale cold sweaty skin",
],
            correctAnswer: 3,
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
"Antibiotics",
"Aspirin",
"Adrenaline auto-injector",
"Insulin",
],
            correctAnswer: 1,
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
"Hypoglycaemia: give glucose to all casualties regardless of response level",
"Asthma attack: assist with reliever inhaler and spacer, calm and reassure, determine when to call 999/112",
],
            correctAnswer: 3,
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
"Assessing an incident and prioritising treatment",
"Diagnosing medical conditions",
"Deciding hospital discharge",
"Prescribing medicines for children",
],
            correctAnswer: 0,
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
"Safe use of available equipment and knowledge of paediatric first aid contents",
"Performing X-rays",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-1.1-4",
            question: "Which is an appropriate responsibility following a distressing paediatric incident?",
            options: [
"Discussing the child’s details publicly",
"Blaming colleagues",
"Ignoring emotional impact completely",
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
            id: "pfa-a-1.2-1",
            question: "What is the most appropriate way to reduce infection risk during paediatric first aid?",
            options: [
"Use PPE and practise good hand hygiene",
"Wash hands only at the end of the day",
"Avoid dressings to save time",
"Reuse gloves if they look clean",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-1.2-2",
            question: "Which item may be used to reduce infection risk during rescue breaths?",
            options: [
"Cotton wool",
"Barrier device",
"Ice pack",
"Sling",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-1.2-3",
            question: "How should contaminated first aid waste be handled?",
            options: [
"Rinsed and reused",
"Put in a pocket for later",
"Disposed of safely and appropriately",
"Left beside the casualty",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-1.2-4",
            question: "To minimise infection risk to self and others, a paediatric first aider should:",
            options: [
"Avoid hand cleaning after removing gloves",
"Share PPE between casualties",
"Leave their own cuts uncovered",
"Cover their own cuts and use appropriate dressings",
],
            correctAnswer: 3,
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
"Under 1 year old",
"Under 6 months old",
"Under 2 years old",
"1 to 5 years old",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-1.3-2",
            question: "For paediatric first aid treatment, a child is classed as:",
            options: [
"1 to 12 years only",
"1 to 18 years old",
"2 to 18 years old",
"1 to 16 years only",
],
            correctAnswer: 1,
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
            id: "pfa-a-2.1-1",
            question: "What is the main purpose of a scene survey?",
            options: [
"To identify hazards and make the area as safe as possible",
"To complete paperwork before treatment",
"To clean the area first",
"To diagnose the casualty’s illness",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.1-2",
            question: "Which action is part of a scene survey?",
            options: [
"Moving every casualty straight away",
"Checking for further danger",
"Giving medication immediately",
"Starting CPR on everyone",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-2.1-3",
            question: "A scene survey may include identifying:",
            options: [
"The family’s home address history",
"The child’s favourite food",
"The number of casualties and what happened",
"The casualty’s school records",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-2.1-4",
            question: "During a scene survey, a paediatric first aider may need to:",
            options: [
"Ignore bystanders completely",
"Wait for emergency services before doing anything",
"Treat the noisiest casualty first only",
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
            id: "pfa-a-2.2-1",
            question: "What is the correct primary survey sequence listed in the indicative content?",
            options: [
"Danger, Response, Airway, Breathing, Circulation",
"Danger, Airway, Response, Breathing, Circulation",
"Response, Airway, Breathing, Circulation, Danger",
"Airway, Breathing, Circulation, Danger, Response",
],
            correctAnswer: 0,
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
"Circulation",
"Pulse only",
"Airway",
"Colour",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-2.2-4",
            question: "Why is a primary survey used?",
            options: [
"To replace a head to toe survey",
"To diagnose all injuries fully",
"To complete records",
"To identify life-threatening problems in a structured order",
],
            correctAnswer: 3,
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
"Leave without telling anyone",
"Send a social message only",
"Wait quietly",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-2.3-2",
            question: "What is an appropriate method for contacting emergency services urgently?",
            options: [
"Ask permission before every emergency call",
"Call 999/112 via speakerphone or ask a bystander to call",
"Wait until treatment is finished",
"Call only 111 for all emergencies",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-2.3-3",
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
            id: "pfa-a-2.3-4",
            question: "Which service may be appropriate for urgent medical advice when it is not a 999/112 emergency?",
            options: [
"Citizens Advice",
"DVLA",
"HMRC",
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
"CPR is never used in children",
"The child is just tired",
"This may be agonal breathing and CPR may be required",
"Normal breathing has returned",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-3.1-4",
            question: "Which statement best matches the indicative content for paediatric CPR?",
            options: [
"Start CPR for all sleeping infants",
"Start CPR only after 10 minutes of observation",
"Start CPR only if there is no pulse",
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
            id: "pfa-a-3.2-1",
            question: "Paediatric CPR demonstration must include how many initial rescue breaths?",
            options: [
"5",
"3",
"2",
"10",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.2-2",
            question: "What compression rate should be used during paediatric CPR?",
            options: [
"80 to 100 per minute",
"100 to 120 per minute",
"120 to 140 per minute",
"60 to 80 per minute",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-3.2-3",
            question: "Which statement about paediatric rescue breaths is correct?",
            options: [
"Blow as hard as possible",
"Take 20 seconds to deliver 2 breaths",
"Blow steadily for about 1 second to make the chest rise",
"Rescue breaths are not used in paediatric CPR",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-3.2-4",
            question: "When an AED is available during paediatric CPR, the first aider should:",
            options: [
"Remove pads if the casualty moves",
"Wait for a doctor before turning it on",
"Ignore it and continue CPR only",
"Follow AED instructions and place pads correctly",
],
            correctAnswer: 3,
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
"Placed in the recovery position",
"Sat upright unsupported",
],
            correctAnswer: 2,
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
"To identify cardiac arrest immediately if it occurs",
"To reduce bruising",
"To avoid moving them again",
"To help the casualty sleep",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.5-2",
            question: "What should the paediatric first aider continually check?",
            options: [
"Weight",
"Normal breathing",
"Appetite",
"Hair colour",
],
            correctAnswer: 1,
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
"Reassure bystanders only",
"Complete paperwork",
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
            id: "pfa-a-3.6-1",
            question: "During a generalised seizure, the first aider should:",
            options: [
"Keep the casualty safe by removing dangers",
"Restrain the casualty",
"Put something in the mouth",
"Force them upright",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-3.6-2",
            question: "What should be noted during a seizure?",
            options: [
"Eye colour",
"Time started and duration",
"Favourite food",
"School year",
],
            correctAnswer: 1,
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
"Able to cough, cry/speak and breathe",
"Unable to breathe",
"Unconsciousness",
"Silent distress only",
],
            correctAnswer: 0,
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
"Visible distress and struggling to breathe",
"Talking clearly",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-4.1-4",
            question: "Which sign may occur in severe choking?",
            options: [
"Strong effective coughing",
"Normal breathing",
"Playing normally",
"Unconsciousness",
],
            correctAnswer: 3,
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
"Give water",
"Give abdominal thrusts immediately",
"Start CPR",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-4.2-2",
            question: "If severe choking is present, what should the first aider give first?",
            options: [
"A drink",
"Up to 5 back blows",
"5 rescue breaths",
"A cold compress",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-4.2-3",
            question: "If back blows do not clear the obstruction, what may be given next?",
            options: [
"Food to swallow",
"A nose clip",
"Up to 5 abdominal thrusts (or chest thrusts for infants)",
"Blind finger sweeps",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-4.2-4",
            question: "If the infant or child becomes unconscious during choking, the first aider should:",
            options: [
"Continue back blows only",
"Sit them upright",
"Wait for recovery",
"Call 999/112 when required and start CPR",
],
            correctAnswer: 3,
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
"Rapid blood loss can occur",
"It always stops quickly",
"It is always painful",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-5.1-3",
            question: "Which description best matches severe venous bleeding?",
            options: [
"Blood trickles from a graze",
"Blood dries instantly",
"Blood flows profusely from the wound",
"Blood spurts with the heartbeat only",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-5.1-4",
            question: "Which statement about capillary bleeding is correct?",
            options: [
"It always needs a tourniquet",
"It spurts under pressure",
"It is usually life-threatening",
"Blood trickles and is not normally life-threatening",
],
            correctAnswer: 3,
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
"Reusing dressings",
"Bare hands on the wound",
"Ignoring contamination",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-5.2-2",
            question: "Which action is appropriate when managing paediatric external bleeding?",
            options: [
"Give food first",
"Sit or lay the casualty and examine the wound",
"Delay treatment until records are completed",
"Make them stand and walk",
],
            correctAnswer: 1,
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
"Ice pack only",
"Elevation only",
"Plaster only",
"Wound packing or tourniquet application",
],
            correctAnswer: 3,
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
"Slow deep breathing",
"Reduced pulse rate",
"Warm flushed skin",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-6.1-2",
            question: "Which breathing pattern may suggest shock?",
            options: [
"Hiccups",
"Fast, shallow breathing",
"Slow breathing during sleep",
"Yawning",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-6.1-3",
            question: "Which pulse change may be seen in hypovolaemic shock?",
            options: [
"Pulse becomes normal immediately",
"Pulse always drops",
"Rise in pulse rate",
"No pulse change ever",
],
            correctAnswer: 2,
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
"Correct casualty positioning and keeping them warm",
"Sitting upright in all cases",
"Delaying help",
],
            correctAnswer: 1,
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
"Put tissue high into nose and tilt head back",
"Head back, lie flat, swallow blood",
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
            id: "pfa-a-extra-1",
            question: "For paediatric CPR, after the initial rescue breaths, the compression to ventilation ratio is:",
            options: [
"30:2",
"15:2",
"10:1",
"20:2",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-a-extra-2",
            question: "Which statement is correct for choking first aid in infants?",
            options: [
"Skip back blows",
"Use chest thrusts rather than abdominal thrusts",
"Use abdominal thrusts instead of chest thrusts",
"Give only rescue breaths",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-a-extra-3",
            question: "For a bump or bruise in a child, appropriate first aid may include:",
            options: [
"Tight bandaging for one hour",
"Cutting the skin to release pressure",
"A cold compress for 10 minutes",
"Applying heat immediately",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-a-extra-4",
            question: "For a small splinter in a child (visible and easy to remove), the correct sequence is:",
            options: [
"Cut skin with scissors, remove, bandage",
"Cover and ignore",
"Squeeze hard, leave open, monitor",
"Clean area, remove with tweezers, dress",
],
            correctAnswer: 3,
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
"Earache",
"Sneezing",
"Hiccups",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-1.1-2",
            question: "Which finding may suggest a sprain or strain?",
            options: [
"Slurred speech",
"Swelling or bruising",
"Rash",
"Wheezing",
],
            correctAnswer: 1,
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
"Itching, rash, sneezing",
"Pain, loss of power, unnatural movement",
],
            correctAnswer: 3,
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
"Immobilise the injury",
"Massage the area firmly",
"Encourage movement to test the joint",
"Apply heat immediately",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-1.2-2",
            question: "Which may be appropriate for a suspected fracture or dislocation?",
            options: [
"Ask the casualty to stretch it",
"Call 999/112 or arrange transport to hospital",
"Give food and monitor only",
"Ignore it if the child stops crying",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-1.2-3",
            question: "Which set of actions matches sprain/strain first aid in the indicative content?",
            options: [
"Cooling, Splinting, CPR, Elevation",
"Heat, Massage, Exercise, Elevation",
"Rest, Ice, Compression/comfortable support, Elevation",
"Rest, Aspirin, Heat, Stretching",
],
            correctAnswer: 2,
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
"Support sling",
"Head sling",
"Pelvic sling",
"Elevated sling",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-1.3-2",
            question: "Which sling is commonly used to raise and support an upper limb injury?",
            options: [
"Collar only",
"Elevated sling",
"Support sling",
"Compression wrap",
],
            correctAnswer: 1,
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
"The hand is hidden completely",
"The casualty cannot move fingers at all",
"Circulation to the fingers remains adequate",
],
            correctAnswer: 3,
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
"Handwriting",
"Favourite food",
],
            correctAnswer: 0,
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
"Stroke and seizure",
"Asthma and anaphylaxis",
"Concussion, compression and skull fracture",
],
            correctAnswer: 3,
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
"Encouraging running",
"Giving food and drink",
"Applying heat",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.2-2",
            question: "Which may be included in head injury first aid?",
            options: [
"Forcing the casualty to stand",
"Maintaining airway and breathing",
"Ignoring response levels if talking",
"Massaging the scalp",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-2.2-3",
            question: "Why should response levels be monitored in a head injury casualty?",
            options: [
"To avoid calling 999/112",
"To decide appetite",
"To identify deterioration",
"To test memory for schoolwork",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-2.2-4",
            question: "Head injury first aid may include dealing with:",
            options: [
"Tooth decay",
"Minor grazes only",
"Earwax",
"Fluid loss",
],
            correctAnswer: 3,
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
"Massage the neck",
"Twist the neck to check movement",
"Sit the casualty upright quickly",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-2.3-2",
            question: "Which emergency action may be required for a suspected spinal injury?",
            options: [
"Call 111 only in all cases",
"Call 999/112",
"Wait for parents only",
"Arrange a taxi before assessment",
],
            correctAnswer: 1,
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
"Washing it out with clean water",
"Covering both eyes immediately",
"Using tweezers on the eyeball",
"Rubbing the eye firmly",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-3.1-2",
            question: "When irrigating the eye, why should the water run away from the good eye?",
            options: [
"To improve vision quickly",
"To avoid contaminating the unaffected eye",
"To make the casualty blink less",
"To stop tears forming",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-3.1-3",
            question: "A foreign body in the ear or nose (for example a marble) should usually be managed by:",
            options: [
"Pushing it further in to grip it",
"Safe removal with a cotton bud",
"Transport to hospital for safe removal",
"Irrigating the ear/nose with force",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-3.1-4",
            question: "Which statement is correct about foreign bodies in the ear or nose?",
            options: [
"The child should blow hard repeatedly until it comes out",
"It is safe to probe with tweezers in all cases",
"They should always be removed by the first aider immediately",
"Hospital removal may be required for safe removal",
],
            correctAnswer: 3,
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
"Waiting for pain to settle",
"Irrigation with large volumes of clean water (unless contraindicated)",
"Covering the eye without irrigation",
],
            correctAnswer: 2,
          },
          {
            id: "pfa-b-3.2-4",
            question: "Which action may be required for serious eye injury (embedded object/chemical)?",
            options: [
"Give food and observe only",
"Ask the child to keep blinking",
"Use a dry tissue to clean the eye",
"Call 999/112 or arrange transport to hospital",
],
            correctAnswer: 3,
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
"Giving 10g of glucose",
"Forcing exercise",
"Giving insulin",
"Withholding all food and drink",
],
            correctAnswer: 0,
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
"Delay help until a rash appears",
"Cool aggressively with ice baths",
"Give food during a seizure",
"Call 999/112 when indicated and monitor airway/breathing",
],
            correctAnswer: 3,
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
"Wheezing only",
"Raised itchy rash",
"Hot dry flushed skin with no sweating",
],
            correctAnswer: 0,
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
"Giving alcohol",
"Cooling with cold water",
"Rubbing the skin vigorously",
"Replacing wet clothing with dry garments and wrapping in warm blankets",
],
            correctAnswer: 3,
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
"Pour water over the source",
"Start CPR immediately regardless of danger",
"Touch the casualty quickly to assess response",
"Prevent anyone from approaching the casualty",
],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-6.1-2",
            question: "What should be done before approaching a casualty involved in an electrical incident?",
            options: [
"Take safe steps to isolate the power",
"Move the casualty by hand",
"Ask the casualty to stand up",
"Apply a burn dressing first",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-6.1-3",
            question: "When is it safe to approach the casualty after an electrical incident?",
            options: [
"As soon as they stop moving",
"Only once the scene is safe",
"After calling 111 only",
"Immediately if a parent is present",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-6.1-4",
            question: "Which statement best matches safe electrical incident management?",
            options: [
"Casualty contact comes before scene safety",
"Metal objects are safest for moving cables",
"Scene safety and power isolation come before casualty contact",
"Water is always used to stop electrical danger",
],
            correctAnswer: 2,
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
"Toothache only",
"Burns and other injuries",
"Splinters only",
"Earwax only",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-6.2-4",
            question: "What emergency action may be needed for an electric shock casualty?",
            options: [
"Send them back to play",
"Call 111 in all cases instead",
"Call 999/112",
"Wait one hour to reassess",
],
            correctAnswer: 2,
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
"Favourite drink",
"Time of day",
"Burn/scald size",
],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-7.1-2",
            question: "Which combination is relevant when assessing burn severity?",
            options: [
"Cause, depth and location",
"Job title, postcode and height",
"Time since last meal only",
"Appetite, handwriting and shoe size",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-7.1-3",
            question: "Why is the casualty’s age relevant in burn/scald assessment?",
            options: [
"It only matters in adults",
"It can affect severity and risk assessment",
"It is unrelated to treatment decisions",
"It is only for paperwork",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-7.1-4",
            question: "Which list matches the indicative content for burn/scald severity recognition?",
            options: [
"Colour, mood, appetite, height, weight",
"Speech, pulse, blood group, diet, school year",
"Cause, age, size, depth, location",
"Time, day, weather, season, clothing",
],
            correctAnswer: 2,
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
"10 minutes",
"20 minutes",
],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-7.2-2",
            question: "During first aid for a burn/scald, what should be removed if possible?",
            options: [
"Jewellery and loose clothing",
"Stuck clothing only",
"Dressings already applied",
"Blisters",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-7.2-3",
            question: "First aid for a chemical burn may include:",
            options: [
"Applying ointment immediately",
"Brushing away dry/powder chemicals and irrigating with copious water (unless contraindicated)",
"Neutralising with another chemical",
"Covering tightly before irrigation",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-7.2-4",
            question: "For an electrical burn, first aid may include:",
            options: [
"Applying heat packs to burns",
"Touching the casualty before power is isolated",
"Ensuring safe approach, checking DRABC, and cooling burns",
"Ignoring airway and breathing",
],
            correctAnswer: 2,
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
"Inhalation",
"Injected",
"Absorbed",
"Ingested",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-8.1-3",
            question: "A poisonous substance entering through the skin is described as:",
            options: [
"Injected",
"Absorbed",
"Ingested",
"Inhaled",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-8.1-4",
            question: "Which route describes poison entering directly into tissue, muscle or blood vessels?",
            options: [
"Inhaled",
"Swallowed",
"Injected",
"Absorbed",
],
            correctAnswer: 2,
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
"Give food immediately",
"Ensure your own safety",
],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-8.2-2",
            question: "For corrosive poison on the skin, first aid may include:",
            options: [
"Diluting and washing away with water",
"Applying ointment first",
"Scrubbing the skin firmly",
"Covering with dry dressing only",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-8.2-3",
            question: "For swallowed corrosive poison, and if sufficiently responsive, first aid may include:",
            options: [
"Inducing vomiting",
"Rinsing the mouth and giving frequent sips of milk or water",
"Giving fizzy drinks",
"Lying flat with no monitoring",
],
            correctAnswer: 1,
          },
          {
            id: "pfa-b-8.2-4",
            question: "Which may be included in poisoning first aid?",
            options: [
"Give an unknown antidote",
"Delay help until the exact poison is confirmed",
"Call 999/112, protect airway/breathing, and resuscitate if necessary using PPE/barrier devices",
"Encourage exercise",
],
            correctAnswer: 2,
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
"Earache",
"Bruise on the shin",
"Swelling of the tongue, lips or throat",
],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-9.1-2",
            question: "Which breathing problem may suggest anaphylaxis?",
            options: [
"Difficult, wheezy breathing or tight chest",
"Quiet sleep breathing",
"Hiccups after food",
"Sneezing only",
],
            correctAnswer: 0,
          },
          {
            id: "pfa-b-9.1-3",
            question: "Which circulation signs may occur in anaphylaxis?",
            options: [
"Ear pain and dizziness only",
"Pale, cold clammy skin and fast pulse",
"Local swelling only",
"Warm dry skin and slow pulse",
],
            correctAnswer: 1,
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
"Giving aspirin",
"Applying a sling",
"Assisting the casualty to use their adrenaline auto-injector",
],
            correctAnswer: 3,
          },
          {
            id: "pfa-b-9.2-3",
            question: "Which is included in first aid for anaphylaxis?",
            options: [
"Correct casualty positioning",
"Delaying emergency help",
"Tight bandaging of both legs",
"Cooling the casualty with ice only",
],
            correctAnswer: 0,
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
"Training devices are stronger",
"Live devices do not contain adrenaline",
"The assessment requires a training device only",
],
            correctAnswer: 3,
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
"Only report it if someone was hurt",
"Report it through the site\'s near miss reporting system",
"Ignore it as no one was injured",
],
              correctAnswer: 2,
            },
            {
              id: "ops-151",
              question: "What is the primary purpose of safety netting below work at height?",
              options: [
"To catch tools",
"To prevent dust spreading",
"To provide shade",
"To arrest a fall and reduce injury",
],
              correctAnswer: 3,
            },
            {
              id: "ops-201",
              question: "Who is responsible for looking after your own health and safety on site?",
              options: [
"You and your employer",
"Only the principal contractor",
"Only the site manager",
"Only the health and safety adviser",
],
              correctAnswer: 0,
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
"Gold",
"Blue",
"Green",
],
              correctAnswer: 2,
            },
            {
              id: "ops-52",
              question: "What is the purpose of a safety data sheet (SDS)?",
              options: [
"To advertise products",
"To record training",
"To list the price of chemicals",
"To provide information on the hazards and safe handling of a substance",
],
              correctAnswer: 3,
            },
            {
              id: "ops-102",
              question: "What action should be taken if you see a gas leak on site?",
              options: [
"Do not create sparks, evacuate the area and report it immediately",
"Light a match to check",
"Block the pipe with a rag",
"Continue working upwind",
],
              correctAnswer: 0,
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
"Watch someone else once and begin",
"Ask for instruction, training or supervision",
"Refuse and leave site immediately",
],
              correctAnswer: 2,
            },
            {
              id: "ops-252",
              question: "Why are health surveillance programmes used?",
              options: [
"To check attendance",
"To monitor wages",
"To replace training",
"To detect early signs of work-related ill health",
],
              correctAnswer: 3,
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
"That you have received a site-specific induction",
"That you have your own tools",
"That you have a mobile phone",
"That you know the nearest shop",
],
              correctAnswer: 0,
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
"To hold meetings",
"To provide toilets, washing, eating and rest areas for workers",
"To display safety notices",
],
              correctAnswer: 2,
            },
            {
              id: "ops-153",
              question: "What is the purpose of a mobile tower scaffold?",
              options: [
"To store materials at height",
"To act as a permanent structure",
"To support formwork",
"To provide a safe platform for working at height that can be repositioned",
],
              correctAnswer: 3,
            },
            {
              id: "ops-203",
              question: "Why are site induction briefings important?",
              options: [
"They explain site rules, risks and emergency arrangements",
"They replace all future training",
"They are only for visitors",
"They are mainly to issue PPE",
],
              correctAnswer: 0,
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
"To increase the workload on supervisors",
"To find someone to blame if things go wrong",
"To identify hazards and evaluate the risks",
"To comply with insurance requirements only",
],
              correctAnswer: 2,
            },
            {
              id: "ops-54",
              question: "What is the purpose of guardrails on scaffolding?",
              options: [
"To hang tools from",
"To provide shade",
"To support the scaffold boards",
"To prevent falls from the working platform",
],
              correctAnswer: 3,
            },
            {
              id: "ops-104",
              question: "What does a red circle with a diagonal line through it mean on a safety sign?",
              options: [
"Something is prohibited",
"Mandatory",
"Warning",
"Safe condition",
],
              correctAnswer: 0,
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
"To list holidays",
"To explain how work will be carried out safely",
"To replace accident reporting",
],
              correctAnswer: 2,
            },
            {
              id: "ops-254",
              question: "Which item helps reduce skin exposure to wet cement?",
              options: [
"Sunglasses",
"A hi-vis vest",
"Ear defenders",
"Suitable gloves and good washing facilities",
],
              correctAnswer: 3,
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
"Dust from cutting materials",
"Loud music",
"Bright sunlight",
"Cold weather",
],
              correctAnswer: 0,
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
"To keep warm",
"To make you easily seen by drivers and plant operators",
"To identify your company",
],
              correctAnswer: 2,
            },
            {
              id: "ops-155",
              question: "What is the purpose of a site waste management plan?",
              options: [
"To increase waste",
"To burn waste on site",
"To hire a skip",
"To plan how waste will be reduced, reused, recycled and disposed of",
],
              correctAnswer: 3,
            },
            {
              id: "ops-205",
              question: "What does a risk assessment identify?",
              options: [
"Hazards, who may be harmed, and controls",
"Only who is in charge",
"The site opening times",
"Only damaged tools",
],
              correctAnswer: 0,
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
"Wait until the end of your shift to report it",
"Report it to your supervisor immediately",
"Fix it yourself without telling anyone",
],
              correctAnswer: 2,
            },
            {
              id: "ops-56",
              question: "Who should carry out a risk assessment?",
              options: [
"Only the health and safety officer",
"The client",
"The newest worker on site",
"A competent person",
],
              correctAnswer: 3,
            },
            {
              id: "ops-106",
              question: "What should you do if you find a needle or syringe on site?",
              options: [
"Do not touch it and report it to your supervisor for safe removal",
"Pick it up with gloves",
"Put it in the general waste bin",
"Kick it out of the way",
],
              correctAnswer: 0,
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
"Wait until the end of the shift",
"Report it immediately to a supervisor",
"Post about it in the group chat",
],
              correctAnswer: 2,
            },
            {
              id: "ops-256",
              question: "Why should containers be labelled correctly?",
              options: [
"To look professional",
"To reduce storage costs",
"To make them heavier",
"So people know the hazards and safe handling requirements",
],
              correctAnswer: 3,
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
"To check air quality",
"To monitor wind speed and determine if it is safe to continue lifting",
"To predict rain",
],
              correctAnswer: 2,
            },
            {
              id: "ops-157",
              question: "What RPM should a grinding disc be rated for compared to the grinder?",
              options: [
"Lower than the grinder",
"Exactly double",
"It does not matter",
"Equal to or higher than the grinder\'s maximum speed",
],
              correctAnswer: 3,
            },
            {
              id: "ops-207",
              question: "Why must walkways be kept clear?",
              options: [
"To reduce slips, trips and blocked escape routes",
"To make the site look tidy only",
"To save space for materials",
"To avoid repainting lines",
],
              correctAnswer: 0,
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
"Only on Mondays",
"As a last resort after other controls have been considered",
"Only when the client is visiting",
],
              correctAnswer: 2,
            },
            {
              id: "ops-58",
              question: "What does the blue and white mandatory sign with an ear symbol mean?",
              options: [
"No loud music",
"Sound recording in progress",
"Ear plugs are available",
"Hearing protection must be worn",
],
              correctAnswer: 3,
            },
            {
              id: "ops-108",
              question: "When working near a road, what additional precaution should be taken?",
              options: [
"Use barriers, signs and high-visibility clothing to warn traffic",
"Wear dark clothing",
"Work only at night",
"Park vehicles on the road",
],
              correctAnswer: 0,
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
"Cover it with sawdust",
"Take a sample home",
"Stop work and report it immediately",
],
              correctAnswer: 3,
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
"18",
"17",
"16",
"21",
],
              correctAnswer: 0,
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
"How long the cable is",
"That it is safe, rated correctly and protected by an RCD",
"Who installed it",
],
              correctAnswer: 2,
            },
            {
              id: "ops-159",
              question: "What should you never do near LPG cylinders?",
              options: [
"Store them upright",
"Store them outside",
"Chain them securely",
"Use a naked flame or smoke near them",
],
              correctAnswer: 3,
            },
            {
              id: "ops-209",
              question: "What is the safest action if a fire alarm sounds?",
              options: [
"Leave by the nearest safe route to the assembly point",
"Finish the task first",
"Look for the fire",
"Wait for a text message",
],
              correctAnswer: 0,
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
"Square",
"Circle with a blue background",
"Diamond",
],
              correctAnswer: 2,
            },
            {
              id: "ops-60",
              question: "When must a scaffold be inspected?",
              options: [
"Only when it is first erected",
"Only after an accident",
"Once a month",
"Before first use, after alteration, after bad weather, and at least every 7 days",
],
              correctAnswer: 3,
            },
            {
              id: "ops-110",
              question: "What is the main risk of working in wet conditions on site?",
              options: [
"Increased risk of slips, electrical faults and unstable ground",
"Getting cold",
"Tools getting dirty",
"Poor visibility only",
],
              correctAnswer: 0,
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
"Yellow",
"Blue",
"Green",
],
              correctAnswer: 2,
            },
            {
              id: "ops-260",
              question: "Why is good ventilation important when using products that give off fumes?",
              options: [
"It dries concrete faster",
"It replaces eye protection",
"It keeps radios working",
"It helps remove harmful airborne contaminants",
],
              correctAnswer: 3,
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
"Red",
"Green",
"Blue",
"Yellow",
],
              correctAnswer: 0,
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
"Remove the tag",
"Do not use it and report it to the scaffold supervisor",
"Add extra boards yourself",
],
              correctAnswer: 2,
            },
            {
              id: "ops-161",
              question: "When must a forklift truck be inspected?",
              options: [
"Once a year",
"Monthly",
"Only when it breaks down",
"Daily before use and periodically by a competent person",
],
              correctAnswer: 3,
            },
            {
              id: "ops-211",
              question: "A yellow triangular sign normally warns of what?",
              options: [
"A hazard",
"A prohibition",
"A safe condition",
"Fire equipment",
],
              correctAnswer: 0,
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
"Read the manual quickly",
"Watch someone else use it first",
"Do not use it and inform your supervisor",
],
              correctAnswer: 3,
            },
            {
              id: "ops-112",
              question: "What must be considered when storing flammable liquids on site?",
              options: [
"Store in a ventilated, fire-resistant area away from ignition sources",
"Keep them in a warm place",
"Store next to the generator",
"Keep them in direct sunlight",
],
              correctAnswer: 0,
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
"To book annual leave",
"To control high-risk work",
"To order materials",
],
              correctAnswer: 2,
            },
            {
              id: "ops-262",
              question: "What should you use first to clean skin contaminated with chemicals?",
              options: [
"A harsh solvent",
"Dry cement",
"Thinners",
"The recommended cleaning method and plenty of water if appropriate",
],
              correctAnswer: 3,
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
"Leave by the nearest safe exit and go to the assembly point",
"Continue working until told to stop",
"Call the fire brigade yourself",
"Hide under your workbench",
],
              correctAnswer: 0,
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
"A breathing problem",
"Inflammation of the skin often caused by contact with irritants",
"A type of infection",
],
              correctAnswer: 2,
            },
            {
              id: "ops-163",
              question: "What does the acronym HAVS stand for?",
              options: [
"Hazardous Area Ventilation System",
"High Altitude Vertical Safety",
"Health And Vibration Survey",
"Hand-Arm Vibration Syndrome",
],
              correctAnswer: 3,
            },
            {
              id: "ops-213",
              question: "Who should be told about a near miss?",
              options: [
"Your supervisor or the person in charge",
"Nobody, because no one was hurt",
"Only the injured person",
"Only the client",
],
              correctAnswer: 0,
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
"Skin cancer",
"Hearing loss",
"White finger (HAVS)",
],
              correctAnswer: 3,
            },
            {
              id: "ops-114",
              question: "How can occupational dermatitis be prevented?",
              options: [
"By using barrier cream, wearing appropriate gloves and good hygiene",
"By wearing a hard hat",
"By working shorter hours",
"By avoiding sunlight",
],
              correctAnswer: 0,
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
"Step over them carefully",
"Route them safely or use cable covers",
"Cover them with rubbish",
],
              correctAnswer: 2,
            },
            {
              id: "ops-264",
              question: "What is the purpose of COSHH information?",
              options: [
"To record vehicle mileage",
"To mark attendance",
"To book training",
"To explain hazards from substances and how to control them",
],
              correctAnswer: 3,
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
"The maximum load it can safely handle",
"The heaviest weight it has ever lifted",
"The weight of the equipment itself",
"The average load it handles daily",
],
              correctAnswer: 0,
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
"10 metres",
"A short duration task at a height where you can maintain three points of contact",
"5 metres",
],
              correctAnswer: 2,
            },
            {
              id: "ops-165",
              question: "What type of health surveillance might be needed for workers exposed to noise?",
              options: [
"Eye tests",
"Fitness tests",
"Blood tests",
"Audiometric testing (hearing tests)",
],
              correctAnswer: 3,
            },
            {
              id: "ops-215",
              question: "Why should materials be stored securely?",
              options: [
"To prevent collapse, trips and falling objects",
"To protect them from rain only",
"To make stock checks harder",
"To avoid signing delivery notes",
],
              correctAnswer: 0,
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
"That no one else wants to use it",
"That it is in good condition and at the correct angle",
"That it belongs to you",
],
              correctAnswer: 2,
            },
            {
              id: "ops-66",
              question: "What is the minimum number of fire exits required on a construction site?",
              options: [
"One",
"None if the site is small",
"Three",
"At least two escape routes where possible",
],
              correctAnswer: 3,
            },
            {
              id: "ops-116",
              question: "What is the purpose of a cherry picker?",
              options: [
"To provide a safe working platform for accessing work at height",
"To pick fruit",
"To lift heavy materials",
"To demolish buildings",
],
              correctAnswer: 0,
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
"Ask a mate to test it",
"Clean up and follow site hygiene controls",
"Lock the door",
],
              correctAnswer: 2,
            },
            {
              id: "ops-266",
              question: "What should you do if your hearing protection does not fit properly?",
              options: [
"Carry on for one shift",
"Use tissue instead",
"Wear it around your neck",
"Get suitable replacement before continuing in the noisy area",
],
              correctAnswer: 3,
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
"75 degrees",
"90 degrees",
"45 degrees",
"60 degrees",
],
              correctAnswer: 0,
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
"Everything needed to treat any injury",
"Dressings, bandages, eye pads and guidance leaflet — no medication",
"Only plasters",
],
              correctAnswer: 2,
            },
            {
              id: "ops-167",
              question: "What should you do if you develop skin irritation from a substance at work?",
              options: [
"Ignore it",
"Wash with hot water",
"Apply more barrier cream",
"Report it to your supervisor and seek medical advice",
],
              correctAnswer: 3,
            },
            {
              id: "ops-217",
              question: "What is the main purpose of site rules?",
              options: [
"To set consistent standards for safe behaviour",
"To make work slower",
"To reduce wages",
"To replace supervision",
],
              correctAnswer: 0,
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
"To store materials",
"To prevent unauthorised persons from falling in",
"To park vehicles",
],
              correctAnswer: 2,
            },
            {
              id: "ops-68",
              question: "What action should you take if you see someone being electrocuted?",
              options: [
"Pull them away immediately",
"Shout for help and do nothing",
"Pour water on them",
"Switch off the power supply before approaching",
],
              correctAnswer: 3,
            },
            {
              id: "ops-118",
              question: "Who should administer first aid on site?",
              options: [
"A trained and appointed first aider",
"Anyone who volunteers",
"The site manager only",
"The most experienced worker",
],
              correctAnswer: 0,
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
"Repair it with tape and continue",
"Stop and get it replaced",
"Only replace it if an inspector sees it",
],
              correctAnswer: 2,
            },
            {
              id: "ops-268",
              question: "How can job rotation sometimes help health?",
              options: [
"By increasing dust",
"By reducing lighting",
"By removing the need for training",
"By reducing prolonged exposure to one hazard",
],
              correctAnswer: 3,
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
"Check for underground services",
"Start digging immediately",
"Ask a colleague to help",
"Put on extra PPE",
],
              correctAnswer: 0,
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
"Try to repair it yourself",
"Stop work, evacuate the area and report it immediately",
"Take a photo for social media",
],
              correctAnswer: 2,
            },
            {
              id: "ops-169",
              question: "What does the \'keep out of reach of children\' warning on a substance indicate?",
              options: [
"It is a toy",
"It is safe for adults",
"It is a food item",
"The substance is toxic or harmful",
],
              correctAnswer: 3,
            },
            {
              id: "ops-219",
              question: "What should happen to waste materials on site?",
              options: [
"Be removed or stored in the correct designated place",
"Be left until the weekend",
"Be pushed into corners",
"Be mixed together to save bins",
],
              correctAnswer: 0,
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
"A driving licence",
"A formal document authorising specific high-risk work",
"A certificate of competence",
],
              correctAnswer: 2,
            },
            {
              id: "ops-70",
              question: "What should you do before entering a confined space?",
              options: [
"Take a deep breath",
"Tell a colleague where you are going",
"Put on a dust mask",
"Ensure a permit to work is in place and the atmosphere has been tested",
],
              correctAnswer: 3,
            },
            {
              id: "ops-120",
              question: "What is the danger of overloading a wheelbarrow?",
              options: [
"It can cause back injury and loss of control",
"It might break the wheelbarrow",
"It is not a danger",
"It slows you down",
],
              correctAnswer: 0,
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
"To avoid calling an ambulance",
"So help can be obtained quickly if someone is injured",
"So you can treat everyone yourself",
],
              correctAnswer: 2,
            },
            {
              id: "ops-270",
              question: "Which condition is most strongly linked with respirable silica dust exposure?",
              options: [
"Tooth decay",
"Ankle sprain",
"Hearing loss",
"Serious lung disease such as silicosis",
],
              correctAnswer: 3,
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
"To allow deliveries",
"To ensure safe escape routes and prevent trips and falls",
"To make the site look organised",
],
              correctAnswer: 2,
            },
            {
              id: "ops-171",
              question: "What must be done before carrying out hot work on site?",
              options: [
"Open all windows",
"Turn off the lights",
"Wet the floor",
"Clear combustible materials, have a fire extinguisher ready and obtain a hot work permit",
],
              correctAnswer: 3,
            },
            {
              id: "ops-221",
              question: "What does a red circular sign with a diagonal bar mean?",
              options: [
"Prohibition",
"Mandatory action",
"Safe condition",
"Fire point",
],
              correctAnswer: 0,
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
"Back pain",
"Tingling and numbness in fingers",
"Hearing loss",
],
              correctAnswer: 2,
            },
            {
              id: "ops-72",
              question: "What does RPE stand for?",
              options: [
"Registered Protection Element",
"Risk Prevention Equipment",
"Routine Protective Exercise",
"Respiratory Protective Equipment",
],
              correctAnswer: 3,
            },
            {
              id: "ops-122",
              question: "What is the purpose of hearing protection zones?",
              options: [
"To identify areas where hearing protection must be worn due to high noise levels",
"To stop people talking",
"To provide quiet areas for phone calls",
"To test hearing aids",
],
              correctAnswer: 0,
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
"Only visitors",
"Only trained and authorised people",
"Only the youngest worker",
],
              correctAnswer: 2,
            },
            {
              id: "ops-272",
              question: "Why should health warning symptoms be reported early?",
              options: [
"To increase paperwork",
"To avoid inductions",
"To impress supervisors",
"Early action can prevent permanent harm",
],
              correctAnswer: 3,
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
"It can cause burns and dermatitis",
"It is too heavy to carry",
"It smells unpleasant",
"It is too expensive",
],
              correctAnswer: 0,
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
"85 dB(A)",
"80 dB(A)",
"90 dB(A)",
],
              correctAnswer: 2,
            },
            {
              id: "ops-173",
              question: "How long should a fire watch continue after hot work has finished?",
              options: [
"5 minutes",
"Until the next shift",
"No time at all",
"At least 60 minutes or as specified in the hot work permit",
],
              correctAnswer: 3,
            },
            {
              id: "ops-223",
              question: "What should you check before starting work in an unfamiliar area?",
              options: [
"The local hazards, controls and access arrangements",
"Only where the canteen is",
"Only mobile signal",
"Whether paint is dry",
],
              correctAnswer: 0,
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
"Skin rashes only",
"Mesothelioma and lung disease",
"Eye infections",
],
              correctAnswer: 2,
            },
            {
              id: "ops-74",
              question: "What is the legal blood alcohol limit for working on a construction site?",
              options: [
"The same as driving",
"There is no limit",
"One pint of beer",
"Zero — alcohol and drugs should not be consumed before or during work",
],
              correctAnswer: 3,
            },
            {
              id: "ops-124",
              question: "What should be done with waste plasterboard?",
              options: [
"Separate it and dispose of it in a dedicated plasterboard skip",
"Mix it with general waste",
"Burn it on site",
"Bury it in the ground",
],
              correctAnswer: 0,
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
"It makes the site warmer",
"It helps people spot hazards and work safely",
"It is only needed for inspectors",
],
              correctAnswer: 2,
            },
            {
              id: "ops-274",
              question: "What is the purpose of welfare facilities in relation to health?",
              options: [
"Storage only",
"To hold deliveries",
"To park small tools",
"To support hygiene, rest and wellbeing",
],
              correctAnswer: 3,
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
"Stop work immediately and report it",
"Remove it yourself carefully",
"Cover it with paint",
"Ignore it if it looks undamaged",
],
              correctAnswer: 0,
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
"It takes up space",
"Improper disposal can contaminate land and water",
"It costs money to remove",
],
              correctAnswer: 2,
            },
            {
              id: "ops-175",
              question: "What colour cylinder contains acetylene gas?",
              options: [
"Blue",
"Black",
"Grey",
"Maroon",
],
              correctAnswer: 3,
            },
            {
              id: "ops-225",
              question: "If a load is blocking an emergency exit, what should be done?",
              options: [
"Move it immediately or report it so the exit is cleared",
"Leave it until delivery is signed off",
"Use another exit only",
"Put a cone beside it",
],
              correctAnswer: 0,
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
"To provide windbreak for workers",
"To keep the rain out",
"To secure the site and protect the public",
],
              correctAnswer: 3,
            },
            {
              id: "ops-126",
              question: "What is a dust suppression system?",
              options: [
"A system that uses water or extraction to reduce airborne dust",
"A vacuum cleaner",
"A face mask",
"An air conditioning unit",
],
              correctAnswer: 0,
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
"Film it",
"Tell those involved to stop and report it if needed",
"Ignore it",
],
              correctAnswer: 2,
            },
            {
              id: "ops-276",
              question: "What is the main reason to read the safety data or product information for a chemical?",
              options: [
"To check the brand colour",
"To see the expiry font",
"To find the price",
"To understand the hazards, first aid and control measures",
],
              correctAnswer: 3,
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
"Plan the lift and assess the load",
"Lift it as quickly as possible",
"Ask someone else to do it",
"Drag it along the floor",
],
              correctAnswer: 0,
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
"It is too noisy",
"It can force particles into skin and eyes causing injury",
"It damages clothing",
],
              correctAnswer: 2,
            },
            {
              id: "ops-177",
              question: "What must all electrical installations on a construction site comply with?",
              options: [
"Company rules only",
"No specific standards",
"The building owner\'s preferences",
"BS 7671 (IET Wiring Regulations) and site-specific requirements",
],
              correctAnswer: 3,
            },
            {
              id: "ops-227",
              question: "Why are toolbox talks used?",
              options: [
"To remind workers about specific risks and controls",
"To replace all training records",
"To announce wages",
"To check attendance only",
],
              correctAnswer: 0,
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
"To provide shade from the sun",
"To prevent people and materials falling from height",
"To hang tools from",
],
              correctAnswer: 2,
            },
            {
              id: "ops-78",
              question: "What is the correct action if a fire extinguisher has been used?",
              options: [
"Put it back on the wall",
"Leave it where it was used",
"Throw it away",
"Report it so it can be replaced or recharged",
],
              correctAnswer: 3,
            },
            {
              id: "ops-128",
              question: "What is the main risk from bird droppings in construction?",
              options: [
"They can carry diseases and are slippery when wet",
"They smell bad",
"They damage paint",
"They attract insects",
],
              correctAnswer: 0,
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
"When you are nearly finished",
"Never while the machine is in use or available for use",
"Only on Fridays",
],
              correctAnswer: 2,
            },
            {
              id: "ops-278",
              question: "Which is a sensible way to reduce musculoskeletal strain?",
              options: [
"Twist while lifting",
"Reach as far as possible",
"Carry more than you can manage",
"Plan the lift and use mechanical aids where possible",
],
              correctAnswer: 3,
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
"Everyone on site",
"Only the health and safety officer",
"Only the site manager",
"Only the client",
],
              correctAnswer: 0,
            },
            {
              id: "ops-79",
              question: "What class of fire involves flammable metals?",
              options: [
"Class A",
"Class D",
"Class C",
"Class B",
],
              correctAnswer: 1,
            },
            {
              id: "ops-129",
              question: "What should be done before working on or near fragile roofing materials?",
              options: [
"Walk carefully",
"Test the surface with your foot",
"Use crawling boards or staging and install safety nets below",
"Only work in dry weather",
],
              correctAnswer: 2,
            },
            {
              id: "ops-179",
              question: "What should you do if you notice water near electrical equipment?",
              options: [
"Mop it up yourself",
"Ignore it if equipment is still working",
"Step over it",
"Do not approach, isolate the supply if safe to do so and report it",
],
              correctAnswer: 3,
            },
            {
              id: "ops-229",
              question: "What should you do if site traffic routes are not clear to you?",
              options: [
"Ask for guidance before entering the area",
"Guess and keep moving",
"Follow the nearest vehicle",
"Walk through the middle",
],
              correctAnswer: 0,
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
"Equipment overheating",
"Melting materials",
"Heat exhaustion and heat stroke",
],
              correctAnswer: 3,
            },
            {
              id: "ops-130",
              question: "What is the danger of improperly stacked materials?",
              options: [
"They can collapse and cause serious injury",
"They look messy",
"They take up too much space",
"They get damaged",
],
              correctAnswer: 0,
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
"Because they are mainly for visitors",
"Because they are optional",
"Because experience does not remove hazards",
"Because they help with payroll",
],
              correctAnswer: 2,
            },
            {
              id: "ops-280",
              question: "Which of the following is an example of a biological hazard?",
              options: [
"Wet concrete",
"A broken brick",
"A steel beam",
"Bird droppings or contaminated water carrying harmful organisms",
],
              correctAnswer: 3,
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
"Twist your body as you lift",
"Bend your knees, keep your back straight, and lift with your legs",
"Lift with straight legs",
],
              correctAnswer: 2,
            },
            {
              id: "ops-181",
              question: "What type of injury can result from contact with overhead power lines?",
              options: [
"Minor burns only",
"No injury if wearing rubber boots",
"Tingling sensation only",
"Fatal electrocution or severe burns",
],
              correctAnswer: 3,
            },
            {
              id: "ops-231",
              question: "What is the purpose of barriers around an excavation?",
              options: [
"To prevent falls and unauthorised access",
"Decoration",
"To hold back water only",
"To mark parking spaces",
],
              correctAnswer: 0,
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
"Just a hard hat",
"Eye protection, ear protection, and gloves",
"Normal clothes",
],
              correctAnswer: 2,
            },
            {
              id: "ops-82",
              question: "Why is it important to report all accidents, no matter how minor?",
              options: [
"To get time off work",
"It is not important for minor accidents",
"To blame someone",
"To help identify patterns and prevent future incidents",
],
              correctAnswer: 3,
            },
            {
              id: "ops-132",
              question: "Why should cuts and grazes be covered with a waterproof plaster?",
              options: [
"To prevent infection, especially from substances like cement or soil",
"To keep them dry for comfort",
"To hide them from the supervisor",
"To prevent blood on clothing",
],
              correctAnswer: 0,
            },
            {
              id: "ops-182",
              question: "What is the safe distance to maintain from 33kV overhead power lines?",
              options: [
"1 metre",
"6 metres",
"3 metres",
"15 metres",
],
              correctAnswer: 1,
            },
            {
              id: "ops-232",
              question: "If you spill a substance on a walkway, what should you do?",
              options: [
"Leave it for the cleaner",
"Kick dust over it",
"Make the area safe and report it so it can be cleaned properly",
"Walk around it",
],
              correctAnswer: 2,
            },
            {
              id: "ops-282",
              question: "When should a damaged electrical tool be used?",
              options: [
"Only for a short job",
"Only by experienced workers",
"Only outdoors",
"Never until it has been taken out of service and checked",
],
              correctAnswer: 3,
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
"A short safety briefing on a specific topic",
"A talk about new tools for sale",
"A meeting to discuss wages",
"A training session for apprentices only",
],
              correctAnswer: 0,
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
"To save electricity",
"To reduce the risk of fatal electric shock by cutting the supply if a fault is detected",
"To prevent equipment damage",
],
              correctAnswer: 2,
            },
            {
              id: "ops-183",
              question: "What is the purpose of using a non-conductive ladder near electrical sources?",
              options: [
"It is lighter",
"It is cheaper",
"It lasts longer",
"To prevent electric shock being conducted through the ladder",
],
              correctAnswer: 3,
            },
            {
              id: "ops-233",
              question: "Why should access ladders be secured or otherwise stabilised?",
              options: [
"To prevent movement while being used",
"To make them easier to paint",
"To keep them shiny",
"To reduce storage space",
],
              correctAnswer: 0,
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
"Tell only your friends",
"Report it and record it in the accident book",
"Wait until the next day to report it",
],
              correctAnswer: 2,
            },
            {
              id: "ops-84",
              question: "What type of gloves should be worn when handling cement?",
              options: [
"Cotton gloves",
"No gloves are needed",
"Rubber washing-up gloves",
"Waterproof alkali-resistant gloves",
],
              correctAnswer: 3,
            },
            {
              id: "ops-134",
              question: "What colour is a Class 1 asbestos warning label?",
              options: [
"White with a black \'a\' on it",
"Red",
"Blue",
"Yellow",
],
              correctAnswer: 0,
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
"Turn it around",
"Report it and replace it as soon as possible",
"Write over it with marker",
],
              correctAnswer: 2,
            },
            {
              id: "ops-284",
              question: "What is the safest way to lift a load manually?",
              options: [
"Twist quickly from the waist",
"Jerk it upwards",
"Lift with one hand",
"Keep the load close, avoid twisting and lift smoothly",
],
              correctAnswer: 3,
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
"A death or major injury at work",
"A paper cut",
"A minor headache",
"A verbal disagreement",
],
              correctAnswer: 0,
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
"Anyone with a face mask",
"Only a licensed asbestos removal contractor",
"The building owner",
],
              correctAnswer: 2,
            },
            {
              id: "ops-185",
              question: "What is the purpose of residual risk in a risk assessment?",
              options: [
"Risk that has been completely removed",
"Risk from previous projects",
"Risk that does not exist",
"The level of risk remaining after controls have been applied",
],
              correctAnswer: 3,
            },
            {
              id: "ops-235",
              question: "If you do not understand a safety instruction given in English, what should you do?",
              options: [
"Ask for it to be explained clearly before starting",
"Guess from what others do",
"Nod and begin anyway",
"Wait until break",
],
              correctAnswer: 0,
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
"Provide free meals",
"Ensure the health, safety and welfare of employees",
"Allow unlimited breaks",
],
              correctAnswer: 2,
            },
            {
              id: "ops-86",
              question: "What is a designated smoking area for?",
              options: [
"To sell cigarettes",
"To hold meetings",
"To store flammable materials",
"To provide a safe place to smoke away from fire risks and others",
],
              correctAnswer: 3,
            },
            {
              id: "ops-136",
              question: "What should you do if you accidentally disturb material you suspect is asbestos?",
              options: [
"Stop work, warn others, leave the area and report it",
"Clean it up with a brush",
"Cover it with water",
"Put it in a plastic bag",
],
              correctAnswer: 0,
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
"To save paint",
"To reduce conflicts with vehicles and people",
"To increase walking distance",
],
              correctAnswer: 2,
            },
            {
              id: "ops-286",
              question: "What should you do before cleaning or adjusting powered equipment?",
              options: [
"Increase speed",
"Ask someone to watch",
"Remove gloves only",
"Isolate the power supply and follow the safe procedure",
],
              correctAnswer: 3,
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
"A portable appliance test for electrical equipment",
"A physical fitness test",
"A psychological aptitude test",
"A paint application test",
],
              correctAnswer: 0,
            },
            {
              id: "ops-87",
              question: "What does RAMS stand for?",
              options: [
"Reactive Accident Management System",
"Risk Assessment and Method Statement",
"Registered Approval for Major Sites",
"Required Actions and Mandatory Steps",
],
              correctAnswer: 1,
            },
            {
              id: "ops-137",
              question: "What is a temporary works coordinator?",
              options: [
"Someone who coordinates temp staff",
"A weekend supervisor",
"A person responsible for ensuring temporary structures are designed and installed safely",
"A scaffolder",
],
              correctAnswer: 2,
            },
            {
              id: "ops-187",
              question: "What is the purpose of outriggers on a crane?",
              options: [
"To make it look bigger",
"To level the ground",
"To protect the tyres",
"To increase stability by spreading the load over a wider area",
],
              correctAnswer: 3,
            },
            {
              id: "ops-237",
              question: "What is the best reason to separate incompatible wastes?",
              options: [
"To reduce environmental harm and disposal risks",
"To confuse collections",
"To create more bins",
"To slow the job down",
],
              correctAnswer: 0,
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
"Try to repair it yourself",
"Take it out of service and report it",
"Ignore it",
],
              correctAnswer: 2,
            },
            {
              id: "ops-88",
              question: "What is the primary purpose of a hard hat on site?",
              options: [
"To keep your head warm",
"To hold a torch",
"To identify your trade",
"To protect against falling objects and head impacts",
],
              correctAnswer: 3,
            },
            {
              id: "ops-138",
              question: "What is the main purpose of a construction phase plan?",
              options: [
"To set out how health and safety will be managed during the construction phase",
"To show the finished building design",
"To list all workers on site",
"To calculate the project budget",
],
              correctAnswer: 0,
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
"Wait until nobody is looking",
"Stop and report the issue so controls can be reviewed",
"Remove your PPE",
],
              correctAnswer: 2,
            },
            {
              id: "ops-288",
              question: "If you smell gas on site, what should you do?",
              options: [
"Use your phone torch nearby",
"Turn on more heaters",
"Finish the task",
"Stop work, keep ignition sources away and report it immediately",
],
              correctAnswer: 3,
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
"To prevent or arrest a fall from height",
"To carry tools",
"To keep your clothes clean",
"To make climbing easier",
],
              correctAnswer: 0,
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
"Certified Design Manual",
"Construction Demolition and Maintenance",
"Construction Design and Management",
"Central Data Management",
],
              correctAnswer: 2,
            },
            {
              id: "ops-189",
              question: "What is the danger of mixing different chemicals on site?",
              options: [
"They change colour",
"They become more expensive",
"They become less effective",
"They can react and produce toxic gases, fire or explosion",
],
              correctAnswer: 3,
            },
            {
              id: "ops-239",
              question: "Why should delivery areas be controlled?",
              options: [
"To prevent collisions, crush injuries and confusion",
"To improve parking convenience",
"To keep the gate busy",
"To shorten inductions",
],
              correctAnswer: 0,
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
"Only on the first day",
"Whenever there is a risk of head injury",
"Only when the manager is watching",
],
              correctAnswer: 2,
            },
            {
              id: "ops-90",
              question: "What type of boots should be worn on a construction site?",
              options: [
"Trainers",
"Sandals",
"Wellington boots",
"Safety boots with steel toe caps and mid-sole protection",
],
              correctAnswer: 3,
            },
            {
              id: "ops-140",
              question: "What is the purpose of barrier cream?",
              options: [
"To provide a protective layer on the skin before handling irritant substances",
"To treat sunburn",
"To remove paint from hands",
"To moisturise dry skin",
],
              correctAnswer: 0,
            },
            {
              id: "ops-190",
              question: "What type of sign has a green background with a white symbol?",
              options: [
"Warning",
"Safe condition or emergency escape",
"Prohibition",
"Mandatory",
],
              correctAnswer: 1,
            },
            {
              id: "ops-240",
              question: "If you are unsure who the fire marshal is, what should you do?",
              options: [
"Assume it is the oldest worker",
"Wait for an alarm",
"Find out during induction or ask your supervisor",
"Ask a visitor",
],
              correctAnswer: 2,
            },
            {
              id: "ops-290",
              question: "Why should defective ladders be taken out of use?",
              options: [
"To save space",
"Because paint will chip",
"Because they are untidy",
"Because they can fail and cause falls",
],
              correctAnswer: 3,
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
"To ensure workers have access to toilets, washing and rest areas",
"To provide entertainment",
"To store building materials",
"To hold meetings",
],
              correctAnswer: 0,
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
"The fire brigade needs access",
"People must be able to escape quickly in an emergency",
"It is untidy",
],
              correctAnswer: 2,
            },
            {
              id: "ops-191",
              question: "What is a dynamic risk assessment?",
              options: [
"A written document completed before work starts",
"A computer-based assessment",
"A formal annual review",
"A continuous process of assessing risks as they change during work",
],
              correctAnswer: 3,
            },
            {
              id: "ops-241",
              question: "What is occupational health mainly concerned with?",
              options: [
"How work affects workers\' health over time",
"Only broken bones",
"Payroll records",
"Site opening hours",
],
              correctAnswer: 0,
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
"Limited Environmental Variance",
"Low Energy Voltage",
"Local Exhaust Ventilation",
"Large Equipment Verification",
],
              correctAnswer: 2,
            },
            {
              id: "ops-92",
              question: "What is the purpose of a site traffic management plan?",
              options: [
"To manage public roads",
"To plan deliveries only",
"To allocate parking spaces",
"To safely separate pedestrians and vehicles on site",
],
              correctAnswer: 3,
            },
            {
              id: "ops-142",
              question: "What is the purpose of a spotter when reversing a vehicle on site?",
              options: [
"To guide the driver and watch for hazards behind the vehicle",
"To clean the vehicle",
"To load the vehicle",
"To record the number plate",
],
              correctAnswer: 0,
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
"Low lighting",
"Repeated exposure to loud noise",
"Mild vibration",
],
              correctAnswer: 2,
            },
            {
              id: "ops-292",
              question: "What should be done if a guardrail is missing from a working platform?",
              options: [
"Work carefully near the edge",
"Carry on if the drop is small",
"Use a bucket as a barrier",
"Stop and report it so the edge protection is restored",
],
              correctAnswer: 3,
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
"Work at Height Regulations 2005",
"COSHH Regulations",
"Manual Handling Regulations",
"RIDDOR",
],
              correctAnswer: 0,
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
"1 metre",
"A distance equal to the depth of the excavation or as specified in the risk assessment",
"No minimum distance",
],
              correctAnswer: 2,
            },
            {
              id: "ops-193",
              question: "What should you do before starting a task you have not done before?",
              options: [
"Try it and learn as you go",
"Read about it online",
"Copy what others are doing",
"Seek instruction and training before attempting the task",
],
              correctAnswer: 3,
            },
            {
              id: "ops-243",
              question: "Why is dust from construction work a serious concern?",
              options: [
"Some dusts can cause lung disease",
"It only makes tools dirty",
"It stops paint drying",
"It attracts birds",
],
              correctAnswer: 0,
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
"A successful catch during demolition",
"An unplanned event that had the potential to cause injury or damage",
"A missed delivery",
],
              correctAnswer: 2,
            },
            {
              id: "ops-94",
              question: "What must a banksman wear to be easily seen?",
              options: [
"A hard hat only",
"Dark clothing",
"A uniform",
"High-visibility clothing",
],
              correctAnswer: 3,
            },
            {
              id: "ops-144",
              question: "What type of fire extinguisher has a black label?",
              options: [
"CO2",
"Foam",
"Water",
"Dry powder",
],
              correctAnswer: 0,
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
"Remote power entry",
"Risk prevention exercise",
"Respiratory protective equipment",
"Restricted plant exclusion",
],
              correctAnswer: 2,
            },
            {
              id: "ops-294",
              question: "What is the main purpose of a safety harness?",
              options: [
"To improve posture",
"To make climbing easier",
"To keep tools attached to your belt",
"To help prevent or limit injury from falls where properly selected and used",
],
              correctAnswer: 3,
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
"To help prevent future accidents",
"To get colleagues in trouble",
"Because they are entertaining",
"They do not need to be reported",
],
              correctAnswer: 0,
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
"Lock only the main gate",
"Secure the site, store materials safely and switch off equipment",
"Nothing if you are returning the next day",
],
              correctAnswer: 2,
            },
            {
              id: "ops-195",
              question: "What is the recommended rest break frequency for heavy manual work?",
              options: [
"No breaks needed",
"One break every 4 hours",
"Only a lunch break",
"Regular breaks to prevent fatigue and reduce injury risk",
],
              correctAnswer: 3,
            },
            {
              id: "ops-245",
              question: "When should face fit be considered for tight-fitting RPE?",
              options: [
"Whenever a tight-fitting mask is used",
"Never",
"Only in winter",
"Only for visitors",
],
              correctAnswer: 0,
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
"PPE first, then everything else",
"Eliminate, substitute, engineering controls, administrative controls, PPE",
"Report, record, review, repeat",
],
              correctAnswer: 2,
            },
            {
              id: "ops-96",
              question: "What is the correct way to refuel a petrol-powered tool?",
              options: [
"While the engine is running",
"Refuel inside a building",
"Ask someone to hold a lighter nearby",
"Switch off the engine, allow it to cool, then refuel away from ignition sources",
],
              correctAnswer: 3,
            },
            {
              id: "ops-146",
              question: "Why is it important to maintain three points of contact when using a ladder?",
              options: [
"To reduce the risk of falling",
"To avoid getting tired",
"To look professional",
"It is not important",
],
              correctAnswer: 0,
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
"Eye strain",
"Permanent damage to nerves, blood vessels and joints",
"Hearing loss",
],
              correctAnswer: 2,
            },
            {
              id: "ops-296",
              question: "Why should trailing hoses be controlled on site?",
              options: [
"To make cleaning harder",
"To mark work areas",
"To increase water pressure",
"To reduce trip hazards and damage",
],
              correctAnswer: 3,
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
"An enclosed or partially enclosed space with a risk of serious injury",
"Any room with a door",
"A small office",
"A storage cupboard",
],
              correctAnswer: 0,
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
"To store materials against",
"To prevent unauthorised access and protect the public",
"To block the wind",
],
              correctAnswer: 2,
            },
            {
              id: "ops-197",
              question: "Why is suspension trauma a risk after a fall when wearing a harness?",
              options: [
"The harness is uncomfortable",
"It is not a real risk",
"The harness might break",
"Blood pooling in the legs can cause loss of consciousness and death if not rescued quickly",
],
              correctAnswer: 3,
            },
            {
              id: "ops-247",
              question: "Which task is most likely to create harmful silica dust?",
              options: [
"Cutting concrete or masonry",
"Sweeping an office",
"Driving a van",
"Filing paperwork",
],
              correctAnswer: 0,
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
"Work only at night",
"Maintain a safe distance and use goal posts where needed",
"Cover the lines with tarpaulin",
],
              correctAnswer: 2,
            },
            {
              id: "ops-98",
              question: "How can you reduce the risk of Weil\'s disease?",
              options: [
"Wear ear protection",
"Avoid drinking tea on site",
"Take antibiotics daily",
"Cover cuts, wash hands, and wear gloves when working near water or soil",
],
              correctAnswer: 3,
            },
            {
              id: "ops-148",
              question: "What is the risk of wearing loose clothing near rotating machinery?",
              options: [
"It can be caught in the machinery causing serious injury",
"It looks unprofessional",
"It gets dirty faster",
"There is no risk",
],
              correctAnswer: 0,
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
"Backache after lunch",
"Tingling or numb fingers",
"A sore throat",
],
              correctAnswer: 2,
            },
            {
              id: "ops-298",
              question: "Which action is safest when carrying a long load by hand?",
              options: [
"Carry it at head height",
"Swing it round corners",
"Drag it behind you",
"Check the route is clear and watch for others",
],
              correctAnswer: 3,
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
"To guide vehicles and plant safely",
"To manage finances",
"To guard the site entrance",
"To supervise tea breaks",
],
              correctAnswer: 0,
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
"Take their photo",
"Remind them or report it to the supervisor",
"Lend them yours",
],
              correctAnswer: 2,
            },
            {
              id: "ops-199",
              question: "What is the recovery position used for?",
              options: [
"To make someone comfortable while sleeping",
"To stop bleeding",
"To treat broken bones",
"To keep an unconscious but breathing person\'s airway clear",
],
              correctAnswer: 3,
            },
            {
              id: "ops-249",
              question: "Why should contaminated work clothing be removed before eating?",
              options: [
"To reduce ingestion of harmful substances",
"To keep it tidy",
"To save washing time",
"To prevent rain damage",
],
              correctAnswer: 0,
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
"Extra lighting",
"A hot work permit and fire extinguisher",
"A first aid kit only",
],
              correctAnswer: 2,
            },
            {
              id: "ops-100",
              question: "What should be used to gain safe access to an excavation?",
              options: [
"Jump in",
"Slide down the side",
"A rope",
"A properly secured ladder or purpose-built steps",
],
              correctAnswer: 3,
            },
            {
              id: "ops-150",
              question: "What is the main benefit of regular toolbox talks?",
              options: [
"They keep workers informed about specific safety issues and reinforce safe behaviours",
"They give workers a break",
"They replace formal training",
"They fulfil a legal requirement only",
],
              correctAnswer: 0,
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
"Wear two hard hats",
"Use methods that reduce or eliminate dust at source",
"Open the site gate",
],
              correctAnswer: 2,
            },
            {
              id: "ops-300",
              question: "What should you do if a work platform looks overloaded?",
              options: [
"Add your materials quickly before anyone notices",
"Remove the guardrails to create more room",
"Stand in the middle and continue",
"Stop and report it so the load can be checked",
],
              correctAnswer: 3,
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
"Muscular strain",
"Eye strain",
"Hearing loss",
"Toothache",
],
              correctAnswer: 0,
            },
            {
              id: "mh-2-1",
              question: "Poor manual handling is most likely to injure the:",
              options: [
"Teeth and gums",
"Back, muscles or joints",
"Eyes only",
"Ears only",
],
              correctAnswer: 1,
            },
            {
              id: "mh-3-1",
              question: "Which health issue can develop from repeated poor moving and handling?",
              options: [
"Skin blistering",
"Hearing damage",
"Musculoskeletal injury",
"Eye infection",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-1",
              question: "Incorrect manual handling may result in:",
              options: [
"Hearing improvement",
"Tooth decay",
"Colour blindness",
"Back injury",
],
              correctAnswer: 3,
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
"Hay fever",
"Musculoskeletal disorders",
"Burns",
"Short-sightedness",
],
              correctAnswer: 1,
            },
            {
              id: "mh-3-2",
              question: "A sudden incorrect lift is most likely to cause:",
              options: [
"Migraine only",
"Asthma",
"A strain or sprain",
"Sunburn",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-2",
              question: "Unsafe repetitive handling can affect the:",
              options: [
"Teeth only",
"Hair and nails only",
"Eyes only",
"Muscles, joints and spine",
],
              correctAnswer: 3,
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
"Read and follow the instructions",
"Adapt it for the task",
"Lend it to another worker",
"Service it personally",
],
              correctAnswer: 0,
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
"Ignore instructions if experienced",
"Create their own lifting rules",
"Follow safe systems of work provided",
"Repair equipment before reporting defects",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-3",
              question: "An employee using manual handling aids should:",
              options: [
"Use them only with written permission every time",
"Modify them to make the task quicker",
"Ignore defects if the job is urgent",
"Use them in line with training and instruction",
],
              correctAnswer: 3,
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
"Reduce risk where reasonably practicable",
"Ignore routine lifting activities",
"Leave all decisions to staff",
"Ask workers to buy their own equipment",
],
              correctAnswer: 0,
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
"Removing all supervision",
"Providing information, instruction and training",
"Avoiding risk assessments",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-4",
              question: "Which responsibility sits with the employer?",
              options: [
"Asking employees to manage risk alone",
"Leaving equipment untested",
"Avoiding all guidance",
"Providing a safer system of work",
],
              correctAnswer: 3,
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
"Legal action",
"Fewer accidents",
"Higher productivity automatically",
"Less need for supervision",
],
              correctAnswer: 0,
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
"Lower legal exposure",
"Lost working time through injury",
"Better morale automatically",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-5",
              question: "A consequence of poor compliance may be:",
              options: [
"Reduced accident levels",
"Easier external moderation",
"Fewer investigations",
"Personal injury claims",
],
              correctAnswer: 3,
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
"More workplace injuries",
"Improved reputation",
"Reduced sickness absence",
"Lower insurance concerns",
],
              correctAnswer: 0,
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
"Reduced costs only",
"Easier audits",
"Enforcement action",
"Greater flexibility in lifting",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-6",
              question: "Unsafe manual handling practice can lead to:",
              options: [
"Better efficiency only",
"Lower business disruption",
"Less management action",
"Staff absence due to injury",
],
              correctAnswer: 3,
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
"A possible source of harm",
"A safe lifting method",
"A training certificate",
"A team briefing",
],
              correctAnswer: 0,
            },
            {
              id: "mh-2-7",
              question: "Which is the best description of a manual handling hazard?",
              options: [
"A completed assessment form",
"A source with potential to cause harm",
"A type of PPE",
"A lifting plan",
],
              correctAnswer: 1,
            },
            {
              id: "mh-3-7",
              question: "Which is an example of a manual handling hazard?",
              options: [
"A training room",
"A signed attendance sheet",
"A slippery floor during a lift",
"A welfare break",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-7",
              question: "In manual handling, which statement best defines hazard?",
              options: [
"A safe carrying route",
"The result of a risk assessment",
"A lifting team member",
"Anything with potential to cause harm",
],
              correctAnswer: 3,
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
"The chance that harm may occur",
"The cost of the task",
"The shape of the load",
"The weight label on a box",
],
              correctAnswer: 0,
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
"The name of the procedure",
"The potential for injury from a hazard",
"The number of workers present",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-8",
              question: "Which statement best explains risk?",
              options: [
"It is the equipment chosen",
"It is the lifting posture itself",
"It is the manual handling policy",
"It is the likelihood of harm occurring",
],
              correctAnswer: 3,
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
"The load, individual, task and environment",
"The worker\'s favourite shift",
"The company logo",
"The age of the building only",
],
              correctAnswer: 0,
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
"Weather forecast only",
"Time sheet, rota and wages",
"Task, load, individual and environment",
"Brand of packaging",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-9",
              question: "Why should the environment be reviewed during risk assessment?",
              options: [
"It predicts the learner result",
"It changes the credit value of the unit",
"It removes the need for training",
"It may affect slips, trips and movement space",
],
              correctAnswer: 3,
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
"Identify obstacles and space limits",
"Reduce paperwork",
"Confirm who is on break",
"Avoid using equipment",
],
              correctAnswer: 0,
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
"Ignore anything minor",
"Decide suitable control measures",
"Reassign the task without review",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-10",
              question: "If conditions change after assessment, the assessor should:",
              options: [
"Leave the paperwork unchanged",
"Ignore the change if the task is familiar",
"Cancel all manual handling forever",
"Review and update the assessment",
],
              correctAnswer: 3,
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
"Avoiding the manual handling task where possible",
"Wearing gloves",
"Working faster",
"Asking two people to lift everything",
],
              correctAnswer: 0,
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
"Increasing effort",
"Reducing risk",
"Eliminating all hazards",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-11",
              question: "Which measure best follows the hierarchy of control?",
              options: [
"Remove supervision",
"Lift faster",
"Carry heavier loads less often",
"Avoid the task where possible",
],
              correctAnswer: 3,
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
"Replace equipment testing",
"Remove the need for assessment",
"Reduce manual handling risk",
],
              correctAnswer: 3,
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
"Close to the waist",
"Away from the body",
"Above shoulder level",
"Held in one hand",
],
              correctAnswer: 0,
            },
            {
              id: "mh-2-13",
              question: "Before lifting, the handler should:",
              options: [
"Pull sharply upward",
"Test the load\'s weight and stability",
"Keep feet together",
"Twist for momentum",
],
              correctAnswer: 1,
            },
            {
              id: "mh-3-13",
              question: "While carrying a load, the heaviest side should ideally be:",
              options: [
"Furthest from the body",
"Above chest height",
"Closest to the body",
"Facing behind the handler",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-13",
              question: "A key movement principle is to maintain a natural:",
              options: [
"Locked knee position",
"Bent wrist",
"Twisted spine",
"Upright posture",
],
              correctAnswer: 3,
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
"Turn using the feet",
"Twist through the spine",
"Swing the load",
"Lean sideways",
],
              correctAnswer: 0,
            },
            {
              id: "mh-2-14",
              question: "A stable lifting stance usually means:",
              options: [
"Feet crossed",
"One foot slightly forward",
"Standing on tiptoe",
"Knees locked back",
],
              correctAnswer: 1,
            },
            {
              id: "mh-3-14",
              question: "When lowering a load, the safest method is to:",
              options: [
"Drop it from knee height",
"Twist and reach forward",
"Reverse the lift in a controlled way",
"Let go when it is almost down",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-14",
              question: "Good control of a load depends heavily on having:",
              options: [
"One hand free",
"A rapid lifting speed",
"Straight arms throughout",
"A secure grip",
],
              correctAnswer: 3,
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
"Sack truck",
"Fire extinguisher",
"Hard hat",
"Ear defenders",
],
              correctAnswer: 0,
            },
            {
              id: "mh-2-15",
              question: "Which is commonly used to move palletised loads?",
              options: [
"Fall arrest harness",
"Pallet truck",
"Fire blanket",
"Safety glasses",
],
              correctAnswer: 1,
            },
            {
              id: "mh-3-15",
              question: "Team lifting is most suitable when:",
              options: [
"The room is quiet",
"The load is empty",
"The load is too awkward for one person",
"The route is blocked",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-15",
              question: "Which item is suitable for raising a load vertically?",
              options: [
"Safety helmet",
"Wheel chock",
"Barrier stand",
"Electric hoist",
],
              correctAnswer: 3,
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
"Electric hoist",
"Ladder",
"High-vis vest",
"Safety cone",
],
              correctAnswer: 0,
            },
            {
              id: "mh-2-16",
              question: "Which item is most suitable for moving a load over distance on wheels?",
              options: [
"Clipboard",
"Wheelbarrow",
"Helmet",
"Barrier tape",
],
              correctAnswer: 1,
            },
            {
              id: "mh-3-16",
              question: "Which is an example of manual handling equipment?",
              options: [
"Fire alarm",
"Harness lanyard",
"Wheelbarrow",
"Safety sign",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-16",
              question: "Which aid is designed mainly to help transport loads over ground?",
              options: [
"Warning triangle",
"Ear defenders",
"Harness",
"Sack truck",
],
              correctAnswer: 3,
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
"Inspected and maintained regularly",
"Used until it fails",
"Replaced weekly",
"Checked only after an incident",
],
              correctAnswer: 0,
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
"To avoid staff communication",
"To keep it safe and fit for use",
"To remove the need for records",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-17",
              question: "Formal examination of lifting equipment should be completed by:",
              options: [
"The nearest employee",
"The strongest member of staff",
"Any visitor with experience",
"A competent person",
],
              correctAnswer: 3,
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
"A competent person",
"Any worker on shift",
"The nearest visitor",
"A learner on day one",
],
              correctAnswer: 0,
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
"How quickly the equipment moves",
"That checks and maintenance have been completed",
"Which load was heaviest",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-18",
              question: "Why must defective equipment be removed from use?",
              options: [
"To create storage space",
"To reduce training time",
"To avoid paperwork",
"To prevent unsafe use",
],
              correctAnswer: 3,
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
"Closest to the body",
"Furthest from the body",
"Above shoulder height",
"Balanced on one hand",
],
              correctAnswer: 0,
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
"Lift before discussing the route",
"Communicate clearly throughout the task",
"Each choose their own method",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-19",
              question: "Before carrying a load with a turn, the handler should:",
              options: [
"Walk backwards if space is tight",
"Twist through the body",
"Hold the load away from the waist",
"Check the route first",
],
              correctAnswer: 3,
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
"One person is nominated to lead and call instructions",
"Everyone gives instructions at once",
"The strongest person lifts first alone",
"The route is ignored if the load is light",
],
              correctAnswer: 0,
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
"Sprinting pace",
"Walking pace",
"Any speed if the route is clear",
],
              correctAnswer: 2,
            },
            {
              id: "mh-4-20",
              question: "If a team lift involves uneven weight, the heavier end should ideally be managed by:",
              options: [
"The least experienced worker",
"The person walking backwards",
"Whoever is nearest the door",
"The stronger team member",
],
              correctAnswer: 3,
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
"Providing safe systems for handling hazardous substances",
"Leaving staff to decide their own controls",
"Allowing substances to be stored anywhere",
"Asking staff to buy their own PPE",
],
              correctAnswer: 0,
            },
            {
              id: "coshh-2-1",
              question: "Which of the following is part of an employer\'s COSHH duty?",
              options: [
"Letting workers invent their own procedures",
"Providing information, training and instruction",
"Removing all warning labels",
"Storing substances without assessment",
],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-1",
              question: "What is an employee\'s key responsibility under COSHH?",
              options: [
"Designing company policy",
"Buying all cleaning chemicals",
"Using control measures provided",
"Writing the Safety Data Sheet",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-1",
              question: "Which of the following is part of safe employer practice under COSHH?",
              options: [
"Avoiding all staff instruction",
"Using unmarked containers",
"Leaving disposal methods unclear",
"Assessing risks from hazardous substances",
],
              correctAnswer: 3,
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
"Follow training, instructions and control measures",
"Ignore labels if the substance is familiar",
"Decant substances into any available container",
"Use personal judgement instead of procedure",
],
              correctAnswer: 0,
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
"Mixing unknown chemicals",
"Reusing unlabelled containers",
"Correct storage and disposal",
"Leaving lids off for access",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-2",
              question: "Which consequence may follow if COSHH duties are not met?",
              options: [
"Fewer legal concerns",
"Lower need for supervision",
"Better staff retention automatically",
"Increased claims and prosecutions",
],
              correctAnswer: 3,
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
"Harm to health and possible legal action",
"Fewer workplace incidents",
"Reduced need for supervision",
"Lower business costs",
],
              correctAnswer: 0,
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
"Less need for training",
"Increased absence due to ill-health",
"Lower insurance concerns",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-3",
              question: "In health and safety terms, risk assessment means:",
              options: [
"A type of warning sign",
"A monthly chemical order form",
"A list of cleaning products",
"A process for identifying hazards and evaluating risks",
],
              correctAnswer: 3,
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
"The likelihood that harm may occur",
"A piece of safety equipment",
"The colour of a warning label",
"The person carrying out the task",
],
              correctAnswer: 0,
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
"Risk review",
"Hazardous substance",
"Safe system",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-4",
              question: "Which option is an example of a hazardous substance in gaseous form?",
              options: [
"Gel",
"Paste",
"Granules",
"Vapour",
],
              correctAnswer: 3,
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
"A substance with the potential to cause harm to health",
"Any substance that is expensive to replace",
"A substance that smells unpleasant",
"Any liquid used at work",
],
              correctAnswer: 0,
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
"Tool",
"Brick",
"Vapour",
"Cable",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-5",
              question: "Which of the following is a possible form of a hazardous substance?",
              options: [
"Light",
"Sound",
"Temperature",
"Liquid",
],
              correctAnswer: 3,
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
"A process of identifying hazards and deciding controls",
"A list of staff qualifications",
"A stock-check form",
"A first-aid checklist",
],
              correctAnswer: 0,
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
"Mist",
"Gas",
"Powder",
"Steam",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-6",
              question: "Which health effect may result from breathing in hazardous fumes over time?",
              options: [
"Enhanced hearing",
"Improved lung capacity",
"Better memory",
"Respiratory illness",
],
              correctAnswer: 3,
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
"Gas",
"Noise",
"Heat",
"Vibration",
],
              correctAnswer: 0,
            },
            {
              id: "coshh-2-7",
              question: "Which of the following is a liquid hazardous substance?",
              options: [
"Dust cloud",
"Bleach",
"Vapour",
"Fume",
],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-7",
              question: "Which short-term health effect may follow exposure to a hazardous substance?",
              options: [
"Better eyesight",
"Improved circulation",
"Nausea",
"Increased strength",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-7",
              question: "Which route of entry involves hazardous substances getting into cuts or punctures?",
              options: [
"Ingestion",
"Inhalation",
"Absorption",
"Injection",
],
              correctAnswer: 3,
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
"Powder",
"Vapour",
"Mist",
"Steam",
],
              correctAnswer: 0,
            },
            {
              id: "coshh-2-8",
              question: "Which long-term effect may follow repeated exposure to hazardous substances?",
              options: [
"Sunburn",
"Cancer",
"Tooth decay",
"Improved lung function",
],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-8",
              question: "Which effect is most associated with some corrosive substances?",
              options: [
"Improved alertness",
"Better grip",
"Skin burns",
"Muscle growth",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-8",
              question: "Eating food with contaminated hands may lead to:",
              options: [
"Inhalation",
"Elimination",
"Absorption",
"Ingestion",
],
              correctAnswer: 3,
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
"Skin irritation",
"Improved breathing",
"Better vision",
"Increased appetite",
],
              correctAnswer: 0,
            },
            {
              id: "coshh-2-9",
              question: "Exposure to hazardous substances may affect health by causing:",
              options: [
"Better stamina",
"Respiratory conditions",
"Faster healing",
"Improved concentration",
],
              correctAnswer: 1,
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
"PPE should always be increased",
"The assessment should be discarded",
"All substances should be removed automatically",
"Controls should be reviewed to ensure they remain effective",
],
              correctAnswer: 3,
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
"Inhalation",
"Reflection",
"Hearing",
"Stretching",
],
              correctAnswer: 0,
            },
            {
              id: "coshh-2-10",
              question: "Swallowing a hazardous substance is known as:",
              options: [
"Injection",
"Ingestion",
"Inhalation",
"Absorption",
],
              correctAnswer: 1,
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
"Replacing all substances immediately",
"Ignoring low-likelihood hazards",
"Avoiding consultation",
"Recording findings",
],
              correctAnswer: 3,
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
"Injection",
"Ingestion",
"Absorption",
"Inhalation",
],
              correctAnswer: 0,
            },
            {
              id: "coshh-2-11",
              question: "What should happen after risks have been evaluated?",
              options: [
"The substance should always be banned",
"Findings should be recorded and controls implemented",
"Labels should be removed",
"Staff should decide individually what to do",
],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-11",
              question: "Which step comes before recording findings in a risk assessment?",
              options: [
"Train only new starters",
"Dispose of all substances",
"Identify hazards and evaluate risks",
"Call the supplier",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-11",
              question: "Risk assessments contribute to safety by:",
              options: [
"Focusing only on severe injuries after the event",
"Replacing emergency procedures",
"Removing the need for labels",
"Helping stop accidents before they happen",
],
              correctAnswer: 3,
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
"Identify hazards",
"Review controls",
"Record findings",
"Buy PPE",
],
              correctAnswer: 0,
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
"They ensure all substances are banned",
"They help prevent harm by controlling exposure",
"They replace labels",
],
              correctAnswer: 2,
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
"Evaluate the risks and decide controls",
"Ignore low-level risks",
"Dispose of all substances",
"Call emergency services",
],
              correctAnswer: 0,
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
"Focusing on cost only",
"Helping employers decide suitable controls",
"Avoiding staff consultation",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-13",
              question: "Changing the process so less hazardous substance is produced is an example of:",
              options: [
"Labelling only",
"Ingestion control",
"First aid",
"Engineering control",
],
              correctAnswer: 3,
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
"By identifying hazards and applying control measures",
"By removing the need for training",
"By focusing only on major accidents",
"By replacing supervision",
],
              correctAnswer: 0,
            },
            {
              id: "coshh-2-14",
              question: "Which control comes before PPE in the hierarchy?",
              options: [
"Reporting",
"Substitution",
"Compensation",
"Inspection only",
],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-14",
              question: "Which is an engineering control?",
              options: [
"Wearing gloves",
"Reducing time spent on a task",
"Fully enclosing a process",
"Reading a notice",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-14",
              question: "Which symbol indicates a substance hazardous to the environment?",
              options: [
"Flame over circle",
"Exclamation mark only",
"Gas cylinder",
"Dead tree and fish",
],
              correctAnswer: 3,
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
"To eliminate or minimise exposure",
"To ensure PPE is always used first",
"To avoid recording incidents",
"To speed up the task",
],
              correctAnswer: 0,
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
"Substitution",
"Elimination",
"Administrative control",
"Acute toxicity",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-15",
              question: "Which symbol is used for gas under pressure?",
              options: [
"Environment",
"Skull and crossbones",
"Corrosion",
"Gas cylinder",
],
              correctAnswer: 3,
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
"Elimination",
"Administrative controls",
"PPE",
"Training",
],
              correctAnswer: 0,
            },
            {
              id: "coshh-2-16",
              question: "Which symbol is used for substances that are flammable?",
              options: [
"Corrosion",
"Flame",
"Dead tree and fish",
"Health hazard silhouette",
],
              correctAnswer: 1,
            },
            {
              id: "coshh-3-16",
              question: "Which COSHH symbol warns that a substance is corrosive?",
              options: [
"Flame",
"Skull and crossbones",
"Test tubes damaging a hand/surface",
"Exploding bomb",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-16",
              question: "Which type of information is especially useful for safe identification of a hazardous substance?",
              options: [
"Room booking sheet",
"Staff uniform colour",
"Delivery driver name",
"Labelling",
],
              correctAnswer: 3,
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
"Skull and crossbones",
"Flame",
"Exclamation mark",
"Gas cylinder",
],
              correctAnswer: 0,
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
"Check holiday entitlement",
"Track payroll",
"Recognise the substance and its hazards",
"Identify the cheapest supplier",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-17",
              question: "Why should workers consult the Safety Data Sheet?",
              options: [
"To check promotional offers",
"To avoid reading labels",
"To compare suppliers only",
"To understand hazards, precautions and emergency action",
],
              correctAnswer: 3,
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
"Safety Data Sheet",
"Staff rota",
"Wage slip",
"Delivery note only",
],
              correctAnswer: 0,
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
"Verbal rumours only",
"Labels and Safety Data Sheets",
"Cleaning rota alone",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-18",
              question: "Which procedure should be in place for hazardous substance incidents?",
              options: [
"A ban on all reporting",
"A rule to clean everything immediately",
"A policy to ignore near misses",
"Emergency arrangements for spills and accidents",
],
              correctAnswer: 3,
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
"To identify hazards and key precautions",
"To advertise the brand",
"To show the price",
"To record staff signatures",
],
              correctAnswer: 0,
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
"Waiting to see if symptoms develop",
"Deleting all records",
"Reporting and emergency response arrangements",
"Continuing work as normal",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-19",
              question: "Why should near misses involving hazardous substances be reported?",
              options: [
"Because they reduce labelling needs",
"Because they always involve injury",
"Because they replace risk assessments",
"Because they show where controls may need improving",
],
              correctAnswer: 3,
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
"Identify the substance and assess the risk",
"Clean it up immediately without checking",
"Restart work as quickly as possible",
"Dispose of all stock nearby",
],
              correctAnswer: 0,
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
"To avoid all training",
"To make sure incidents are dealt with safely and promptly",
"To stop labels being used",
],
              correctAnswer: 2,
            },
            {
              id: "coshh-4-20",
              question: "Which of the following is part of safe employee practice?",
              options: [
"Using damaged containers until empty",
"Mixing substances to save time",
"Removing labels after opening",
"Following procedures for storage, handling and disposal",
],
              correctAnswer: 3,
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
"Anything with the potential to cause harm",
"The likelihood that harm will occur",
"A written accident report",
"A completed training record",
],
              correctAnswer: 0,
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
"A legal document",
"The chance that a hazard may cause harm",
"A workplace injury",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-2",
              question: "In workplace safety, risk refers to:",
              options: [
"A list of control measures",
"A legal duty only",
"A warning sign",
"The likelihood and severity of harm from a hazard",
],
              correctAnswer: 3,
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
"A formal inspection",
"An event that could have caused harm but did not",
"A written method statement",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-4",
              question: "Which example best shows a near miss?",
              options: [
"A worker breaks a finger using machinery",
"A worker receives first aid for a cut",
"A spill causes a slip injury",
"A box falls from a shelf but lands without injuring anyone",
],
              correctAnswer: 3,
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
"A process for identifying hazards and deciding suitable controls",
"A list of employees on shift",
"A maintenance record",
"A first-aid plan",
],
              correctAnswer: 0,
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
"To record accidents by date",
"To show the preferred order of control measures",
"To identify who needs training first",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-6",
              question: "The hierarchy of control is used to:",
              options: [
"Show who signs a policy",
"Record who is responsible for accidents",
"Rank hazards by colour",
"Choose control measures in order of effectiveness",
],
              correctAnswer: 3,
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
"Covers the significant hazards and appropriate controls",
"Has been completed quickly",
"Has been signed by all staff",
"Contains only legal terms",
],
              correctAnswer: 0,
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
"Management authority",
"The right level of knowledge, training and experience",
"A copy of the accident book",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-8",
              question: "A competent person carrying out a risk assessment should have:",
              options: [
"Only managerial authority",
"Access to all company records",
"The longest service in the organisation",
"Appropriate training, knowledge and experience",
],
              correctAnswer: 3,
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
"Risk should be reduced unless the cost is grossly disproportionate to the benefit",
"No money should ever be spent on safety",
"All risks can be ignored if work is urgent",
"Only simple controls should be used",
],
              correctAnswer: 0,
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
"Avoiding written records",
"Ensuring significant risks are assessed and controlled",
"Reviewing assessments only after prosecution",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-10",
              question: "What should employers do with risk assessments after an accident or near miss?",
              options: [
"Archive them permanently",
"Rewrite them from scratch every time",
"Ignore them if no one was prosecuted",
"Review and update them if needed",
],
              correctAnswer: 3,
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
"It must be written down",
"It must be approved by a client",
"It must be completed daily",
"It must be sent to the police",
],
              correctAnswer: 0,
            },
            {
              id: "ra-2-11",
              question: "Which of the following is part of employer duty in relation to risk assessment?",
              options: [
"Keeping the findings confidential from employees",
"Consulting employees and/or their representatives",
"Avoiding written records",
"Leaving precautions to individual judgement",
],
              correctAnswer: 1,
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
"Good supervision",
"Slips, trips and falls",
"Suitable training",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-12",
              question: "Which of the following is a common cause of work-related fatalities?",
              options: [
"Completing inductions",
"Reading safety signs",
"Wearing PPE",
"Being struck by moving vehicles",
],
              correctAnswer: 3,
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
"Good welfare arrangements",
"Exposure to noise, dust or hazardous substances",
"Effective risk control",
"Proper supervision",
],
              correctAnswer: 1,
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
"Breach of moral duty",
"Insurance increases and lost productivity",
"Damage to staff morale only",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-14",
              question: "Which of the following is a legal cost of an accident at work?",
              options: [
"Time spent in induction",
"Staff anxiety only",
"Reduced morale",
"Investigation, prosecution or fines",
],
              correctAnswer: 3,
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
"The human impact on injured workers and families",
"The cost of replacing damaged tools",
"The fine issued by a court",
"The price of legal advice",
],
              correctAnswer: 0,
            },
            {
              id: "ra-2-15",
              question: "How does risk assessment help prevent ill health at work?",
              options: [
"By removing all need for monitoring",
"By identifying harmful exposures and suitable controls",
"By replacing safe systems of work",
"By focusing only on accidents",
],
              correctAnswer: 1,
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
"To replace all training",
"To identify hazards before they cause harm",
"To remove the need for supervision",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-16",
              question: "A good risk assessment should ensure that:",
              options: [
"Only financial risks are considered",
"It is never changed once completed",
"Only managers see the results",
"Current controls are reasonable and remaining risk is reduced as low as reasonably practicable",
],
              correctAnswer: 3,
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
"It should identify who may be harmed",
"It should focus only on hazards that caused previous accidents",
"It should be completed by employees only",
"It should not be reviewed once signed",
],
              correctAnswer: 0,
            },
            {
              id: "ra-2-17",
              question: "After identifying hazards and deciding who might be harmed, what is the next step?",
              options: [
"Buy PPE immediately",
"Evaluate the risks and decide on precautions",
"Remove all equipment",
"Record findings before checking controls",
],
              correctAnswer: 1,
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
"Record the findings",
"Identify the hazards",
"Consult insurers",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-18",
              question: "Which of the following is an administrative control?",
              options: [
"Elimination",
"Enclosure",
"Substitution",
"Training and safe systems of work",
],
              correctAnswer: 3,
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
"Elimination",
"PPE",
"Signs",
"Training",
],
              correctAnswer: 0,
            },
            {
              id: "ra-2-19",
              question: "Which control measure is generally used last in the hierarchy?",
              options: [
"Engineering controls",
"PPE",
"Elimination",
"Substitution",
],
              correctAnswer: 1,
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
"Cheap, moderate, expensive",
"Low, medium, high",
"Minor, average, complete",
],
              correctAnswer: 2,
            },
            {
              id: "ra-2-20",
              question: "Why is a simple risk evaluation method useful?",
              options: [
"It is only used after an accident",
"It replaces the need to identify hazards",
"It removes the need to review assessments",
"It helps show whether control measures reduce risk",
],
              correctAnswer: 3,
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
"Accident prevention",
"Selling memberships",
"Repairing plant equipment",
"Setting pool prices",
],
              correctAnswer: 0,
            },
            {
              id: "pl-1-2",
              question: "Professionalism as a lifeguard may include:",
              options: [
"Ignoring customers",
"Punctuality and correct uniform",
"Avoiding team communication",
"Leaving poolside without cover",
],
              correctAnswer: 1,
            },
            {
              id: "pl-1-3",
              question: "Teamwork is important for lifeguards because it:",
              options: [
"Allows lifeguards to ignore customers",
"Removes the need for supervision",
"Helps maintain safe and smooth pool operation",
"Replaces the EAP",
],
              correctAnswer: 2,
            },
            {
              id: "pl-1-4",
              question: "Which statement best reflects one of the core responsibilities of a pool lifeguard?",
              options: [
"Setting ticket prices",
"Writing payroll reports",
"Servicing filtration equipment",
"Preventing accidents before they happen",
],
              correctAnswer: 3,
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
"Lifeguard duties and responsibilities",
"A customer’s holiday details",
"Payroll procedures",
"Staff uniform sizes",
],
              correctAnswer: 0,
            },
            {
              id: "pl-2-2",
              question: "Which topic would normally sit within the NOP?",
              options: [
"Employee mortgage advice",
"Safe systems of work",
"Supplier birthdays",
"Holiday booking forms",
],
              correctAnswer: 1,
            },
            {
              id: "pl-2-3",
              question: "Which NOP area would help a lifeguard understand daily work instructions?",
              options: [
"Wage records",
"Staff holiday forms",
"Detailed work instructions",
"Catering menu",
],
              correctAnswer: 2,
            },
            {
              id: "pl-2-4",
              question: "Which topic would normally be included in the Normal Operating Plan?",
              options: [
"Retail stock levels",
"Staff holiday destinations",
"Membership direct debits",
"Lifeguard duties and responsibilities",
],
              correctAnswer: 3,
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
"Discovery of a casualty in the water",
"A routine stock check",
"Staff rota changes",
"Lost property enquiries",
],
              correctAnswer: 0,
            },
            {
              id: "pl-3-2",
              question: "Which of the following may be included in an EAP?",
              options: [
"Payroll deadlines",
"Fire and evacuation",
"Shift swaps",
"Reception sales targets",
],
              correctAnswer: 1,
            },
            {
              id: "pl-3-3",
              question: "Which contamination incident may be covered by the EAP?",
              options: [
"Wet towel on a chair",
"Lost goggles",
"Faecal contamination",
"Empty first aid box checklist",
],
              correctAnswer: 2,
            },
            {
              id: "pl-3-4",
              question: "Which of the following would usually be covered in the Emergency Action Plan?",
              options: [
"Café pricing changes",
"A timetable request for swimming lessons",
"End-of-day cleaning rota only",
"A serious injury to a member of the public",
],
              correctAnswer: 3,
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
"Car leasing policy",
"Waste management policy",
"Staff discount policy",
"Uniform laundry policy",
],
              correctAnswer: 1,
            },
            {
              id: "pl-4-3",
              question: "Which policy principle may affect lifeguard decision-making?",
              options: [
"Private holiday policy",
"Mortgage repayment policy",
"Environmental policy",
"Sales bonus policy",
],
              correctAnswer: 2,
            },
            {
              id: "pl-4-4",
              question: "Which policy principle may directly affect how a lifeguard treats pool users?",
              options: [
"Uniform laundry schedule",
"Car parking permits",
"Payroll processing",
"Equality and diversity",
],
              correctAnswer: 3,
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
"Provide a safe working environment",
"Leave safety decisions entirely to staff",
"Ignore minor hazards",
"Avoid staff training",
],
              correctAnswer: 0,
            },
            {
              id: "pl-5-2",
              question: "An employer’s duty of care includes:",
              options: [
"Leaving all hazards unmanaged",
"Providing information, instruction and support for safety",
"Allowing unsafe equipment to remain in use",
"Preventing staff from reporting issues",
],
              correctAnswer: 1,
            },
            {
              id: "pl-5-3",
              question: "Employers have responsibility to:",
              options: [
"Leave training optional for all staff",
"Avoid maintenance checks",
"Provide safe equipment and safe systems",
"Ignore near misses",
],
              correctAnswer: 2,
            },
            {
              id: "pl-5-4",
              question: "Under health and safety law, an employer is expected to:",
              options: [
"Ignore minor defects",
"Leave all safety decisions to staff",
"Avoid formal training",
"Provide a safe place of work",
],
              correctAnswer: 3,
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
"Taking reasonable care for health and safety",
"Setting admission prices",
"Rewriting the NOP alone",
"Approving pool design changes",
],
              correctAnswer: 0,
            },
            {
              id: "pl-6-2",
              question: "Under health and safety law, employees must:",
              options: [
"Rewrite legislation",
"Take reasonable care and cooperate with safety arrangements",
"Inspect chemicals without training",
"Approve risk assessments for the whole site",
],
              correctAnswer: 1,
            },
            {
              id: "pl-6-3",
              question: "Employees should report:",
              options: [
"Only staffing issues unrelated to safety",
"Only customer compliments",
"Hazards and defects affecting safety",
"Pool temperature preferences",
],
              correctAnswer: 2,
            },
            {
              id: "pl-6-4",
              question: "Which action is part of an employee’s responsibility?",
              options: [
"Approving all emergency procedures",
"Rewriting legal guidance",
"Setting pool capacity limits alone",
"Taking reasonable care of themselves and others",
],
              correctAnswer: 3,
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
"Risk assessment, capability and training",
"Marketing plans only",
"Social media activity",
"Membership targets",
],
              correctAnswer: 0,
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
"Responsible for all legal interpretation",
"Able to swim the fastest",
"Competent for their role",
"Free to ignore procedures",
],
              correctAnswer: 2,
            },
            {
              id: "pl-7-4",
              question: "The Management of Health and Safety at Work Regulations are relevant because they require attention to:",
              options: [
"Water temperature preferences only",
"Customer advertising campaigns",
"Retail sales targets",
"Risk assessment, staff capability and training",
],
              correctAnswer: 3,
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
"Maintain safe supervision standards",
"Increase retail sales",
"Reduce water use only",
"Change lesson prices",
],
              correctAnswer: 0,
            },
            {
              id: "pl-8-2",
              question: "HSE swimming pool guidance is important because it supports:",
              options: [
"Only customer complaints handling",
"Safe operation and supervision",
"Retail display layout",
"Swimwear sales",
],
              correctAnswer: 1,
            },
            {
              id: "pl-8-3",
              question: "BS EN 15288 guidance is relevant to pools because it covers:",
              options: [
"Café opening times",
"Social media marketing",
"Safety requirements for design and operation",
"Payroll compliance",
],
              correctAnswer: 2,
            },
            {
              id: "pl-8-4",
              question: "Why is recognised swimming pool guidance important to pool operators?",
              options: [
"It applies only to outdoor beaches",
"It replaces all local procedures",
"It is only used for pool design marketing",
"It supports safe operation and supervision",
],
              correctAnswer: 3,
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
"Starting blocks",
"Noticeboard",
"Reception desk",
"Vending machine",
],
              correctAnswer: 0,
            },
            {
              id: "pl-9-2",
              question: "Which item could become hazardous if damaged or badly positioned?",
              options: [
"Noticeboard pin",
"Lane rope",
"Office mug",
"Reception lamp",
],
              correctAnswer: 1,
            },
            {
              id: "pl-9-3",
              question: "Which feature may create a hazard if operated incorrectly?",
              options: [
"Office shelf",
"Staff noticeboard",
"Movable floor",
"Vending machine sign",
],
              correctAnswer: 2,
            },
            {
              id: "pl-9-4",
              question: "Which pool item may present a hazard if incorrectly used or poorly maintained?",
              options: [
"Office computer",
"Reception leaflet",
"Staff noticeboard",
"Pool steps",
],
              correctAnswer: 3,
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
"Café chairs only",
"Safety equipment and alarms",
"Car park markings only",
"Staff lockers only",
],
              correctAnswer: 1,
            },
            {
              id: "pl-10-3",
              question: "Which is part of a pre-opening visual check?",
              options: [
"Reviewing staff appraisals",
"Counting locker keys only",
"Looking for hazards on poolside",
"Updating the café menu",
],
              correctAnswer: 2,
            },
            {
              id: "pl-10-4",
              question: "A visual safety check before opening should include:",
              options: [
"Ordering stationery",
"Counting café stock",
"Reviewing staff payslips",
"Checking safety equipment and alarms",
],
              correctAnswer: 3,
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
"They help reduce slips and contamination risks",
"They replace supervision",
"They increase admissions",
"They remove the need for signage",
],
              correctAnswer: 0,
            },
            {
              id: "pl-11-2",
              question: "Cleaning duties support pool safety because they help:",
              options: [
"Reduce the need for rescue equipment",
"Prevent slips and maintain hygiene",
"Remove the need for risk assessment",
"Increase noise levels",
],
              correctAnswer: 1,
            },
            {
              id: "pl-11-3",
              question: "Cleaning duties matter because they help keep:",
              options: [
"Marketing posters bright",
"Membership fees low",
"The environment hygienic and serviceable",
"Office paperwork brief",
],
              correctAnswer: 2,
            },
            {
              id: "pl-11-4",
              question: "Why are cleaning duties important in pool safety?",
              options: [
"They guarantee no incidents",
"They replace the need for supervision",
"They remove the need for PPE",
"They help reduce hygiene and slip risks",
],
              correctAnswer: 3,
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
"Helps protect against chemical exposure",
"Improves staff appearance",
"Replaces safe storage",
"Makes chemicals weaker",
],
              correctAnswer: 0,
            },
            {
              id: "pl-12-2",
              question: "PPE for using pool chemicals may include:",
              options: [
"Whistle and stopwatch",
"Suitable gloves and eye protection",
"Flip-flops and shorts only",
"Towel and goggles for swimming",
],
              correctAnswer: 1,
            },
            {
              id: "pl-12-3",
              question: "PPE requirements when using chemicals are important to:",
              options: [
"Replace emergency procedures",
"Improve lifeguard rotation",
"Reduce exposure to harmful substances",
"Increase customer satisfaction scores only",
],
              correctAnswer: 2,
            },
            {
              id: "pl-12-4",
              question: "Why is suitable PPE needed when handling chemicals?",
              options: [
"To avoid using labels",
"To replace safe storage procedures",
"To make chemicals easier to carry only",
"To reduce exposure to hazardous substances",
],
              correctAnswer: 3,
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
"Closing the pool at intervals",
"Dividing responsibility into defined areas",
"Increasing water temperature",
"Recording all accidents",
],
              correctAnswer: 1,
            },
            {
              id: "pl-13-3",
              question: "Passing on vital information during supervision is important because it:",
              options: [
"Is only for customer service",
"Replaces scanning",
"Supports continuity of safety cover",
"Removes the need for zones",
],
              correctAnswer: 2,
            },
            {
              id: "pl-13-4",
              question: "Which method of supervision involves systematically watching the water and bathers?",
              options: [
"Recording",
"Filing",
"Filtering",
"Scanning",
],
              correctAnswer: 3,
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
"Support monitoring and safety systems",
"Replace all lifeguards",
"Remove the need for training",
"Eliminate all hazards",
],
              correctAnswer: 0,
            },
            {
              id: "pl-14-2",
              question: "One advantage of pool technology is that it can:",
              options: [
"Replace legal duties",
"Assist with alarm systems and monitoring",
"Remove the need for lifeguard rotation",
"Guarantee zero incidents",
],
              correctAnswer: 1,
            },
            {
              id: "pl-14-3",
              question: "Which is an example of swimming pool technology?",
              options: [
"Staff rota board",
"Lost property label",
"Alarm and communication systems",
"Café till receipt",
],
              correctAnswer: 2,
            },
            {
              id: "pl-14-4",
              question: "One benefit of swimming pool technology is that it can:",
              options: [
"Replace communication between staff",
"Eliminate the need for lifeguards",
"Remove all hazards",
"Support safety monitoring",
],
              correctAnswer: 3,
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
"Locked office",
"Free-form leisure pool",
"Empty classroom",
"Dry store room",
],
              correctAnswer: 1,
            },
            {
              id: "pl-15-3",
              question: "Which hazard is associated with certain pool designs?",
              options: [
"Dry corridor carpet",
"Office stationery",
"Diving pit risk",
"Staff room kettle",
],
              correctAnswer: 2,
            },
            {
              id: "pl-15-4",
              question: "Which of the following is a common swimming pool hazard?",
              options: [
"Completed attendance sheets",
"Quiet office work",
"Folded towels on a shelf",
"Running on poolside",
],
              correctAnswer: 3,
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
"Staff briefing",
"Play session",
"Stock order",
"Reception handover",
],
              correctAnswer: 1,
            },
            {
              id: "pl-16-3",
              question: "Which feature may require a specific supervision method because users move quickly through it?",
              options: [
"Changing room bench",
"Reception desk",
"Water slide or flume",
"Office door",
],
              correctAnswer: 2,
            },
            {
              id: "pl-16-4",
              question: "Why may supervision methods differ between lane swimming and a play session?",
              options: [
"Pool depth becomes irrelevant",
"Lane swimming needs no supervision",
"Play sessions are always quieter",
"The activities create different risks and behaviours",
],
              correctAnswer: 3,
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
"An inflatable session",
"A quiet pool closure",
"A staff meeting",
"Routine filing",
],
              correctAnswer: 0,
            },
            {
              id: "pl-17-2",
              question: "What could affect the number of lifeguards needed?",
              options: [
"Staff favourite shift",
"Type of activity being supervised",
"Café menu",
"Reception opening time",
],
              correctAnswer: 1,
            },
            {
              id: "pl-17-3",
              question: "Lifeguard numbers may change because of:",
              options: [
"Cleaning chemical brand only",
"Poster design",
"Pool features and activity type",
"Staff birthdays",
],
              correctAnswer: 2,
            },
            {
              id: "pl-17-4",
              question: "Which factor may affect how many lifeguards are needed?",
              options: [
"The age of the building only",
"The colour of staff uniform",
"Reception opening hours only",
"The type of activity taking place",
],
              correctAnswer: 3,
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
"Glare from windows",
"Good lighting",
"Empty poolside bins",
"Quiet reception music",
],
              correctAnswer: 0,
            },
            {
              id: "pl-18-2",
              question: "Which condition may reduce visibility through the water?",
              options: [
"Correct signage",
"Poor water clarity",
"Empty bins",
"Quiet music",
],
              correctAnswer: 1,
            },
            {
              id: "pl-18-3",
              question: "Which factor may make it harder to see casualties below the surface?",
              options: [
"Reception noise",
"Staff shoes",
"Bathers and activity levels",
"Noticeboard wording",
],
              correctAnswer: 2,
            },
            {
              id: "pl-18-4",
              question: "Which factor could significantly reduce a lifeguard’s field of vision?",
              options: [
"A full first aid kit",
"Clear signage",
"A tidy plant room",
"Glare on the water surface",
],
              correctAnswer: 3,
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
"Avoiding all communication",
"Reducing fatigue and maintaining alertness",
"Replacing NOP training",
"Increasing crowding",
],
              correctAnswer: 1,
            },
            {
              id: "pl-19-3",
              question: "The principle of rotation is linked to:",
              options: [
"Completing payroll on time",
"Selling more sessions",
"Maintaining concentration over time",
"Reducing cleaning duties",
],
              correctAnswer: 2,
            },
            {
              id: "pl-19-4",
              question: "Lifeguard rotations are used mainly to:",
              options: [
"Replace zoning",
"Avoid customer contact",
"Reduce communication between staff",
"Maintain concentration and alertness",
],
              correctAnswer: 3,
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
"Only when the pool is empty",
"When supervision responsibility is split across a larger or changing area",
"Only in reception",
"Only during staff breaks",
],
              correctAnswer: 1,
            },
            {
              id: "pl-20-3",
              question: "An individual zone is one that:",
              options: [
"Is closed to bathers",
"Covers only dry-side areas",
"Is supervised by a single lifeguard",
"Belongs to reception staff",
],
              correctAnswer: 2,
            },
            {
              id: "pl-20-4",
              question: "A lifeguard supervising a designated section alone is working in a:",
              options: [
"Maintenance zone",
"Dry-side admin zone",
"Shared retail zone",
"Specific individual zone",
],
              correctAnswer: 3,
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
"Interrupting quickly",
"Paying attention and responding appropriately",
"Speaking over the customer",
"Ignoring questions",
],
              correctAnswer: 1,
            },
            {
              id: "pl-21-3",
              question: "Open questions can be useful in customer communication because they:",
              options: [
"Replace all whistle signals",
"Prevent customers from speaking",
"Help gather fuller information",
"Always shorten conversations",
],
              correctAnswer: 2,
            },
            {
              id: "pl-21-4",
              question: "Which is a key feature of effective communication with customers?",
              options: [
"Avoiding eye contact completely",
"Ignoring questions during busy periods",
"Technical language only",
"Clear and confident instructions",
],
              correctAnswer: 3,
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
"Mop bucket",
"Whistle",
"Membership card",
"Chlorine drum",
],
              correctAnswer: 1,
            },
            {
              id: "pl-22-3",
              question: "Which communication method may be used to attract immediate attention?",
              options: [
"Maintenance log",
"Payslip",
"Whistle signal",
"Pool timetable",
],
              correctAnswer: 2,
            },
            {
              id: "pl-22-4",
              question: "Which method can a lifeguard use to communicate quickly on poolside?",
              options: [
"Membership invoice",
"Payroll form",
"Purchase order",
"Whistle signal",
],
              correctAnswer: 3,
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
"Argue immediately",
"Listen and respond professionally",
"Walk away",
"Mock the concern",
],
              correctAnswer: 1,
            },
            {
              id: "pl-23-3",
              question: "The role of a lifeguard in customer feedback includes:",
              options: [
"Offering legal advice",
"Ignoring complaints entirely",
"Providing clear, respectful information",
"Blaming the customer",
],
              correctAnswer: 2,
            },
            {
              id: "pl-23-4",
              question: "When giving feedback to a customer, a lifeguard should be:",
              options: [
"Silent unless challenged",
"Sarcastic and abrupt",
"Dismissive if busy",
"Professional and respectful",
],
              correctAnswer: 3,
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
"Proactively dealing with risks before they worsen",
"Waiting for an emergency to become serious",
"Avoiding communication with customers",
"Leaving minor issues to reception",
],
              correctAnswer: 0,
            },
            {
              id: "pl-24-2",
              question: "The principle of early intervention is important because it can:",
              options: [
"Eliminate all need for rescue skills",
"Prevent a situation from developing into an emergency",
"Replace supervision techniques",
"Avoid customer communication",
],
              correctAnswer: 1,
            },
            {
              id: "pl-24-3",
              question: "Early intervention in a pool context could involve:",
              options: [
"Leaving supervision to technology only",
"Waiting until a rescue is needed",
"Challenging risky behaviour before an incident occurs",
"Closing the pool after every warning",
],
              correctAnswer: 2,
            },
            {
              id: "pl-24-4",
              question: "In pool emergencies, early intervention means:",
              options: [
"Allowing poor behaviour to continue",
"Waiting until a rescue is unavoidable",
"Avoiding all verbal warnings",
"Acting before a developing situation becomes more serious",
],
              correctAnswer: 3,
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
"Provide appropriate first aid within training",
"Dispense prescription medicine",
"Diagnose medical conditions",
"Ignore minor incidents",
],
              correctAnswer: 0,
            },
            {
              id: "pl-25-2",
              question: "A first aider’s role includes:",
              options: [
"Offering prescription drugs",
"Summoning appropriate assistance when needed",
"Diagnosing illnesses independently",
"Ignoring post-incident stress",
],
              correctAnswer: 1,
            },
            {
              id: "pl-25-3",
              question: "Which is part of the first aider role?",
              options: [
"Ignoring infection control",
"Prescribing antibiotics",
"Prioritising treatment appropriately",
"Guaranteeing casualty recovery",
],
              correctAnswer: 2,
            },
            {
              id: "pl-25-4",
              question: "Which is one of the first aider responsibilities of a pool lifeguard?",
              options: [
"Ignoring post-incident stress",
"Diagnosing complex illnesses",
"Prescribing medication",
"Prioritising treatment within their training",
],
              correctAnswer: 3,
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
"Implied",
"Not needed under any circumstances",
"Given only by a friend",
"Delayed until recovery",
],
              correctAnswer: 0,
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
"Leave without speaking",
"Force treatment",
"Respect the refusal where appropriate and monitor the situation",
"Start CPR",
],
              correctAnswer: 2,
            },
            {
              id: "pl-26-4",
              question: "When treating an unresponsive casualty, consent is normally:",
              options: [
"Delayed until the casualty wakes",
"Unnecessary in all first aid cases",
"Given only by a manager",
"Implied",
],
              correctAnswer: 3,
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
"In a standard bin",
"In a sharps container",
"In a towel",
"In a paper bag",
],
              correctAnswer: 1,
            },
            {
              id: "pl-27-3",
              question: "Which item helps reduce cross-infection during rescue breaths?",
              options: [
"Stopwatch",
"Towel",
"Pocket mask",
"Float",
],
              correctAnswer: 2,
            },
            {
              id: "pl-27-4",
              question: "Which measure helps minimise risk of cross infection?",
              options: [
"Sharing pocket masks between casualties without cleaning",
"Reusing dressings if clean-looking",
"Leaving sharps on poolside briefly",
"Using gloves and good hygiene practice",
],
              correctAnswer: 3,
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
"To support investigation and prevention",
"To update café stock",
"To advertise services",
"To increase lesson numbers",
],
              correctAnswer: 0,
            },
            {
              id: "pl-28-2",
              question: "Recording accidents accurately is important because it helps:",
              options: [
"Reduce the need for treatment",
"Prevent reoccurrence and support investigation",
"Increase sales figures",
"Replace witness statements",
],
              correctAnswer: 1,
            },
            {
              id: "pl-28-3",
              question: "Accident and incident records are useful because they:",
              options: [
"Remove the need for debriefing",
"Replace witness evidence in all cases",
"Provide an accurate account of what happened",
"Are only for customer complaints",
],
              correctAnswer: 2,
            },
            {
              id: "pl-28-4",
              question: "Why is it important to record accidents, incidents and near misses?",
              options: [
"To increase customer numbers",
"To replace first aid treatment",
"To avoid speaking to witnesses",
"To support review and future prevention",
],
              correctAnswer: 3,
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
"Protecting the head and timing the seizure",
"Restraining the casualty",
"Putting something in the mouth",
"Giving food immediately",
],
              correctAnswer: 0,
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
"Given food while unconscious",
"Forced to stand up immediately",
"Monitored and given appropriate aftercare",
"Left alone without assessment",
],
              correctAnswer: 2,
            },
            {
              id: "pl-29-4",
              question: "If a casualty is having a seizure, the first aider should:",
              options: [
"Force them to stand quickly afterwards",
"Hold them down firmly",
"Put an object in their mouth",
"Protect them from injury and monitor the episode",
],
              correctAnswer: 3,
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
"Not breathing normally",
"Breathing normally",
"Talking clearly",
"Has a minor cut",
],
              correctAnswer: 0,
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
"CPR should wait for a doctor",
"CPR is only for drowning casualties",
"Agonal gasps are not normal breathing",
"CPR is not needed if the casualty is unresponsive",
],
              correctAnswer: 2,
            },
            {
              id: "pl-30-4",
              question: "CPR should be given when a casualty is unresponsive and:",
              options: [
"Asking for water",
"Sitting up and speaking",
"Bleeding slightly from a graze",
"Not breathing normally",
],
              correctAnswer: 3,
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
"Severe or uncontrolled",
"Minor and already stopped",
"From a small graze only",
"Dry and sealed",
],
              correctAnswer: 0,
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
"It improves circulation",
"It always stops quickly",
"It may lead to shock from blood loss",
"It never needs urgent attention",
],
              correctAnswer: 2,
            },
            {
              id: "pl-31-4",
              question: "Which type of external bleeding is most likely to be life threatening?",
              options: [
"A fading bruise",
"A small, sealed cut",
"Slight oozing from a graze",
"Severe uncontrolled bleeding",
],
              correctAnswer: 3,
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
"Leaning back and swallowing blood",
"Leaning forward and pinching the soft part of the nose",
"Lying flat with legs raised",
"Applying heat to the neck",
],
              correctAnswer: 1,
            },
            {
              id: "pl-32-3",
              question: "First aid for a small splinter may involve:",
              options: [
"Ignoring pain or redness",
"Cutting the skin open",
"Safe removal if appropriate and cleaning the area",
"Applying a hot compress only",
],
              correctAnswer: 2,
            },
            {
              id: "pl-32-4",
              question: "What is appropriate first aid for a small cut?",
              options: [
"Immerse it in pool water",
"Encourage the casualty to ignore it",
"Apply heat immediately",
"Clean it and apply a suitable dressing",
],
              correctAnswer: 3,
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
"Medication and allergies",
"Favourite colour",
"Income details",
"Car registration",
],
              correctAnswer: 0,
            },
            {
              id: "pl-33-2",
              question: "Which mnemonic helps gather casualty history information?",
              options: [
"PASS",
"SAMPLE",
"SAFE",
"RICE",
],
              correctAnswer: 1,
            },
            {
              id: "pl-33-3",
              question: "In casualty history taking, the “A” in SAMPLE stands for:",
              options: [
"Address",
"Age only",
"Allergies",
"Activity session booked",
],
              correctAnswer: 2,
            },
            {
              id: "pl-33-4",
              question: "Which information is useful when gathering a casualty history?",
              options: [
"Membership type",
"Favourite swimming stroke",
"Locker number only",
"Medication currently being taken",
],
              correctAnswer: 3,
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
"Mild cough",
"Pain or loss of movement after trauma",
"Sneezing only",
"Bruise to the hand",
],
              correctAnswer: 1,
            },
            {
              id: "pl-34-3",
              question: "Which is a recognised sign that may suggest stroke rather than a minor injury?",
              options: [
"Mild muscle ache",
"Small graze",
"Facial weakness",
"Sore toe",
],
              correctAnswer: 2,
            },
            {
              id: "pl-34-4",
              question: "Which may indicate a suspected spinal injury?",
              options: [
"Small bruise on the shin",
"Mild thirst after exercise",
"Dry skin on the hand",
"Pain and loss of movement after trauma",
],
              correctAnswer: 3,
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
"Keep head, neck and body aligned and seek urgent help",
"Encourage the casualty to walk around",
"Give food and drink",
"Apply a heat pack",
],
              correctAnswer: 0,
            },
            {
              id: "pl-35-2",
              question: "For a suspected head injury, a lifeguard should seek urgent help if the casualty:",
              options: [
"Has a small paper cut",
"Has serious symptoms such as confusion or reduced consciousness",
"Is hungry",
"Wants to stand up quickly",
],
              correctAnswer: 1,
            },
            {
              id: "pl-35-3",
              question: "For a suspected head injury, the casualty should generally be:",
              options: [
"Encouraged to dive back in",
"Given food immediately",
"Monitored carefully and urgent help sought if serious symptoms are present",
"Forced to keep walking",
],
              correctAnswer: 2,
            },
            {
              id: "pl-35-4",
              question: "First aid for a suspected head injury should include:",
              options: [
"Applying a hot pack to the head",
"Giving food straight away",
"Encouraging the casualty to continue activity",
"Monitoring carefully and seeking urgent help if needed",
],
              correctAnswer: 3,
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
"Helping them into a suitable position and seeking urgent help",
"Giving the casualty a drink",
"Pressing hard directly into the wound with both hands",
"Asking them to lie flat with legs raised",
],
              correctAnswer: 0,
            },
            {
              id: "pl-36-2",
              question: "For suspected fractured ribs, first aid may include:",
              options: [
"Forcing deep breaths",
"Supporting the casualty in a comfortable position and seeking help",
"Applying abdominal thrusts",
"Giving food immediately",
],
              correctAnswer: 1,
            },
            {
              id: "pl-36-3",
              question: "In a suspected penetrating chest injury, the first aider should:",
              options: [
"Give a hot drink",
"Push hard into the wound cavity",
"Seek urgent help and manage the casualty carefully",
"Apply a tourniquet to the chest",
],
              correctAnswer: 2,
            },
            {
              id: "pl-36-4",
              question: "For a suspected fractured rib injury, the casualty should usually be:",
              options: [
"Sent back into the water",
"Forced to lie flat with legs raised",
"Given abdominal thrusts",
"Helped into a comfortable position and monitored",
],
              correctAnswer: 3,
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
"Depth and size of the burn",
"The casualty’s shoe size",
"Their favourite drink",
"Time of pool opening",
],
              correctAnswer: 0,
            },
            {
              id: "pl-37-2",
              question: "Which factor can make a burn more severe?",
              options: [
"Colour of the casualty’s clothing only",
"Cause of the burn, such as electricity or chemicals",
"Pool timetable",
"Room number",
],
              correctAnswer: 1,
            },
            {
              id: "pl-37-3",
              question: "Which factor affects burn severity?",
              options: [
"Pool admission policy",
"Lifeguard rota",
"Area of body affected",
"Casualty’s haircut",
],
              correctAnswer: 2,
            },
            {
              id: "pl-37-4",
              question: "Which factor can affect the severity of a burn?",
              options: [
"Lifeguard rota",
"The casualty’s shoe size",
"Pool timetable",
"The depth and size of the burn",
],
              correctAnswer: 3,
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
"Applying cream immediately",
"Safe irrigation and following emergency procedures",
"Covering with ice",
"Brushing with a towel",
],
              correctAnswer: 1,
            },
            {
              id: "pl-38-3",
              question: "Which burn type is specifically included in this unit content?",
              options: [
"Minor shaving rash",
"Friction from paper only",
"Electrical burn",
"Bruising from impact",
],
              correctAnswer: 2,
            },
            {
              id: "pl-38-4",
              question: "What is a correct first aid response for a burn caused by heat?",
              options: [
"Cover tightly with adhesive tape",
"Apply butter to the burn",
"Burst any blisters",
"Cool the area with cool running water",
],
              correctAnswer: 3,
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
"Remove it with fingers",
"Leave it in place and seek medical help",
"Ask the casualty to rub the eye",
"Apply heat",
],
              correctAnswer: 1,
            },
            {
              id: "pl-39-3",
              question: "For dust in the eye, first aid may include:",
              options: [
"Applying a heat pack",
"Using tweezers inside the eye",
"Irrigation if appropriate and avoiding rubbing",
"Pressing firmly on the eyeball",
],
              correctAnswer: 2,
            },
            {
              id: "pl-39-4",
              question: "If a casualty has an embedded object in the eye, the first aider should:",
              options: [
"Apply pressure directly over the eyeball",
"Remove it immediately with fingers",
"Ask the casualty to rub the eye",
"Leave it in place and seek medical help",
],
              correctAnswer: 3,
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
"Injection",
"Ingestion",
"Absorption",
"Inhalation",
],
              correctAnswer: 1,
            },
            {
              id: "pl-40-3",
              question: "Which poisoning route involves substance entry through the skin?",
              options: [
"Dilution",
"Rotation",
"Absorption",
"Compression",
],
              correctAnswer: 2,
            },
            {
              id: "pl-40-4",
              question: "Which is a route by which poison may enter the body?",
              options: [
"Compression",
"Rotation",
"Reflection",
"Ingestion",
],
              correctAnswer: 3,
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
"Seek urgent medical help and follow safe first aid practice",
"Encourage vomiting immediately",
"Give the casualty food",
"Ignore the substance involved",
],
              correctAnswer: 0,
            },
            {
              id: "pl-41-2",
              question: "In sudden poisoning, why is identifying the substance important?",
              options: [
"It replaces first aid",
"It helps emergency responders provide appropriate advice and treatment",
"It reduces the need to monitor the casualty",
"It is only for insurance",
],
              correctAnswer: 1,
            },
            {
              id: "pl-41-3",
              question: "What should a lifeguard avoid in suspected poisoning unless specifically instructed by professionals?",
              options: [
"Calling 999/112 when necessary",
"Monitoring the casualty",
"Inducing vomiting",
"Checking what was taken",
],
              correctAnswer: 2,
            },
            {
              id: "pl-41-4",
              question: "In a case of suspected sudden poisoning, the first aider should:",
              options: [
"Ignore what substance was involved",
"Encourage vomiting immediately",
"Give the casualty food without assessment",
"Seek urgent help and follow safe first aid practice",
],
              correctAnswer: 3,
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
"Minor bruising",
"Certain foods or insect stings",
"Cold water only",
"A cut finger",
],
              correctAnswer: 1,
            },
            {
              id: "pl-42-3",
              question: "Which symptom may occur in anaphylaxis?",
              options: [
"Tired legs after exercise",
"Minor bruise only",
"Difficulty breathing",
"Tooth sensitivity",
],
              correctAnswer: 2,
            },
            {
              id: "pl-42-4",
              question: "Which is a recognised sign of anaphylaxis?",
              options: [
"Dry lips after swimming",
"A mild bruise only",
"Muscle cramp after exercise",
"Breathing difficulty and swelling",
],
              correctAnswer: 3,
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
"Leave the casualty alone",
"Seek urgent medical assistance and monitor the casualty",
"Give them hot food",
"Encourage vigorous exercise",
],
              correctAnswer: 1,
            },
            {
              id: "pl-43-3",
              question: "A casualty with anaphylaxis may need to be:",
              options: [
"Given a heat pack",
"Sent home alone",
"Laid or sat in the most appropriate position and closely monitored while urgent help is arranged",
"Encouraged to swim slowly",
],
              correctAnswer: 2,
            },
            {
              id: "pl-43-4",
              question: "Appropriate first aid for a casualty with suspected anaphylaxis includes:",
              options: [
"Leaving them unattended to recover",
"Telling them to continue normal activity",
"Giving them a hot drink first",
"Urgent medical help and assistance with an auto-injector if available",
],
              correctAnswer: 3,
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
"Broken bone and bruising",
"Confusion and trembling",
"Headache after suncream",
"Mild itching only",
],
              correctAnswer: 1,
            },
            {
              id: "pl-44-3",
              question: "Which major illness may present with chest pain?",
              options: [
"Sprain",
"Small cut",
"Heart attack",
"Nosebleed",
],
              correctAnswer: 2,
            },
            {
              id: "pl-44-4",
              question: "Which of the following is a major illness covered in this unit?",
              options: [
"Simple bruise",
"Small splinter",
"Minor graze",
"Stroke",
],
              correctAnswer: 3,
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
"Help them use their reliever inhaler as appropriate and monitor",
"Lie them flat and give food",
"Make them run to improve breathing",
"Give a heat pack",
],
              correctAnswer: 0,
            },
            {
              id: "pl-45-2",
              question: "If a casualty is having a diabetic emergency and is conscious, a lifeguard may:",
              options: [
"Force them to stand",
"Give a sugary drink if appropriate",
"Give a diet drink only",
"Ignore the symptoms",
],
              correctAnswer: 1,
            },
            {
              id: "pl-45-3",
              question: "With suspected stroke, first aid should include:",
              options: [
"Telling them to continue swimming",
"Giving sugary food immediately",
"Calling 999/112, keeping the casualty comfortable and monitoring",
"Applying a bandage to the arm",
],
              correctAnswer: 2,
            },
            {
              id: "pl-45-4",
              question: "If a casualty is having an asthma attack, the lifeguard should:",
              options: [
"Ask them to hold their breath",
"Make them lie flat immediately",
"Give them food first",
"Help them use their reliever inhaler if appropriate and monitor them",
],
              correctAnswer: 3,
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
"Restraining the casualty",
"Calm reassurance and coaching slower breathing",
"Giving burns treatment",
"Forcing water into the mouth",
],
              correctAnswer: 1,
            },
            {
              id: "pl-46-3",
              question: "Hyperventilation can often be helped by:",
              options: [
"Cooling a burn",
"Shouting instructions repeatedly",
"Calm reassurance in a safe environment",
"Forcing the casualty to lie face down",
],
              correctAnswer: 2,
            },
            {
              id: "pl-46-4",
              question: "What is an appropriate first aid response for hyperventilation?",
              options: [
"Apply a bandage to the chest",
"Force them into strenuous exercise",
"Treat for choking in every case",
"Reassure the casualty and encourage controlled breathing",
],
              correctAnswer: 3,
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
"Wrapped in thick blankets",
"Moved to a cool place and cooled appropriately",
"Left in direct sun",
"Given hot soup first",
],
              correctAnswer: 1,
            },
            {
              id: "pl-47-3",
              question: "For suspected heat exhaustion, appropriate care may include:",
              options: [
"Immediate vigorous exercise",
"Heavy blankets and hot drinks first",
"Cooling, rest and fluids if appropriate",
"Keeping the casualty in the sun",
],
              correctAnswer: 2,
            },
            {
              id: "pl-47-4",
              question: "A casualty with suspected hypothermia should be:",
              options: [
"Encouraged to run to warm up",
"Left in wet clothing",
"Placed in cold water",
"Moved somewhere warm and protected from further heat loss",
],
              correctAnswer: 3,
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
"Staff birthdays",
"Admissions policy",
"Payroll access",
"Car parking permit list",
],
              correctAnswer: 1,
            },
            {
              id: "pl-48-3",
              question: "Which practice supports effective scanning?",
              options: [
"Watching one swimmer for the whole shift",
"Looking only at the deepest point",
"Continuous observation pattern with concentration maintained",
"Talking constantly to colleagues",
],
              correctAnswer: 2,
            },
            {
              id: "pl-48-4",
              question: "Which additional event may be included in an Emergency Action Plan?",
              options: [
"Swim lesson booking issue",
"Staff uniform order",
"Lost locker key",
"Toxic gas emission or chemical spill",
],
              correctAnswer: 3,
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
"Good lighting and clear water",
"Reflection and turbulence",
"Empty pool and bright signage",
"Quiet reception and clean office",
],
              correctAnswer: 1,
            },
            {
              id: "pl-49-3",
              question: "Which activity is likely to need different supervision because participants may bunch together unpredictably?",
              options: [
"Staff meeting",
"Empty training lane",
"Wave session",
"Quiet office work",
],
              correctAnswer: 2,
            },
            {
              id: "pl-49-4",
              question: "Which activity may require altered supervision because users and equipment create additional moving hazards?",
              options: [
"Staff lunch break",
"Closed pool inspection",
"Office filing session",
"Inflatable session",
],
              correctAnswer: 3,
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
"Giving food immediately",
"Helping them rest in a comfortable position and calling 999/112",
"Making them swim slowly",
"Applying a cold shower",
],
              correctAnswer: 1,
            },
            {
              id: "pl-50-3",
              question: "Which of the following may trigger anaphylaxis?",
              options: [
"Mild cramp",
"Small bruise",
"Medication",
"Cold towel only",
],
              correctAnswer: 2,
            },
            {
              id: "pl-50-4",
              question: "Which symptom is strongly linked with stroke?",
              options: [
"Ankle stiffness after walking",
"Sore thumb after writing",
"Mild sunburn on shoulders",
"Facial droop with arm weakness",
],
              correctAnswer: 3,
            },
          ],
        },
    ],
    "retrofit": [
        {
          ac: "1.1",
          questions: [
            {
              id: "ret-1-1",
              question: "Which term means a long-term shift in average weather patterns and temperatures?",
              options: [
"climate change",
"environmental sustainability",
"global warming",
"greenhouse effect",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-2",
              question: "Which practitioner develops the specification and design for suitable retrofit measures?",
              options: [
"Retrofit advisor",
"Retrofit designer",
"Retrofit evaluator",
"Retrofit installer",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-3",
              question: "A retrofit project that limits waste, selects suitable materials and improves efficiency is demonstrating:",
              options: [
"sustainability in practice",
"non-compliance",
"surface maintenance only",
"planned obsolescence",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-4",
              question: "Which PAS 2035-related term is best described as 'a consideration of issues that could affect the suitability, safety or performance of retrofit work'?",
              options: [
"PAS 2035 process",
"single energy efficiency measures",
"fabric first",
"risk assessment",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-5",
              question: "Which option names a recognised pre-retrofit property defect such as defective services?",
              options: [
"rising damp",
"penetrating damp",
"defective services",
"condensation",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-6",
              question: "Thermal resistance refers to a material or element's ability to:",
              options: [
"generate electricity",
"absorb moisture",
"resist the flow of heat",
"increase air leakage",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-7",
              question: "A pre-retrofit assessment of condition is important mainly because it:",
              options: [
"guarantees no snagging",
"supports appropriate design and sequencing of work",
"removes the need for competent installers",
"proves the property is non-domestic",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-8",
              question: "Which example best describes retrofit in a domestic property?",
              options: [
"Demolishing a warehouse and rebuilding it",
"Upgrading loft insulation in a terraced house",
"Installing a new shop front in a retail park unit",
"Constructing a new block of flats on an empty site",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-9",
              question: "What benefit can insulation and airtightness improvements provide when correctly balanced with ventilation?",
              options: [
"Better comfort and reduced heat loss",
"Poorer indoor conditions",
"A need to heat the home more often",
"Automatic elimination of all moisture",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-10",
              question: "Which option is a recognised waste management regulation area in the UK, for example separate collection?",
              options: [
"decorative finishes",
"separate collection",
"window orientation",
"roof pitch",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-11",
              question: "Which option is one of the main stages in a waste management process, namely sorting/segregation?",
              options: [
"sorting/segregation",
"painting",
"heat loss",
"surveying",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-12",
              question: "Repair is mainly concerned with:",
              options: [
"putting right a fault or damage",
"reducing all waste streams",
"improving whole-house energy outcomes",
"planning a sequence of long-term improvements",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-13",
              question: "Cold spots created where insulation continuity is poor are commonly linked with:",
              options: [
"provider responsibility",
"deforestation",
"solar gain",
"thermal bridging",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-14",
              question: "One reason governments and homeowners support retrofit is that it can:",
              options: [
"work without considering property condition",
"avoid any need for standards",
"improve the performance of existing homes without new build construction",
"replace all professional roles",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-15",
              question: "What environmental consequence can follow waste mismanagement?",
              options: [
"Pollution of land, air or water",
"Improved biodiversity in every case",
"Lower clean-up requirements",
"Reduced need for controls",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-16",
              question: "Adequate ventilation contributes to a healthier home mainly by:",
              options: [
"eliminating the need for heating",
"making all rooms colder",
"supporting indoor air quality and moisture control",
"preventing any future repairs",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-17",
              question: "Which of the following would weaken the sustainability of a domestic retrofit project?",
              options: [
"Poor planning that leads to unnecessary waste",
"Measures designed around building condition",
"Better heating controls",
"Improved insulation levels",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-18",
              question: "Which is a likely benefit of domestic retrofit for a homeowner?",
              options: [
"Higher uncontrolled heat loss",
"More damp caused by poor design",
"Lower energy bills",
"Less comfort in winter",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-19",
              question: "Which feature is part of the existing housing stock considerations outlined in the unit content?",
              options: [
"Car ownership",
"Boundary planting",
"Chimneys and fireplaces",
"Television subscriptions",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-20",
              question: "Which PAS 2035-related term is best described as 'the overall staged approach used to assess, design, coordinate, install and review retrofit work'?",
              options: [
"risk assessment",
"fabric first",
"single energy efficiency measures",
"PAS 2035 process",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-21",
              question: "Why should hazardous waste be identified and handled separately where required?",
              options: [
"To reduce risk to people and the environment and comply with requirements",
"To increase the volume of landfill",
"To avoid documentation",
"To make it harder to recycle",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-22",
              question: "What does a high U-value usually suggest about a building element?",
              options: [
"It allows more heat to pass through",
"It produces renewable energy",
"It is highly resistant to heat flow",
"It is unaffected by thickness",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-23",
              question: "Why should damp or structural issues be identified before insulation is added?",
              options: [
"Because underlying problems can be trapped or made worse if not addressed",
"Because insulation automatically fixes all defects",
"Because defects do not affect retrofit",
"Because insulation can only be installed on new homes",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-24",
              question: "Which term means improving an existing building by adding or upgrading measures after it has been built?",
              options: [
"global warming",
"retrofit",
"environmental sustainability",
"climate change",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-25",
              question: "Which statement best explains the reason for PAS 2035?",
              options: [
"The aim was to remove risk assessment",
"Retrofit is simple, so no framework was needed",
"The aim was to treat all dwellings as identical",
"Domestic retrofit can be complex, so a standard was introduced to guide appropriate decision-making",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-26",
              question: "Refreshing a dated kitchen without focusing on energy performance is most closely described as:",
              options: [
"maintenance",
"ventilation strategy",
"retrofit",
"refurbishment",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-27",
              question: "What is the main purpose of PAS 2035?",
              options: [
"To replace all building regulations",
"To regulate the sale price of homes",
"To provide a framework for carrying out domestic retrofit in a consistent and appropriate way",
"To focus only on decorating older properties",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-28",
              question: "Checking property condition before retrofit helps practitioners to:",
              options: [
"avoid speaking to occupants",
"ignore moisture issues",
"replace all original features",
"select suitable measures and manage risks",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-29",
              question: "Replacing a faulty tap washer is best described as:",
              options: [
"repair",
"retrofit",
"energy assessment",
"whole house retrofit",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-30",
              question: "Which option is a recognised waste management regulation area in the UK, for example producer responsibility?",
              options: [
"window orientation",
"producer responsibility",
"roof pitch",
"decorative finishes",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-31",
              question: "Water entering through the building envelope during rain is most closely described as:",
              options: [
"air tightness",
"penetrating damp",
"rising damp",
"thermal bypass",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-32",
              question: "Why is the domestic retrofit industry described as broad in scope?",
              options: [
"Because it excludes heating systems",
"Because it only applies to very old homes",
"Because it only focuses on cavity walls",
"Because it covers multiple property types, measures and practitioner roles",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-33",
              question: "Which PAS 2035-related term is best described as 'an approach that considers the dwelling as a complete system'?",
              options: [
"risk assessment",
"whole house retrofit",
"fabric first",
"PAS 2035 process",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-34",
              question: "A retrofit plan includes roof-mounted panels that convert sunlight into electricity. These are:",
              options: [
"solar photovoltaic panels",
"solar thermal collectors",
"air source units",
"wind turbines",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-35",
              question: "Which of the following is a renewable energy option rather than an insulation measure?",
              options: [
"Solar photovoltaic",
"Cavity wall insulation",
"External render",
"Floor screed",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-36",
              question: "Which term means the release of gases or particles into the atmosphere?",
              options: [
"climate change",
"global warming",
"environmental sustainability",
"emissions",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-37",
              question: "A retrofit designer considers extract ventilation when improving airtightness. This is mainly to:",
              options: [
"balance efficiency with healthy indoor conditions",
"meet waste disposal targets",
"avoid the need for insulation",
"increase heat loss",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-38",
              question: "Which location is associated with suspended floor insulation?",
              options: [
"Within door handles",
"Below a suspended floor structure",
"On top of skirting boards",
"Inside a chimney pot",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-39",
              question: "What does 'inadequate ventilation' mean in the context of poor retrofit outcomes?",
              options: [
"The heating system is oversized",
"Ventilation provision is insufficient for the dwelling's needs",
"Air always moves too quickly",
"Solar panels are shaded",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-40",
              question: "Which activity sits within the scope of domestic retrofit rather than general decoration?",
              options: [
"Hanging curtains",
"Replacing a sofa",
"Adding internal wall insulation",
"Installing garden decking",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-41",
              question: "The introduction of PAS 2035 reflects concern about:",
              options: [
"how to market furniture",
"how to price insurance",
"garden landscaping",
"quality, suitability and unintended consequences in retrofit",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-42",
              question: "What economic consequence may arise from waste mismanagement?",
              options: [
"No impact on project budgets",
"Guaranteed higher profits",
"Increased costs linked to clean-up, enforcement or lost materials",
"Reduced need for labour",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-43",
              question: "Why is the installation method important as well as the insulation product itself?",
              options: [
"Because method is unrelated to heat loss",
"Because all materials work the same regardless of fit",
"Because only appearance matters",
"Because poor installation can undermine performance and create defects",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-44",
              question: "What is a key benefit of managing waste correctly and safely?",
              options: [
"More contaminated waste streams",
"Higher accident risk",
"Reduced environmental pollution",
"Greater clean-up costs",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-45",
              question: "Turning waste materials back into usable material is:",
              options: [
"recycling",
"storage",
"disposal",
"collection",
],
              correctAnswer: 0,
            },
            {
              id: "ret-1-46",
              question: "What should workers do with waste that could harm health if mishandled?",
              options: [
"Leave it exposed to weather",
"Hide it in mixed waste",
"Treat it the same as general packaging",
"Follow the correct controls, segregation and disposal route",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-47",
              question: "Which practitioner helps the client understand options and informed choices at an early stage?",
              options: [
"Retrofit installer",
"Retrofit evaluator",
"Retrofit designer",
"Retrofit advisor",
],
              correctAnswer: 3,
            },
            {
              id: "ret-1-48",
              question: "Under PAS 2035, the person most associated with keeping the project aligned to process requirements is the:",
              options: [
"retrofit installer",
"retrofit evaluator",
"retrofit coordinator",
"retrofit advisor",
],
              correctAnswer: 2,
            },
            {
              id: "ret-1-49",
              question: "Why is recycling beneficial within waste management?",
              options: [
"It prevents segregation",
"It can reduce the demand for new raw materials",
"It makes storage unnecessary",
"It always increases landfill use",
],
              correctAnswer: 1,
            },
            {
              id: "ret-1-50",
              question: "Poor retrofit installation can result in mould growth mainly because of:",
              options: [
"improved ventilation design",
"moisture problems and unsuitable detailing",
"better thermal continuity",
"reduced heat loss alone",
],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "2.1",
          questions: [
            {
              id: "ret-2-1",
              question: "Effective waste management on site can help improve:",
              options: [
"resource loss",
"health and safety performance",
"uncontrolled dumping",
"risk of prosecution",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-2",
              question: "Which example is a non-domestic retrofit project?",
              options: [
"Painting a bedroom in a bungalow",
"Adding cavity wall insulation to a detached house",
"Building a brand new supermarket",
"Replacing lighting and heating controls in an office building",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-3",
              question: "Which option names a recognised pre-retrofit property defect such as condensation?",
              options: [
"condensation",
"penetrating damp",
"mould growth",
"rising damp",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-4",
              question: "A team uses labelled containers for timber, metal and hazardous waste. This is an example of:",
              options: [
"whole house retrofit",
"managing waste correctly and safely",
"bypassing risk assessment",
"reducing ventilation",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-5",
              question: "A landlord services a boiler annually to keep it safe and operational. This is:",
              options: [
"retrofit",
"refurbishment",
"maintenance",
"fabric first",
],
              correctAnswer: 2,
            },
            {
              id: "ret-2-6",
              question: "Which site practice best supports safe waste management?",
              options: [
"Keeping waste areas organised and clearly labelled",
"Allowing waste to accumulate in walkways",
"Blocking fire exits with waste",
"Storing liquids in unmarked containers",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-7",
              question: "Why does the age range of UK housing matter in retrofit?",
              options: [
"Age only affects paint colour",
"Newer homes cannot be improved",
"Older homes never need retrofit",
"Different ages of property often have different construction details and risks",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-8",
              question: "Which option is one of the main stages in a waste management process, namely use as a source of energy or resources?",
              options: [
"surveying",
"use as a source of energy or resources",
"painting",
"heat loss",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-9",
              question: "Which option is one of the main stages in a waste management process, namely disposal?",
              options: [
"surveying",
"disposal",
"painting",
"heat loss",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-10",
              question: "Ventilation in retrofit is important because it can help reduce:",
              options: [
"condensation and mould risk",
"the need for property assessment",
"all forms of maintenance",
"solar gain from windows",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-11",
              question: "Which issue describes unwanted air escaping or entering through gaps in the building envelope?",
              options: [
"Air tightness",
"Air leakage",
"Protected status",
"Whole house retrofit",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-12",
              question: "PAS 2035 was brought in because domestic retrofit needed:",
              options: [
"less assessment and fewer checks",
"a clearer whole-dwelling process and better risk management",
"only one practitioner role",
"a focus on appearance over performance",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-13",
              question: "Which of the following is most likely to be part of the retrofit workforce?",
              options: [
"Retrofit installer",
"Pharmacist",
"Air traffic controller",
"Passport officer",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-14",
              question: "Which statement best describes insulation materials and methods in retrofit?",
              options: [
"Method does not matter as long as material is thick",
"One material is suitable for every part of every home",
"Different elements of the building require suitable materials and installation approaches",
"Insulation only applies to roofs",
],
              correctAnswer: 2,
            },
            {
              id: "ret-2-15",
              question: "In retrofit, what does the term 'climate change' refer to?",
              options: [
"global warming",
"energy efficiency",
"deforestation",
"climate change",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-16",
              question: "Which PAS 2035-related term is best described as 'a way of considering how one retrofit measure may affect another'?",
              options: [
"risk assessment",
"measures interaction matrix",
"PAS 2035 process",
"fabric first",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-17",
              question: "What can happen if moisture generated indoors is not effectively managed after retrofit?",
              options: [
"Waste transfer rules change",
"Condensation and mould may develop",
"Windows become structural elements",
"U-values increase automatically",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-18",
              question: "One reason for introducing PAS 2035 was to address:",
              options: [
"a shortage of decorating products",
"the price of mortgages",
"problems caused by poorly planned or poorly installed retrofit work",
"traffic congestion around building sites",
],
              correctAnswer: 2,
            },
            {
              id: "ret-2-19",
              question: "Which building element can lose heat by conduction if poorly insulated?",
              options: [
"A garden fence",
"A curtain",
"A wall",
"A sofa",
],
              correctAnswer: 2,
            },
            {
              id: "ret-2-20",
              question: "Which option names a recognised pre-retrofit property defect such as structural defects?",
              options: [
"condensation",
"penetrating damp",
"structural defects",
"rising damp",
],
              correctAnswer: 2,
            },
            {
              id: "ret-2-21",
              question: "Which of the following best describes the scope of the domestic retrofit industry?",
              options: [
"A range of improvement measures to existing homes, including insulation, ventilation and efficient systems",
"Only loft insulation carried out by specialist firms",
"Only the decoration of older houses",
"The construction of new housing estates",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-22",
              question: "Before retrofitting, identifying defects helps avoid:",
              options: [
"using a qualified assessor",
"all waste arising from construction",
"the need for any project planning",
"unintended consequences from installing measures on a poor substrate or damaged element",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-23",
              question: "Why might traditional construction need special consideration in retrofit?",
              options: [
"Because all traditional homes already meet modern standards",
"Because ventilation is not relevant",
"Because materials and moisture behaviour may differ from modern construction",
"Because traditional homes cannot be improved",
],
              correctAnswer: 2,
            },
            {
              id: "ret-2-24",
              question: "Which statement about retrofit roles is correct?",
              options: [
"Different practitioners have distinct responsibilities across assessment, design, coordination and installation",
"Assessors only work after installation",
"Installers are responsible for all strategic decisions alone",
"One person must always perform every role",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-25",
              question: "Which of the following may be upgraded to improve thermal performance around openings?",
              options: [
"External taps",
"Doors and windows",
"Fence panels",
"Curtains and cushions",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-26",
              question: "Which of the following is a typical problem from poor domestic retrofit installation?",
              options: [
"Enhanced durability in every case",
"Improved indoor air quality",
"Guaranteed lower heating demand",
"Fungal decay",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-27",
              question: "Which renewable option generates electricity directly from sunlight?",
              options: [
"Combined heat and power",
"Solar photovoltaic",
"Ground source heat pump",
"Solar thermal",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-28",
              question: "Which benefit is linked to handling waste appropriately?",
              options: [
"Reduced ability to reuse materials",
"Higher exposure to harmful substances",
"Better protection of people and the environment",
"A need for more uncontrolled storage",
],
              correctAnswer: 2,
            },
            {
              id: "ret-2-29",
              question: "If airtightness is improved without suitable ventilation, a likely risk is:",
              options: [
"poor indoor air quality and moisture build-up",
"reduced need for heating controls",
"automatic energy generation",
"improved U-values of glazing",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-30",
              question: "Which problem may occur if retrofit work does not manage moisture properly?",
              options: [
"Condensation",
"Improved U-values",
"Greater renewable generation",
"Lower design risk",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-31",
              question: "Why does material choice matter when considering whether retrofit is sustainable?",
              options: [
"Because heavier materials are always better",
"Because production and disposal of materials affect environmental impact",
"Because only imported materials can be used",
"Because sustainability is unrelated to products",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-32",
              question: "Which renewable option is designed to capture solar energy for heating water?",
              options: [
"Air source heat pump",
"Solar photovoltaic",
"Domestic wind turbine",
"Solar thermal",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-33",
              question: "Why may a homeowner value a retrofit project?",
              options: [
"It removes the need for ventilation",
"It only improves external appearance",
"It guarantees no future repairs",
"It can make the home warmer, healthier and cheaper to run",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-34",
              question: "Which property would normally be classed as domestic for retrofit purposes?",
              options: [
"A restaurant kitchen",
"A family house",
"A hospital ward",
"A distribution warehouse",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-35",
              question: "Which statement best reflects good retrofit practice?",
              options: [
"Assume all homes have the same defects",
"Ignore evidence of moisture",
"Install first and inspect later",
"Understand the building condition before selecting and installing measures",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-36",
              question: "Keeping waste in a suitable place before it leaves site is part of which stage?",
              options: [
"Storage",
"Recycling",
"Convection",
"Collection",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-37",
              question: "One benefit of correct waste handling is that it may:",
              options: [
"improve compliance and public confidence",
"eliminate all project costs",
"remove the need for competence",
"replace ventilation design",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-38",
              question: "Why is domestic retrofit considered sustainable?",
              options: [
"It prevents any future maintenance",
"It increases reliance on wasteful systems",
"It helps existing homes use energy and resources more efficiently over time",
"It always requires demolition",
],
              correctAnswer: 2,
            },
            {
              id: "ret-2-39",
              question: "Which behaviour would be poor practice in waste management?",
              options: [
"Following site procedures",
"Removing waste regularly",
"Using suitable waste containers",
"Failing to segregate recyclable and hazardous materials",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-40",
              question: "What does 'separate collection' relate to in waste management?",
              options: [
"Keeping certain waste streams apart so they can be handled appropriately",
"Banning recycling",
"Removing all waste to one mixed skip",
"Collecting waste only at weekends",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-41",
              question: "Which set lists the three main modes of heat transfer?",
              options: [
"Conduction, convection and radiation",
"Ventilation, infiltration and drainage",
"Combustion, diffusion and evaporation",
"Absorption, reflection and storage",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-42",
              question: "Which PAS 2035-related term is best described as 'individual upgrade measures installed on their own rather than as part of a wider package'?",
              options: [
"risk assessment",
"PAS 2035 process",
"fabric first",
"single energy efficiency measures",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-43",
              question: "What most clearly separates refurbishment from retrofit?",
              options: [
"Retrofit never affects appearance",
"Refurbishment can improve appearance or function without necessarily targeting energy performance",
"Retrofit is always cheaper",
"Refurbishment only happens outdoors",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-44",
              question: "Which role is most closely associated with fitting measures on site in line with the design and specification?",
              options: [
"Retrofit advisor",
"Retrofit installer",
"Retrofit coordinator",
"Retrofit assessor",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-45",
              question: "Why would a retrofit project refer to PAS 2035?",
              options: [
"To follow a recognised process for domestic retrofit",
"To bypass quality assurance",
"To focus only on appearance",
"To avoid assessing the dwelling",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-46",
              question: "Which option is a recognised waste management regulation area in the UK, for example hazardous waste?",
              options: [
"window orientation",
"roof pitch",
"decorative finishes",
"hazardous waste",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-47",
              question: "Which term means the clearing or destruction of forests and woodland?",
              options: [
"deforestation",
"global warming",
"climate change",
"environmental sustainability",
],
              correctAnswer: 0,
            },
            {
              id: "ret-2-48",
              question: "Who is responsible for coordinating the retrofit process and helping ensure compliance with the required approach?",
              options: [
"Retrofit advisor",
"Retrofit coordinator",
"Retrofit assessor",
"Retrofit installer",
],
              correctAnswer: 1,
            },
            {
              id: "ret-2-49",
              question: "What is a likely long-term benefit of a good retrofit strategy?",
              options: [
"A home that no longer needs any inspections",
"A ban on future upgrades",
"Guaranteed elimination of weather-related issues",
"A more efficient and resilient home",
],
              correctAnswer: 3,
            },
            {
              id: "ret-2-50",
              question: "Mismanaged hazardous waste can affect the environment mainly by:",
              options: [
"reducing legal risk",
"causing contamination and wider harm if not controlled",
"making waste easier to track",
"improving resource recovery",
],
              correctAnswer: 1,
            },
          ],
        },
        {
          ac: "3.1",
          questions: [
            {
              id: "ret-3-1",
              question: "Which statement best describes the effect of waste mismanagement on the population?",
              options: [
"It always creates new jobs with no downside",
"It improves neighbourhood cleanliness",
"It removes pressure on public services",
"It can harm health and wellbeing through unsafe conditions and pollution",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-2",
              question: "Why is adequate ventilation important in a domestic retrofit strategy?",
              options: [
"It helps manage moisture and maintain indoor air quality",
"It is only needed in empty buildings",
"It increases uncontrolled heat loss by design",
"It removes the need for insulation",
],
              correctAnswer: 0,
            },
            {
              id: "ret-3-3",
              question: "Which pairing is correct?",
              options: [
"Retrofit evaluator - fits insulation on site",
"Retrofit designer - carries out only waste segregation",
"Retrofit assessor - gathers property data before measures are selected",
"Retrofit installer - issues all strategic advice without design input",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-4",
              question: "Why are separate practitioner roles used within PAS 2035?",
              options: [
"To remove the need for competence",
"To ensure only one measure is ever chosen",
"To avoid recording information",
"To allocate responsibilities clearly across the retrofit process",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-5",
              question: "External wall insulation is typically installed:",
              options: [
"beneath roof tiles only",
"inside a hot water cylinder",
"to the outside face of suitable walls",
"under kitchen units only",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-6",
              question: "Which option names a recognised pre-retrofit property defect such as mould growth?",
              options: [
"penetrating damp",
"condensation",
"mould growth",
"rising damp",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-7",
              question: "Which worker from an existing construction trade could upskill into retrofit installation?",
              options: [
"Bricklayer",
"Receptionist",
"Chef",
"Estate agent",
],
              correctAnswer: 0,
            },
            {
              id: "ret-3-8",
              question: "Which regulation area is most closely linked to controlling waste that may pose greater risk to people or the environment?",
              options: [
"Landfill",
"Separate collection",
"Hazardous waste",
"Routine maintenance",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-9",
              question: "What is a practical benefit of segregating waste streams?",
              options: [
"All waste becomes hazardous",
"It increases contamination",
"Materials are easier to recycle or dispose of correctly",
"Transport rules no longer apply",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-10",
              question: "What is the main purpose of a measures interaction matrix?",
              options: [
"To track employee attendance",
"To calculate the resale value of a property",
"To consider how one improvement may influence the performance of another",
"To list only hazardous waste",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-11",
              question: "Why is secure storage important in waste management?",
              options: [
"It removes the need for collection",
"It helps prevent spills, contamination and unsafe access",
"It increases emissions deliberately",
"It improves U-values",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-12",
              question: "What is one reason to inspect existing services before retrofit?",
              options: [
"To prevent future maintenance permanently",
"To understand constraints and avoid conflicts with planned measures",
"To remove all need for documentation",
"To classify the property as new build",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-13",
              question: "Which insulation type is commonly associated with cavity walls?",
              options: [
"Surface paint",
"Suspended timber floor insulation",
"Cavity wall insulation",
"Roof tile underlay",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-14",
              question: "A listed cottage with solid walls would most likely be considered:",
              options: [
"an older protected building requiring careful retrofit decisions",
"a building with identical needs to every modern house",
"a new-build dwelling with no constraints",
"a non-domestic property",
],
              correctAnswer: 0,
            },
            {
              id: "ret-3-15",
              question: "Which system uses heat from the ground as its source?",
              options: [
"Combined heat and power",
"Ground source heat pump",
"Mechanical extract fan",
"Solar thermal",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-16",
              question: "Uncontrolled movement of warm air around insulation that reduces its effectiveness is known as:",
              options: [
"landfill",
"thermal resistance",
"radiation",
"thermal bypass",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-17",
              question: "Why are conduction, convection and radiation relevant to retrofit?",
              options: [
"Because they apply only to roofs",
"Because they explain how heat is lost from buildings",
"Because they describe only waste handling",
"Because they replace condition surveys",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-18",
              question: "What is the main difference between domestic and non-domestic retrofit?",
              options: [
"Whether the existing building is improved or replaced",
"Whether any waste is produced",
"Whether the property is used as a home or for another purpose",
"Whether insulation is involved",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-19",
              question: "Which option names a recognised pre-retrofit property defect such as salt contamination?",
              options: [
"rising damp",
"condensation",
"penetrating damp",
"salt contamination",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-20",
              question: "What is a sustainable advantage of upgrading an existing home rather than replacing it?",
              options: [
"It can reduce the need for additional raw materials and avoid some waste",
"It always removes the need for assessment",
"It guarantees lower upfront cost",
"It prevents all defects",
],
              correctAnswer: 0,
            },
            {
              id: "ret-3-21",
              question: "Which of the following is least likely to be presented as a benefit of domestic retrofit?",
              options: [
"Lower running costs",
"Reduced operational energy use",
"Greater uncontrolled draughts",
"Improved comfort",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-22",
              question: "Which outcome is most likely where waste is managed safely?",
              options: [
"Higher risk of slips and trips from debris",
"Greater environmental damage",
"Cleaner, safer and more organised work areas",
"More blocked access routes",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-23",
              question: "Which property would normally be classed as non-domestic for retrofit purposes?",
              options: [
"A bungalow",
"A block of flats occupied as homes",
"A semi-detached house",
"A public library",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-24",
              question: "Which term means the long-term rise in average global temperature?",
              options: [
"greenhouse effect",
"climate change",
"environmental sustainability",
"global warming",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-25",
              question: "Which PAS 2035-related term is best described as 'improving the building fabric before or alongside other measures, so heat demand is reduced'?",
              options: [
"single energy efficiency measures",
"risk assessment",
"PAS 2035 process",
"fabric first",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-26",
              question: "Which outcome is most associated with inadequate ventilation in an upgraded home?",
              options: [
"Reduced need for maintenance",
"Stale air and higher moisture levels",
"Lower relevance of building defects",
"Automatic renewable generation",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-27",
              question: "Why is property condition linked to occupant safety and building performance?",
              options: [
"Because unsuitable measures on a defective building can create health or performance problems",
"Because condition only affects appearance",
"Because safety is unrelated to retrofit",
"Because performance depends only on energy prices",
],
              correctAnswer: 0,
            },
            {
              id: "ret-3-28",
              question: "Landfill regulation is a key area because it relates to:",
              options: [
"how windows are installed",
"how waste is disposed of to land",
"how heat pumps are commissioned",
"how boilers are serviced",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-29",
              question: "Which of the following is a basic construction type that retrofit practitioners should understand?",
              options: [
"Garden ornaments",
"Soft furnishings",
"Kitchen appliances",
"Roofs",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-30",
              question: "Which feature of retrofit best supports environmental sustainability?",
              options: [
"Using more landfill space",
"Encouraging higher fuel use",
"Improving an existing home instead of replacing it unnecessarily",
"Removing all ventilation",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-31",
              question: "Which of the following is included within the scope of domestic retrofit activity?",
              options: [
"Building a new motorway",
"Mining raw materials abroad",
"Running a furniture showroom",
"Installing energy-efficient windows",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-32",
              question: "PAS 2035 was introduced largely in response to the need for:",
              options: [
"higher levels of unplanned work",
"fewer roles in the supply chain",
"less attention to building condition",
"better designed and managed retrofit projects",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-33",
              question: "Which statement best describes retrofit?",
              options: [
"It only restores items to their original condition",
"It refers only to emergency works",
"It is the same as decoration",
"It improves an existing building's performance, often including energy efficiency",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-34",
              question: "A lower U-value generally indicates:",
              options: [
"better thermal performance",
"greater heat loss",
"higher air leakage",
"worse insulation",
],
              correctAnswer: 0,
            },
            {
              id: "ret-3-35",
              question: "A school has its heating controls upgraded and solar PV added to the roof. This is an example of:",
              options: [
"demolition and rebuild",
"domestic retrofit",
"routine maintenance only",
"non-domestic retrofit",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-36",
              question: "Combined heat and power is intended to:",
              options: [
"improve airtightness only",
"store rainwater for irrigation",
"produce useful heat and electricity together",
"replace ventilation openings",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-37",
              question: "Which is a benefit of retrofitting homes at a wider level?",
              options: [
"Making heating systems less efficient",
"Helping reduce the environmental impact of housing",
"Increasing waste mismanagement",
"Removing the need for skilled roles",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-38",
              question: "What is a sensible way to manage waste correctly during retrofit installation?",
              options: [
"Wait until the end and decide then",
"Plan waste handling from the start of the project",
"Burn all surplus materials on site",
"Store all waste inside occupied rooms",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-39",
              question: "Traditional construction in UK housing is commonly associated with:",
              options: [
"temporary marquees",
"glass curtain wall towers",
"modular office pods only",
"materials and methods such as brick, timber and solid wall forms",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-40",
              question: "Water ingress following poor detailing is a risk because it can:",
              options: [
"eliminate fungal decay",
"damage building fabric and reduce retrofit performance",
"improve insulation value",
"reduce the need for maintenance",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-41",
              question: "What does PAS 2035 provide to the retrofit sector?",
              options: [
"A replacement for all legal duties",
"A method for choosing paint colours",
"A structured approach to planning and delivering domestic retrofit",
"A list of property sale prices",
],
              correctAnswer: 2,
            },
            {
              id: "ret-3-42",
              question: "Which option names a recognised pre-retrofit property defect such as rising damp?",
              options: [
"condensation",
"rising damp",
"mould growth",
"penetrating damp",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-43",
              question: "Which option is one of the main stages in a waste management process, namely storage?",
              options: [
"heat loss",
"surveying",
"painting",
"storage",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-44",
              question: "Which issue is PAS 2035 intended to reduce?",
              options: [
"Use of construction drawings",
"Interest in energy efficiency",
"The need for customer advice",
"Inappropriate retrofit measures that create unintended problems",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-45",
              question: "Which of the following is a likely consequence of poor waste practices on site?",
              options: [
"Better segregation",
"Damage to reputation as well as added cost",
"Improved compliance",
"Lower pollution",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-46",
              question: "Which term means the process by which gases in the atmosphere trap heat?",
              options: [
"environmental sustainability",
"global warming",
"climate change",
"greenhouse effect",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-47",
              question: "How is retrofit different from routine maintenance?",
              options: [
"Maintenance always improves energy efficiency",
"Retrofit only happens after a breakdown",
"There is no difference",
"Retrofit aims to improve building performance, while maintenance keeps existing elements in working order",
],
              correctAnswer: 3,
            },
            {
              id: "ret-3-48",
              question: "If waste from retrofit work is mishandled, a likely combined consequence is:",
              options: [
"automatic compliance",
"environmental harm, health risk and added financial cost",
"less need for site supervision",
"greater material efficiency",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-49",
              question: "Which business type may operate within the domestic retrofit industry?",
              options: [
"University department only",
"Sole trader",
"Emergency service only",
"Charity shop volunteer only",
],
              correctAnswer: 1,
            },
            {
              id: "ret-3-50",
              question: "The purpose of PAS 2035 is closely linked to:",
              options: [
"removing installer responsibilities",
"increasing household water use",
"quality and suitability of domestic retrofit work",
"excluding ventilation from design",
],
              correctAnswer: 2,
            },
          ],
        },
        {
          ac: "4.1",
          questions: [
            {
              id: "ret-4-1",
              question: "Heat carried by moving air is mainly described as:",
              options: [
"convection",
"radiation",
"compression",
"conduction",
],
              correctAnswer: 0,
            },
            {
              id: "ret-4-2",
              question: "Upgrading an old home with insulation and improved ventilation is different from maintenance because it:",
              options: [
"avoids all disruption",
"mainly preserves the current condition",
"seeks better performance than the original condition",
"is always legally required",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-3",
              question: "Why was PAS 2035 introduced?",
              options: [
"To replace all housing surveys",
"To improve the quality and consistency of domestic retrofit and reduce poor outcomes",
"To stop the use of ventilation measures",
"To increase demolition rates",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-4",
              question: "A company that upgrades windows, improves heating controls and installs insulation is operating within the:",
              options: [
"demolition sector only",
"domestic retrofit industry",
"house removal industry",
"new road building sector",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-5",
              question: "Which option best reflects the size and scope of domestic retrofit in the UK?",
              options: [
"A niche activity limited to one trade and one measure",
"A market concerned only with repainting homes",
"An activity carried out only by local authorities",
"A developing sector involving many businesses and several types of upgrade to existing homes",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-6",
              question: "Which statement best reflects good retrofit practice regarding ventilation?",
              options: [
"Ventilation is a decorative choice",
"Ventilation should be considered alongside insulation and airtightness measures",
"Ventilation can always be ignored if walls are insulated",
"Ventilation is only relevant in summer",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-7",
              question: "Retrofit in relation to domestic properties most commonly refers to:",
              options: [
"changing a home into a shop",
"carrying out only decorative work",
"improving existing homes to make them perform better",
"building new homes to a higher standard",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-8",
              question: "Which system extracts heat from the outside air for space and/or water heating?",
              options: [
"Domestic wind turbine",
"Internal wall insulation",
"Solar photovoltaic",
"Air source heat pump",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-9",
              question: "Which option is most likely to result from fly-tipping or uncontrolled disposal?",
              options: [
"Lower community concern",
"Environmental damage and clean-up expense",
"Better recycling rates",
"Improved site organisation",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-10",
              question: "Which approach best supports correct waste management?",
              options: [
"Using the maximum number of mixed skips possible",
"Reducing waste where possible, then reusing, recycling or disposing appropriately",
"Assuming every waste type is non-hazardous",
"Ignoring manufacturer guidance",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-11",
              question: "PAS 2035 primarily aims to support:",
              options: [
"routine maintenance plans",
"non-domestic warehouse fit-outs only",
"the demolition of all inefficient homes",
"effective, risk-aware retrofit of existing dwellings",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-12",
              question: "Which term refers to the intended control of unwanted air movement through the building envelope?",
              options: [
"Water ingress",
"Air tightness",
"Air leakage",
"Thermal bypass",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-13",
              question: "After waste is collected from site, which stage may be needed to separate different materials?",
              options: [
"Deforestation",
"Evacuation",
"Sorting/segregation",
"Insulation",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-14",
              question: "A learner summarises PAS 2035 as 'the main process standard behind domestic retrofit'. This is:",
              options: [
"incorrect because it is only a waste standard",
"incorrect because it bans insulation",
"broadly correct",
"incorrect because it only covers new homes",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-15",
              question: "Which example is most clearly a retrofit measure rather than a repair?",
              options: [
"Replacing damaged skirting board",
"Installing external wall insulation",
"Fixing a cracked roof tile",
"Repointing a small area of brickwork after storm damage",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-16",
              question: "Which option names a recognised pre-retrofit property defect such as penetrating damp?",
              options: [
"penetrating damp",
"mould growth",
"rising damp",
"condensation",
],
              correctAnswer: 0,
            },
            {
              id: "ret-4-17",
              question: "Which term means using less energy to achieve the same result?",
              options: [
"global warming",
"environmental sustainability",
"climate change",
"energy efficiency",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-18",
              question: "Good waste management contributes to sustainability because it:",
              options: [
"ignores legal duties",
"reduces avoidable waste and supports better resource use",
"focuses only on appearance",
"encourages disposal of everything to landfill",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-19",
              question: "A measure applied to the external surface of a solid wall to reduce heat loss is:",
              options: [
"internal decoration",
"loft boarding",
"external wall insulation",
"radiator bleeding",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-20",
              question: "Which PAS 2035-related term is best described as 'a planned sequence of future improvements over time rather than all at once'?",
              options: [
"PAS 2035 process",
"medium term improvement plan",
"fabric first",
"risk assessment",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-21",
              question: "Why can waste mismanagement harm the economy?",
              options: [
"Because all waste clean-up is free",
"Because mismanagement increases efficiency",
"Because dealing with pollution, enforcement and lost resources can be costly",
"Because landfill has no associated cost",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-22",
              question: "Which domestic retrofit option uses wind to produce energy?",
              options: [
"Heat recovery brick",
"Loft insulation",
"Solar thermal",
"Domestic wind turbine",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-23",
              question: "Heat moving through a solid building element is mainly described as:",
              options: [
"convection",
"evaporation",
"conduction",
"radiation",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-24",
              question: "How can retrofit support sustainability during installation activities?",
              options: [
"By ignoring material storage",
"By planning work to reduce waste and unnecessary rework",
"By using the least durable product available",
"By replacing working items without reason",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-25",
              question: "Transfer of heat in the form of electromagnetic waves is known as:",
              options: [
"condensation",
"radiation",
"convection",
"conduction",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-26",
              question: "Which term means using resources responsibly so environmental quality can be maintained over the long term?",
              options: [
"climate change",
"environmental sustainability",
"greenhouse effect",
"global warming",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-27",
              question: "Which retrofit practitioner is primarily responsible for assessing the property and gathering information about its condition?",
              options: [
"Retrofit installer",
"Retrofit designer",
"Retrofit evaluator",
"Retrofit assessor",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-28",
              question: "How can waste mismanagement affect health and wellbeing?",
              options: [
"By lowering all stress factors automatically",
"By preventing contamination",
"By guaranteeing healthier indoor air",
"By exposing people to harmful substances, unsafe conditions or poor local environments",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-29",
              question: "Installing underfloor insulation in an occupied flat would usually be classed as:",
              options: [
"non-domestic retrofit",
"domestic retrofit",
"new build construction",
"planned demolition",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-30",
              question: "Domestic retrofit can be sustainable because it may:",
              options: [
"eliminate all waste from construction",
"extend the useful life of existing homes while lowering resource demand in use",
"remove the need for building standards",
"guarantee zero environmental impact",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-31",
              question: "What could happen if a property is retrofitted without properly checking its condition first?",
              options: [
"Ventilation will no longer matter",
"Protected status will be removed",
"The project will always cost less",
"Defects may worsen or undermine the effectiveness of the measures",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-32",
              question: "Producer responsibility is concerned with:",
              options: [
"repairing wall ties",
"measuring indoor humidity",
"setting thermostat schedules",
"responsibility linked to products and materials placed on the market",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-33",
              question: "Which option is one of the main stages in a waste management process, namely recycling?",
              options: [
"heat loss",
"recycling",
"painting",
"surveying",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-34",
              question: "Which roof type may receive insulation as part of domestic retrofit?",
              options: [
"Garden patios only",
"Pitched roofs",
"Driveways only",
"Boundary walls only",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-35",
              question: "Why is it important to establish the condition of a property before retrofit work begins?",
              options: [
"To identify defects and avoid installing measures over existing problems",
"To ensure every home gets identical measures",
"To delay the project without reason",
"To remove the need for design",
],
              correctAnswer: 0,
            },
            {
              id: "ret-4-36",
              question: "A home becomes very airtight after work, but no suitable ventilation is provided. Which problem is most likely?",
              options: [
"Moisture-related issues and poor air quality",
"Reduced need for heating controls",
"Improved waste segregation",
"Instant structural strengthening",
],
              correctAnswer: 0,
            },
            {
              id: "ret-4-37",
              question: "Moisture drawn up from the ground through walls is known as:",
              options: [
"thermal bridging",
"solar gain",
"condensation",
"rising damp",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-38",
              question: "Which statement best reflects the purpose of PAS 2035?",
              options: [
"It exists only to promote one insulation product",
"It applies only after the installation is complete",
"It helps ensure retrofit measures are assessed, designed and managed properly",
"It removes the need for practitioner roles",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-39",
              question: "Who is most likely to review completed work and outcomes after installation?",
              options: [
"Retrofit installer",
"Retrofit evaluator",
"Retrofit assessor",
"Retrofit advisor",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-40",
              question: "Which statement about retrofit is correct?",
              options: [
"Non-domestic retrofit never involves insulation",
"Non-domestic retrofit can include offices, schools and shops",
"Domestic retrofit only applies to listed buildings",
"Domestic retrofit means building an extension",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-41",
              question: "Upgrading heating and hot water systems and controls may form part of:",
              options: [
"waste segregation only",
"protected status assessment only",
"surface cleaning only",
"a domestic retrofit package",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-42",
              question: "Correct waste management can support the economy by:",
              options: [
"making construction less efficient",
"reducing clean-up costs and helping recover value from materials",
"increasing the need for fly-tipping removal",
"guaranteeing every project runs late",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-43",
              question: "Which statement best links retrofit and sustainability?",
              options: [
"Sustainability means avoiding insulation",
"Retrofitting existing homes can reduce operational energy demand and support better use of resources",
"Retrofitting exists only to improve kerb appeal",
"Sustainability is only about transport, not buildings",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-44",
              question: "PAS 2035 is best described as:",
              options: [
"an overarching standard for the domestic retrofit process",
"a waste transfer note",
"a contract for new-build housing",
"a document about office design only",
],
              correctAnswer: 0,
            },
            {
              id: "ret-4-45",
              question: "Why might renewable technologies be considered in domestic retrofit?",
              options: [
"They make ventilation unnecessary",
"They can help improve energy performance using lower-carbon energy sources",
"They guarantee zero running costs",
"They replace the need to assess the building fabric",
],
              correctAnswer: 1,
            },
            {
              id: "ret-4-46",
              question: "Recovering value from waste by converting it into useful output is most closely linked with:",
              options: [
"risk assessment",
"routine maintenance",
"landfill only",
"use as a source of energy or resources",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-47",
              question: "What is meant by a 'fabric first' approach?",
              options: [
"Choosing the cheapest measure available",
"Focusing only on room decoration",
"Starting with improvements to the building envelope to reduce heat loss",
"Installing renewable technologies before checking insulation",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-48",
              question: "Which option is a recognised waste management regulation area in the UK, for example landfill?",
              options: [
"decorative finishes",
"roof pitch",
"window orientation",
"landfill",
],
              correctAnswer: 3,
            },
            {
              id: "ret-4-49",
              question: "Which outcome is commonly linked with well-designed domestic retrofit?",
              options: [
"Loss of indoor air quality by default",
"Higher maintenance due to poor workmanship",
"Improved thermal comfort",
"Permanent overheating in all seasons",
],
              correctAnswer: 2,
            },
            {
              id: "ret-4-50",
              question: "What is a protected building likely to require before certain retrofit changes are made?",
              options: [
"No specialist input",
"No assessment of existing fabric",
"Careful consideration of heritage restrictions and permissions",
"Immediate demolition",
],
              correctAnswer: 2,
            },
          ],
        },
    ],
  },
};
