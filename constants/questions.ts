export type Question = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
};

export type QuestionBank = {
  [subjectId: string]: {
    [topicId: string]: Question[];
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

export function getShuffledQuestions(subjectId: string, topicId: string): Question[] {
  const questions = QUESTION_BANK[subjectId]?.[topicId];
  if (!questions) return [];
  return shuffleArray(questions.map((q) => ({
    ...q,
    options: [...q.options],
  })));
}

export const QUESTION_BANK: QuestionBank = {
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
  },
};
