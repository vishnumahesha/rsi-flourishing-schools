/**
 * Intervention library — placeholder data.
 *
 * Shape and the eight RSI-curated samples are lifted from the reference
 * project's seed (scripts/seed-intervention-library.ts). The `evidenceBasis`
 * text is carried over verbatim and is treated everywhere in the UI as SAMPLE /
 * EXAMPLE content — it is not independently verified here. One educator-created
 * example is added to show provenance variety. No real school or person names.
 */
import { MEASURE_LABELS } from "@/lib/content/wellbeing";

export type Provenance = "rsi_curated" | "educator_created";

export type InterventionCategory =
  | "social_relationships"
  | "character_skill_programs"
  | "physical_activity"
  | "meaning_purpose"
  | "music_arts"
  | "service_learning"
  | "playfulness_humour"
  | "connecting_with_nature";

export const CATEGORY_LABELS: Record<InterventionCategory, string> = {
  social_relationships: "Social relationships",
  character_skill_programs: "Character skill programs",
  physical_activity: "Physical activity",
  meaning_purpose: "Meaning & purpose",
  music_arts: "Music & arts",
  service_learning: "Service learning",
  playfulness_humour: "Playfulness & humour",
  connecting_with_nature: "Connecting with nature",
};

export interface Intervention {
  id: string;
  title: string;
  description: string;
  category: InterventionCategory;
  flourishingDomains: string[]; // keys shared with the wellbeing survey vocab
  communityDomains: string[];
  viaStrengths: string[];
  gradeLevels: string;
  materials: string;
  estimatedTime: string;
  provenance: Provenance;
  sourceName: string | null;
  evidenceBasis: string; // SAMPLE / example — labeled as such in the UI
  preferred: boolean; // school-wide "preferred" flag (initial demo state)
}

/** "close_social_relationships" -> "Close social relationships" (fallback labeller). */
export function humanizeKey(key: string): string {
  return MEASURE_LABELS[key] ?? key.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export const sampleInterventions: Intervention[] = [
  {
    id: "iv-gratitude",
    title: "Daily gratitude practice",
    description:
      "Five minutes at the start of class. Each student writes one thing they're grateful for. Share aloud once per week. Builds positive affect and connects students through small daily noticings.",
    category: "character_skill_programs",
    flourishingDomains: ["happiness_life_satisfaction", "character_virtue"],
    communityDomains: ["relationships_trust"],
    viaStrengths: ["gratitude", "hope"],
    gradeLevels: "K-12",
    materials: "Journal or index card per student",
    estimatedTime: "5 min/day",
    provenance: "rsi_curated",
    sourceName: "RSI curated",
    evidenceBasis:
      "Emmons & McCullough (2003) — gratitude interventions consistently improve life satisfaction in classroom RCTs.",
    preferred: true,
  },
  {
    id: "iv-tutor-circles",
    title: "Tutor circles",
    description:
      "Mixed-grade small groups of 6-8 students who meet weekly for 30 minutes with a teacher mentor. Discuss school life, name problems, share wins. Builds belonging and cross-grade relationships.",
    category: "social_relationships",
    flourishingDomains: ["close_social_relationships", "happiness_life_satisfaction"],
    communityDomains: ["belonging_satisfaction", "relationships_trust"],
    viaStrengths: ["love", "social_intelligence", "fairness"],
    gradeLevels: "6-12",
    materials: "Quiet meeting space; teacher discussion prompts",
    estimatedTime: "30 min/week",
    provenance: "rsi_curated",
    sourceName: "RSI curated",
    evidenceBasis: "RSI consulting reports (UK partner schools, 2023-2024).",
    preferred: false,
  },
  {
    id: "iv-outdoor",
    title: "Outdoor classroom session",
    description:
      "Move one regularly-scheduled lesson outdoors per week. Use a green space if available. Reduces stress; improves engagement and connection with nature; supports physical health.",
    category: "connecting_with_nature",
    flourishingDomains: ["mental_physical_health", "happiness_life_satisfaction"],
    communityDomains: ["belonging_satisfaction"],
    viaStrengths: ["curiosity", "appreciation_of_beauty"],
    gradeLevels: "K-12",
    materials: "Access to outdoor space; lightweight teaching kit",
    estimatedTime: "1 lesson/week",
    provenance: "rsi_curated",
    sourceName: "RSI curated",
    evidenceBasis:
      "Multiple reviews (e.g., Kuo et al., 2019) link outdoor learning with improved attention, mood, and wellbeing.",
    preferred: true,
  },
  {
    id: "iv-kindness",
    title: "Acts of kindness chain",
    description:
      "Each week, each student commits to one anonymous act of kindness for a peer. Class notices and celebrates kindnesses received. Boosts community belonging and character.",
    category: "character_skill_programs",
    flourishingDomains: ["close_social_relationships", "character_virtue"],
    communityDomains: ["relationships_trust", "belonging_satisfaction"],
    viaStrengths: ["kindness", "love", "social_intelligence"],
    gradeLevels: "3-12",
    materials: "Class display board for celebrating kindnesses",
    estimatedTime: "10 min/week",
    provenance: "rsi_curated",
    sourceName: "RSI curated",
    evidenceBasis: "Layous et al. (2012) — kindness interventions improve peer acceptance among adolescents.",
    preferred: false,
  },
  {
    id: "iv-service",
    title: "Volunteer service unit",
    description:
      "Integrate a service-learning project into a single curriculum unit per semester. Students identify a local need, plan a response, deliver, and reflect. Connects classroom to community.",
    category: "service_learning",
    flourishingDomains: ["meaning_purpose", "character_virtue"],
    communityDomains: ["shared_purpose_contribution"],
    viaStrengths: ["leadership", "teamwork", "perseverance"],
    gradeLevels: "6-12",
    materials: "Project planning template; community partner relationship",
    estimatedTime: "4-6 weeks",
    provenance: "rsi_curated",
    sourceName: "RSI curated",
    evidenceBasis:
      "Celio et al. (2011) meta-analysis: service learning improves social skills, academic outcomes, and attitudes toward school.",
    preferred: false,
  },
  {
    id: "iv-strengths",
    title: "Strengths spotlight",
    description:
      "Once per month, focus on one VIA character strength. Students reflect on how they used it during the month. Teachers model and notice it explicitly in class.",
    category: "character_skill_programs",
    flourishingDomains: ["character_virtue", "meaning_purpose"],
    communityDomains: ["belonging_satisfaction"],
    viaStrengths: ["gratitude", "hope", "humor", "perseverance"],
    gradeLevels: "K-12",
    materials: "VIA strengths poster set; reflection prompts",
    estimatedTime: "20 min/month",
    provenance: "rsi_curated",
    sourceName: "RSI curated",
    evidenceBasis: "Seligman et al. (2009) — character strengths interventions improve life satisfaction.",
    preferred: false,
  },
  {
    id: "iv-movement",
    title: "Morning movement breaks",
    description:
      "Start each morning with 5-10 minutes of led movement: stretching, simple dance, or a short walk. Sets a positive tone; supports mental health and physical activity.",
    category: "physical_activity",
    flourishingDomains: ["mental_physical_health", "happiness_life_satisfaction"],
    communityDomains: ["relationships_trust"],
    viaStrengths: ["zest"],
    gradeLevels: "K-12",
    materials: "Playlist; simple instructional cards",
    estimatedTime: "5-10 min/day",
    provenance: "rsi_curated",
    sourceName: "RSI curated",
    evidenceBasis: "Multiple studies link short movement breaks with improved mood and on-task behavior.",
    preferred: false,
  },
  {
    id: "iv-choir",
    title: "Choir or band participation",
    description:
      "Encourage participation in a school choir or band. Group music-making builds belonging, mental health, and cross-grade connection.",
    category: "music_arts",
    flourishingDomains: ["happiness_life_satisfaction", "close_social_relationships"],
    communityDomains: ["belonging_satisfaction", "shared_purpose_contribution"],
    viaStrengths: ["teamwork", "appreciation_of_beauty"],
    gradeLevels: "3-12",
    materials: "Music programme; rehearsal space",
    estimatedTime: "1-2 hours/week",
    provenance: "rsi_curated",
    sourceName: "RSI curated",
    evidenceBasis: "RSI partner school studies (Sevenoaks, 2023) report relationship and belonging gains.",
    preferred: false,
  },
  {
    id: "iv-boardgames",
    title: "Lunchtime board-game club",
    description:
      "An optional weekly lunchtime club where students play cooperative board games. A low-stakes way to build cross-grade friendships and give quieter students a place to belong.",
    category: "playfulness_humour",
    flourishingDomains: ["close_social_relationships", "happiness_life_satisfaction"],
    communityDomains: ["belonging_satisfaction"],
    viaStrengths: ["humor", "teamwork"],
    gradeLevels: "6-9",
    materials: "A set of cooperative board games; a room at lunch",
    estimatedTime: "2 lunchtimes/week",
    provenance: "educator_created",
    sourceName: null,
    evidenceBasis: "Created by a teacher at Sample School — shared as an example, not independently evaluated.",
    preferred: false,
  },
];
