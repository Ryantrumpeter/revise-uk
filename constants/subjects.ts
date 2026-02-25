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
      { id: "regulations", title: "Building Regulations", questionCount: 20, icon: "document-text-outline" },
      { id: "environment", title: "Environmental Awareness", questionCount: 20, icon: "leaf-outline" },
      { id: "fire-safety", title: "Fire Safety", questionCount: 20, icon: "flame-outline" },
      { id: "health-safety", title: "Health & Safety on Site", questionCount: 20, icon: "shield-checkmark-outline" },
      { id: "manual-handling", title: "Manual Handling", questionCount: 20, icon: "barbell-outline" },
      { id: "ppe", title: "Personal Protective Equipment", questionCount: 20, icon: "glasses-outline" },
      { id: "tools", title: "Tools & Equipment", questionCount: 20, icon: "construct-outline" },
      { id: "working-heights", title: "Working at Heights", questionCount: 20, icon: "trending-up-outline" },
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
      { id: "efaw", title: "Level 3 Award in Emergency First Aid at Work (EFAW)", questionCount: 80, icon: "flash-outline" },
      { id: "epfa", title: "Level 3 Award in Emergency Paediatric First Aid (EPFA)", questionCount: 80, icon: "alert-circle-outline" },
      { id: "faw", title: "Level 3 Award in First Aid at Work (FAW)", questionCount: 160, icon: "medkit-outline" },
      { id: "pfa", title: "Level 3 Award in Paediatric First Aid (PFA)", questionCount: 158, icon: "happy-outline" },
    ],
  },
];
