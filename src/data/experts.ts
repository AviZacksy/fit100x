export const experts = [
  {
    id: "rahul-k",
    name: "Rahul K.",
    type: "gym" as const,
    specialty: "Strength & hypertrophy",
    tagline: "8+ years · Form-focused programming",
    bio: "Competitive powerlifter turned coach. Custom plans, lift technique breakdowns, and sustainable progress.",
  },
  {
    id: "priya-m",
    name: "Priya M.",
    type: "gym" as const,
    specialty: "Nutrition & lifting",
    tagline: "Certified nutritionist · Training combos",
    bio: "Diet and training that work together. Meal planning, macros, and gym programming for fat loss and muscle gain.",
  },
  {
    id: "vikram-s",
    name: "Vikram S.",
    type: "calisthenics" as const,
    specialty: "Calisthenics & mobility",
    tagline: "Handstands, pull-ups, progressions",
    bio: "From first push-up to planche progressions. Bodyweight strength and mobility for long-term health.",
  },
  {
    id: "ananya-r",
    name: "Ananya R.",
    type: "calisthenics" as const,
    specialty: "Bodyweight & rings",
    tagline: "5+ years · Beginners to advanced",
    bio: "Rings, progressions, and clean form. Special focus on pull-ups, dips, and building a solid base.",
  },
];

export const gymExperts = experts.filter((e) => e.type === "gym");
export const calisthenicsExperts = experts.filter((e) => e.type === "calisthenics");
