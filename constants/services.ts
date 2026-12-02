export interface ServiceItem {
  id: string;
  number: string;
  icon: string;
  title: string;
  subtitle: string;
  descriptions: string[];
  features: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "filmproduktion",
    number: "01",
    icon: "/images/Herunterladen-1.svg",
    title: "FILMPRODUKTION",
    subtitle: "Kreative Kameraführung, Bildgestaltung & Storytelling",
    descriptions: [
      "Wir realisieren hochwertige Werbefilme, Imagefilme, Musikvideos und kreative Filmprojekte mit professioneller Kameratechnik.",
      "Im Mittelpunkt steht die Sony FX3 Cinema Line, kombiniert mit dem DJI RS4 Pro Gimbal für präzise und fliessende Kamerabewegungen. Das DJI Mic 2 ermöglicht hochwertige Tonaufnahmen, während verschiedene ND-Filter eine kontrollierte Belichtung und einen cineastischen Look unterstützen.",
      "Für längere Drehtage stehen zusätzliche Akkus von SmallRig sowie eine mobile Powerstation mit 230-V-Steckdose zur Verfügung. Dadurch können Kamera und Zubehör auch bei längeren Produktionen zuverlässig mit Energie versorgt werden.",
      "Schnelle Speichermedien, darunter eine Sony TOUGH Speicherkarte mit 500 GB Speicherkapazität, ergänzen die technische Ausstattung und ermöglichen einen effizienten Produktionsablauf.",
    ],
    features: [
      "Konzept & Storyboarding",
      "Kameraführung mit Sony FX3",
      "Gimbal & Dynamische Kamerafahrten",
      "Cineastisches Licht & professioneller Ton",
    ],
  },
  {
    id: "drohnenaufnahmen",
    number: "02",
    icon: "/images/Herunterladen-2.svg",
    title: "AERIAL CINEMATOGRAPHY",
    subtitle: "Drohnenaufnahmen & Dynamische Luftperspektiven",
    descriptions: [
      "Wir eröffnen neue Perspektiven und setzen Landschaften, Fahrzeuge, Architektur und besondere Momente aus der Luft eindrucksvoll in Szene. Dabei kombinieren wir klassische Luftbildfotografie mit der Geschwindigkeit und Dynamik moderner FPV-Drohnen.",
      "Für hochwertige Luftaufnahmen setzen wir die DJI Mavic Air 2 ein. Mit einer Auflösung von 4K bei bis zu 60 Bildern pro Sekunde ermöglicht sie detailreiche, ruhige und cineastische Aufnahmen aus unterschiedlichsten Perspektiven.",
      "Wenn Geschwindigkeit und Action gefragt sind, kommen unsere DJI FPV sowie individuell entwickelte und aufgebaute FPV-Drohnen zum Einsatz. Mit technischen Spitzengeschwindigkeiten von bis zu 160 km/h ermöglichen diese Systeme beeindruckende Flugmanöver, dynamische Fahrzeugverfolgungen und spektakuläre Perspektiven knapp über dem Boden.",
      "Unser Ziel ist es, jede Aufnahme mit kreativer Bildgestaltung, präziser Kameraführung und einem einzigartigen visuellen Stil umzusetzen.",
      "Auch in Zukunft möchten wir unsere Möglichkeiten weiter ausbauen. Geplant ist der Einsatz zusätzlicher professioneller Drohnensysteme, beispielsweise aus der DJI Inspire Serie, um noch anspruchsvollere Filmproduktionen realisieren zu können.",
    ],
    features: [
      "4K / Ultra-HD Luftaufnahmen",
      "Fahrzeug- & Landschaftsverfolgung",
      "Architektur- & Naturüberflüge",
      "Zertifizierte Drohnenpiloten (CH/EU)",
    ],
  },
  {
    id: "schnitt-color",
    number: "03",
    icon: "/images/Herunterladen-3.svg",
    title: "SCHNITT & COLORGRADING",
    subtitle: "Rhythmus, Sounddesign & Bildsprache",
    descriptions: [
      "In der Postproduktion verwandeln wir Rohmaterial in eindrucksvolle Filme. Durch präzisen Videoschnitt, professionelles Colorgrading, abgestimmtes Sounddesign und kreative Effekte schaffen wir ein hochwertiges visuelles Erlebnis.",
      "Für die Bearbeitung setzen wir auf leistungsstarke High-End-Workstations mit modernen Prozessoren, grosszügigem Arbeitsspeicher und leistungsfähigen Grafikkarten. Dadurch können wir auch hochauflösendes 4K-Videomaterial, komplexe Farbkorrekturen und anspruchsvolle Videoprojekte effizient bearbeiten.",
      "Unsere Infrastruktur wird durch einen eigenen internen Speicherserver ergänzt, der eine zentrale Verwaltung und zuverlässige Organisation grosser Videodateien ermöglicht.",
      "Für die Bereitstellung fertiger Projekte und umfangreicher Videodateien nutzen wir zusätzlich eine professionelle Cloudspeicherlösung. Dadurch können wir unseren Kunden ihre Aufnahmen und fertigen Produktionen unkompliziert und zuverlässig zur Verfügung stellen.",
      "Ein besonderer Fokus liegt auf Datenschutz und Sicherheit. Unsere Cloudspeicherlösung setzt auf Zero-Knowledge-Verschlüsselung, bei der der Anbieter keinen Zugriff auf die zur Entschlüsselung benötigten Schlüssel besitzt. So bleiben vertrauliche Projektdateien vor unbefugtem Zugriff geschützt.",
      "Unser Anspruch ist es, kreative Postproduktion mit moderner Technologie, effizienter Datenverarbeitung und einer sicheren Projektabwicklung zu verbinden.",
    ],
    features: [
      "Präziser Schnitt & Taktgefühl",
      "Cineastisches Colorgrading (S-Log3)",
      "Sounddesign, Abmischung & Soundeffekte",
      "Export optimiert für Kino, Web & Social Media",
    ],
  },
];
