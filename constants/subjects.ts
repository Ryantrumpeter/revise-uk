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
      { id: "efaw", title: "Level 3 Award in Emergency First Aid at Work (EFAW)", questionCount: 0, icon: "flash-outline" },
      { id: "faw", title: "Level 3 Award in First Aid at Work (FAW)", questionCount: 0, icon: "medkit-outline" },
      { id: "faw-requalification", title: "Level 3 Award in First Aid at Work (Requalification)", questionCount: 0, icon: "refresh-outline" },
      { id: "pfa", title: "Level 3 Award in Paediatric First Aid (PFA)", questionCount: 0, icon: "happy-outline" },
      { id: "epfa", title: "Level 3 Award in Emergency Paediatric First Aid (EPFA)", questionCount: 0, icon: "alert-circle-outline" },
      { id: "activity", title: "Level 3 Award in Activity First Aid", questionCount: 0, icon: "bicycle-outline" },
      { id: "outdoor", title: "Level 3 Award in Outdoor First Aid", questionCount: 0, icon: "compass-outline" },
      { id: "forestry", title: "Level 3 Award in Forestry First Aid", questionCount: 0, icon: "leaf-outline" },
    ],
  },
];
