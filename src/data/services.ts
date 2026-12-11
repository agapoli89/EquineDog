export type Service = {
  title: string; short: string; description: string; bullets: string[];
  additionalDescription?: string;
  cardImage: string;
  detailImage: string;
  imageAlt: string;
};
export const services: Service[] = [
  {
    title: "Fizjoterapia",
    short: "Pomaga przywrócić sprawność i poprawić komfort życia.",
    description: "Fizjoterapia pomaga przywrócić sprawność i poprawić komfort życia. Jedną z form fizjoterapii jest terapia manualna, dostosowana indywidualnie do pacjenta oraz jego potrzeb:",
    bullets: ["terapia manualna", "terapia STECCO®"],
    additionalDescription: "W procesie rehabilitacji stosuje się również kinezyterapię, która jest terapią wykorzystującą ćwiczenie i formę ruchu dobrane odpowiednio do pacjenta, jego możliwości oraz celów fizjoterapii.",
    cardImage: "/images/fizjoterapia-card.webp",
    detailImage: "/images/fizjoterapia-detail.webp",
    imageAlt: "Zdjęcie przedstawiające fizjoterapię zwierzęcia"
  },
  {
    title: "Fizykoterapia",
    short: "Terapia z wykorzystaniem odpowiednio dobranych metod fizykalnych.",
    description: "Fizykoterapia to terapia z wykorzystaniem odpowiednio dobranych metod fizykalnych.",
    bullets: ["laseroterapia", "terapia TECAR — aparat INDIBA", "magnetoterapia", "elektroterapia"],
    cardImage: "/images/fizykoterapia-card.webp",
    detailImage: "/images/fizykoterapia-detail.webp",
    imageAlt: "Zdjęcie zabiegu fizykoterapii"
  },
  {
    title: "Osteopatia",
    short: "Holistyczne podejście do organizmu pacjenta.",
    description: "Dzięki osteopatii możemy holistycznie podejść do organizmu pacjenta.",
    bullets: [],
    additionalDescription: "Terapia osteopatyczna przeprowadza się zarówno na poziomie układu kostnego czy tkankowego (struktur miękkich, tj. mięśnie, ścięgna czy powięź), jak i wisceralnym.",
    cardImage: "/images/osteopatia-card.webp",
    detailImage: "/images/osteopatia-detail.webp",
    imageAlt: "Zdjęcie terapii osteopatycznej zwierzęcia"
  },
  {
    title: "Psi fitness",
    short: "Aktywny trening i ruch.",
    description: "Aktywny trening i ruch.",
    bullets: [],
    additionalDescription: "Poprzez odpowiednio dobrane ćwiczenia z wykorzystaniem sprzętu dostosowanego do celu treningu pies aktywnie angażuje układ mięśniowo-szkieletowy oraz poszczególne struktury w zależności od założeń danego treningu.",
    cardImage: "/images/psi-fitness-card.webp",
    detailImage: "/images/psi-fitness-detail.webp",
    imageAlt: "Zdjęcie psa podczas zajęć fitness"
  }
];
