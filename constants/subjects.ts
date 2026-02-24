export type Topic = {
  id: string;
  title: string;
  questionCount: number;
  icon: string;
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
    description: "",
    topics: [
      { id: "health-safety", title: "Health & Safety on Site", questionCount: 12, icon: "shield-checkmark-outline" },
      { id: "ppe", title: "Personal Protective Equipment", questionCount: 10, icon: "glasses-outline" },
      { id: "manual-handling", title: "Manual Handling", questionCount: 8, icon: "barbell-outline" },
      { id: "working-heights", title: "Working at Heights", questionCount: 10, icon: "trending-up-outline" },
      { id: "fire-safety", title: "Fire Safety", questionCount: 8, icon: "flame-outline" },
      { id: "regulations", title: "Building Regulations", questionCount: 12, icon: "document-text-outline" },
      { id: "tools", title: "Tools & Equipment", questionCount: 10, icon: "construct-outline" },
      { id: "environment", title: "Environmental Awareness", questionCount: 6, icon: "leaf-outline" },
    ],
  },
  {
    id: "first-aid",
    name: "First Aid",
    icon: "medkit-outline",
    iconSet: "ion",
    color: "#2CB67D",
    lightColor: "#E6FAF4",
    description: "",
    topics: [
      { id: "cpr", title: "CPR & Defibrillation", questionCount: 12, icon: "heart-outline" },
      { id: "bleeding", title: "Bleeding & Wound Care", questionCount: 10, icon: "bandage-outline" },
      { id: "choking", title: "Choking & Airway Obstruction", questionCount: 8, icon: "medical-outline" },
      { id: "burns", title: "Burns & Scalds", questionCount: 8, icon: "flame-outline" },
      { id: "fractures", title: "Fractures & Sprains", questionCount: 10, icon: "body-outline" },
      { id: "shock", title: "Shock & Anaphylaxis", questionCount: 10, icon: "pulse-outline" },
      { id: "stroke", title: "Stroke & Heart Attack", questionCount: 10, icon: "fitness-outline" },
      { id: "unconscious", title: "Unconsciousness & Recovery", questionCount: 8, icon: "moon-outline" },
    ],
  },
];
