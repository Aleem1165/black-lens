export interface ProjectMeta {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  video?: string;
  stills: string[];
  description: string;
  meta: ProjectMeta[];
  storyParagraphs: string[];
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
      "/images/alpine-velocity-drone.jpg",
      "/images/swiss-alps-drone.jpg",
      "/images/4.png00086400.jpg",
      "/images/22188934-f632-446e-94cf-52e31996e777.avif",
    ],
    description:
      "Dynamische FPV-Drohnenaufnahmen entlang kurvenreicher Strassen in den Schweizer Alpen.",
    meta: [
      { label: "KUNDE", value: "PRIVATAUFNAHME" },
      { label: "KAMERA", value: "INTEGRIERTE DJI FPV KAMERA" },
      { label: "DROHNE", value: "DJI FPV" },
      { label: "COLOR", value: "CUSTOM LUT" },
    ],
    storyParagraphs: [
      "Dynamische FPV-Drohnenaufnahmen entlang kurvenreicher Strassen in den Schweizer Alpen.",
      "Ziel dieses privaten Filmprojekts war es, die Landschaft aus einer dynamischen Perspektive einzufangen und durch präzise Flugmanöver ein intensives, cineastisches Erlebnis zu schaffen.",
      "Die Aufnahmen entstanden ausschliesslich mit der DJI FPV und ihrer integrierten Kamera. Durch bodennahe Flugsequenzen, fliessende Bewegungen und ein individuell angepasstes Color Grading wurde eine atmosphärische Bildsprache geschaffen.",
    ],
  },
  {
    slug: "automotive-cinematics",
    title: "Automotive Cinematics",
    category: "AUTOMOTIVE / CINEMATIC",
    year: "2026",
    image: "/images/DSC01379.JPG",
    video: "/images/Car.mov",
    stills: [
      "/images/DSC01378.JPG",
      "/images/DSC01379.JPG",
      "/images/DSC01541.JPG",
      "/images/20260313_171129902_iOS.JPG",
      "/images/20260313_171253340_iOS.JPG",
      "/images/2.png00086400.jpg",
      "/images/DSC01549.JPG",
      "/images/urban-pulse-car.jpg",
    ],
    description:
      "Cineastische Fahrzeugaufnahmen eines BMW E46 328i mit Fokus auf Design, Charakter und dynamische Kamerabewegungen.",
    meta: [
      { label: "KUNDE", value: "DAVID" },
      { label: "KAMERA", value: "SONY FX3" },
      { label: "GIMBAL", value: "DJI RS4 PRO" },
      { label: "FAHRZEUG", value: "BMW E46 328i" },
    ],
    storyParagraphs: [
      "Cineastische Fahrzeugaufnahmen eines BMW E46 328i mit Fokus auf Design, Charakter und dynamische Kamerabewegungen.",
      "Ziel dieses Projekts war es, die markanten Linien und die sportliche Ausstrahlung des Fahrzeugs durch eine atmosphärische Bildsprache hervorzuheben.",
      "Die Aufnahmen entstanden mit der Sony FX3 in Kombination mit dem DJI RS4 Pro Gimbal. Durch fliessende Kamerabewegungen, gezielte Perspektiven und ein individuell abgestimmtes Color Grading wurde der BMW E46 328i eindrucksvoll in Szene gesetzt.",
    ],
  },
  {
    slug: "on-stage",
    title: "On Stage",
    category: "EVENT / LIVE PERFORMANCE",
    year: "2026",
    image: "/images/drei-stimmen-auf-der-buehne.png",
    stills: [
      "/images/drei-stimmen-auf-der-buehne.png",
      "/images/DSC06467.JPG",
      "/images/cinematic-flames.jpg",
      "/images/3.png00086400.jpg",
      "/images/407b3e5e-c98e-4357-b27b-da9407fcea09.avif",
    ],
    description:
      "Cineastische Aufnahmen einer Live-Performance mit Fokus auf die Künstler JMS, BNYA und KOSTA, die Atmosphäre und die Energie auf der Bühne.",
    meta: [
      { label: "KUNDE", value: "JMS, BNYA, KOSTA" },
      { label: "KAMERA", value: "SONY FX3" },
      { label: "GIMBAL", value: "DJI RS4 PRO" },
    ],
    storyParagraphs: [
      "Cineastische Aufnahmen einer Live-Performance mit Fokus auf die Künstler JMS, BNYA und KOSTA, die Atmosphäre und die Energie auf der Bühne.",
      "Ziel dieses Projekts war es, die Dynamik des Auftritts, die Emotionen der Künstler und die besondere Stimmung des Events authentisch einzufangen.",
      "Die Aufnahmen entstanden mit der Sony FX3 in Kombination mit dem DJI RS4 Pro Gimbal. Durch dynamische Kamerabewegungen, abwechslungsreiche Perspektiven und ein atmosphärisches Color Grading wurde die Energie der Live-Performance filmisch in Szene gesetzt.",
    ],
  },
  {
    slug: "music-videos",
    title: "Music Videos",
    category: "MUSIC VIDEO / CINEMATIC",
    year: "2026",
    image: "/images/cinematic-flames.jpg",
    stills: [
      "/images/cinematic-flames.jpg",
      "/images/3.png00086400.jpg",
      "/images/DSC06467.JPG",
      "/images/49f1d39f-728f-41fa-90f9-ef38f9d39bd4.png",
      "/images/1.png00086400.jpg",
    ],
    description:
      "Cineastische Musikvideo-Produktion mit Fokus auf visuelle Ästhetik, Atmosphäre und die künstlerische Inszenierung von KOSTA.",
    meta: [
      { label: "KUNDE", value: "KOSTA" },
      { label: "KAMERA", value: "SONY FX3" },
      { label: "GIMBAL", value: "DJI RS4 PRO" },
    ],
    storyParagraphs: [
      "Cineastische Musikvideo-Produktion mit Fokus auf visuelle Ästhetik, Atmosphäre und die künstlerische Inszenierung von KOSTA.",
      "Ziel dieses Projekts war es, Musik und bewegte Bilder zu einer ausdrucksvollen visuellen Geschichte zu verbinden. Durch gezielte Kameraperspektiven, dynamische Bewegungen und einen individuellen Filmlook wird die Stimmung der Musik visuell unterstrichen.",
      "Die Aufnahmen entstanden mit der Sony FX3 in Kombination mit dem DJI RS4 Pro Gimbal. Durch fliessende Kamerabewegungen, kreative Bildkompositionen und ein abgestimmtes Color Grading entstand eine atmosphärische Musikvideo-Produktion.",
    ],
  },
];
