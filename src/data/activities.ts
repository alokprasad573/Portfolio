export interface HackathonActivityItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  event: string;
  venue: string;
  date: string;
  stack: string[];
  highlights: string[];
}

export interface ExtracurricularItem {
  id: string;
  indexLabel: string;
  title: string;
  organization: string;
  duration: string;
  category: string;
  description: string;
  featuredAward?: boolean;
}

export const HACKATHON_ACTIVITIES: HackathonActivityItem[] = [
  {
    id: "roadwatch-ai",
    indexLabel: "01",
    title: "RoadWatch-AI",
    subtitle: "Pothole Detection and Mapping Application",
    event: "Hackbyte 4.0 Hackathon",
    venue: "IIITDM, Jabalpur",
    date: "April 2026",
    stack: [
      "Python",
      "YOLO v11",
      "Flask",
      "MongoDB",
      "Plotly Dash",
      "GPS",
      "Google Maps API",
    ],
    highlights: [
      "Implemented GPS geotagging and Google Maps Reverse Geocoding to enrich detected potholes with geographic coordinates and address details.",
      "Integrated Flask REST APIs with MongoDB and a Plotly Dash dashboard to store, report, and visualize road hazards by location and severity.",
    ],
  },
];

export const EXTRACURRICULAR_ACTIVITIES: ExtracurricularItem[] = [
  {
    id: "rungta-arts-gallery",
    indexLabel: "01",
    title: "Core Member",
    organization: "Rungta Arts Gallery",
    duration: "Sep 2025 – Present",
    category: "Leadership & Operations",
    description:
      "Coordinated campus events, logistics, and student collaborations.",
  },
  {
    id: "infinity-coders",
    indexLabel: "02",
    title: "Club Member",
    organization: "Infinity Coders",
    duration: "Sep 2023 – Jun 2024",
    category: "Technical Club",
    description:
      "Participated in coding sessions, algorithmic problem-solving, and peer reviews.",
  },
  {
    id: "competitive-debugging",
    indexLabel: "03",
    title: "2nd Place",
    organization: "Competitive Debugging Competition",
    duration: "Recognition",
    category: "Award",
    description:
      "Identified and resolved logic and runtime errors under timed conditions.",
    featuredAward: true,
  },
];
