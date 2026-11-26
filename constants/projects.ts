export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  video?: string;
  stills: string[];
  description: string;
}

export const sampleProjects: Project[] = [
  {
    slug: "alpine-velocity",
    title: "Alpine Velocity",
    category: "Commercial / Drohne",
    year: "2026",
    image: "/images/alpine-velocity-drone.jpg",
    video: "/images/Drone.mov",
    stills: [
      "/images/swiss-alps-drone.jpg",
      "/images/49f1d39f-728f-41fa-90f9-ef38f9d39bd4.png",
      "/images/22188934-f632-446e-94cf-52e31996e777.avif",
    ],
    description: "Dynamische Drohnenaufnahmen und cineastische Verfolgungsfahrten in den Schweizer Alpen.",
  },
  {
    slug: "urban-pulse",
    title: "Urban Pulse",
    category: "Imagefilm / Commercial",
    year: "2026",
    image: "/images/DSC01379.JPG",
    video: "/images/Car.mov",
    stills: [
      "/images/DSC01378.JPG",
      "/images/DSC01379.JPG",
      "/images/DSC01541.JPG",
      "/images/20260313_171129902_iOS.JPG",
      "/images/20260313_171253340_iOS.JPG",
      "/images/DSC01549.JPG",
    ],
    description: "Emotionale Markengeschichte mit Fokus auf modernste Sony FX3 Optik, kraftvolle Automobilaufnahmen und rhythmisches Editing.",
  },
  {
    slug: "drei-stimmen",
    title: "Drei Stimmen",
    category: "Event / Live-Konzert",
    year: "2026",
    image: "/images/drei-stimmen-auf-der-buehne.png",
    stills: [
      "/images/drei-stimmen-auf-der-buehne.png",
      "/images/cinematic-flames.jpg",
    ],
    description: "Atmosphärische Live-Konzertaufnahmen und emotionale Bühnen-Momente mit packendem Sounddesign und cineastischem Bühnenlicht.",
  },
  {
    slug: "silent-horizons",
    title: "Silent Horizons",
    category: "Aerial Cinematography",
    year: "2026",
    image: "/images/1.png00086400.jpg",
    stills: [
      "/images/1.png00086401.jpg",
      "/images/17e29a2e-c268-4e0a-bc53-198f3f30f071.avif",
    ],
    description: "Majestätische Luftaufnahmen bei Sonnenaufgang über den Bergketten von Appenzell.",
  },
  {
    slug: "craft-and-passion",
    title: "Craft & Passion",
    category: "Dokumentarfilm",
    year: "2026",
    image: "/images/2.png00086400.jpg",
    stills: [
      "/images/3.png00086400.jpg",
      "/images/4.png00086400.jpg",
    ],
    description: "Hinter den Kulissen: Ein authentischer Einblick in Handwerk, Präzision und filmische Leidenschaft.",
  },
];
