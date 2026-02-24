export type Topic = {
  id: string;
  title: string;
  questionCount: number;
};

export type Subject = {
  id: string;
  name: string;
  icon: string;
  iconSet: "ion" | "mci";
  color: string;
  lightColor: string;
  description: string;
  topics: Topic[];
};

export const SUBJECTS: Subject[] = [
  {
    id: "construction",
    name: "Construction",
    icon: "hard-hat",
    iconSet: "mci",
    color: "#2A6FDB",
    lightColor: "#EBF2FF",
    description: "Core knowledge for construction site safety, regulations and trade skills.",
    topics: [
      { id: "health-safety", title: "Health & Safety on Site", questionCount: 12 },
      { id: "ppe", title: "Personal Protective Equipment", questionCount: 10 },
      { id: "manual-handling", title: "Manual Handling", questionCount: 8 },
      { id: "working-heights", title: "Working at Heights", questionCount: 10 },
      { id: "fire-safety", title: "Fire Safety", questionCount: 8 },
      { id: "regulations", title: "Building Regulations", questionCount: 12 },
      { id: "tools", title: "Tools & Equipment", questionCount: 10 },
      { id: "environment", title: "Environmental Awareness", questionCount: 6 },
    ],
  },
  {
    id: "first-aid",
    name: "First Aid",
    icon: "medkit-outline",
    iconSet: "ion",
    color: "#2CB67D",
    lightColor: "#E6FAF4",
    description: "Essential first aid skills and procedures for workplace and everyday emergencies.",
    topics: [
      { id: "cpr", title: "CPR & Defibrillation", questionCount: 12 },
      { id: "bleeding", title: "Bleeding & Wound Care", questionCount: 10 },
      { id: "choking", title: "Choking & Airway Obstruction", questionCount: 8 },
      { id: "burns", title: "Burns & Scalds", questionCount: 8 },
      { id: "fractures", title: "Fractures & Sprains", questionCount: 10 },
      { id: "shock", title: "Shock & Anaphylaxis", questionCount: 10 },
      { id: "stroke", title: "Stroke & Heart Attack", questionCount: 10 },
      { id: "unconscious", title: "Unconsciousness & Recovery", questionCount: 8 },
    ],
  },
];
