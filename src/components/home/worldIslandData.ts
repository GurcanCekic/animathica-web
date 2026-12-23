export type IslandId =
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6;

export interface IslandDefinition {
  id: IslandId;
  name: string;
  x: number;
  y: number;
  topics: readonly string[];
  destinationHref?: string;
}

export const WORLD_ISLANDS:
  readonly IslandDefinition[] = [
    {
      id: 0,
      name: "Matematik Akademisi",
      x: 410,
      y: 310,
      topics: [
        "Kesirler",
        "Geometri",
        "Ondalık gösterimler",
      ],
      destinationHref: "/tr/dersler/6-sinif/matematik",
    },
    {
      id: 1,
      name: "Bilim Laboratuvarı",
      x: 800,
      y: 270,
      topics: [
        "Sinir sistemi",
        "Kuvvet ve hareket",
      ],
      destinationHref: "/tr/dersler/6-sinif/fen-bilimleri",
    },
    {
      id: 2,
      name: "Uzay Gözlemevi",
      x: 1200,
      y: 315,
      topics: [
        "Güneş sistemi",
        "Tutulmalar",
      ],
    },
    {
      id: 3,
      name: "Zihin Atölyesi",
      x: 260,
      y: 590,
      topics: [
        "Hedef sayı",
        "Bulmacalar",
      ],
      destinationHref: "/tr/zihin-atolyesi",
    },
    {
      id: 4,
      name: "Bilgi Kütüphanesi",
      x: 650,
      y: 570,
      topics: [
        "Videolar",
        "Çalışma kâğıtları",
      ],
    },
    {
      id: 5,
      name: "Atatürk Köşesi",
      x: 1050,
      y: 590,
      topics: [
        "Atatürk’ün hayatı",
        "Bilim ve eğitim",
        "Anıtkabir",
        "Cumhuriyet",
      ],
    },
    {
      id: 6,
      name: "Benim Evim",
      x: 1370,
      y: 650,
      topics: [
        "Öğrenme yolculuğum",
      ],
    },
  ];

export function getIslandById(
  id: number
): IslandDefinition | undefined {
  return WORLD_ISLANDS.find(
    (island) => island.id === id
  );
}