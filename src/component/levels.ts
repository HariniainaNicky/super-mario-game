export type ObstacleKind = "pipe" | "cactus" | "pit" | "spikes" | "block";

export type Obstacle = {
  position: number;
  kind: ObstacleKind;
};

export const levels = [
  {
    name: "Green Hills",
    game: "WORLD 1",
    sky: "#70c7ff",
    ground: "#b86a28",
    grass: "#42a83d",
    obstacles: [
      { position: 0.34, kind: "pipe" },
      { position: 0.7, kind: "pit" },
    ],
  },
  {
    name: "Desert Run",
    game: "WORLD 2",
    sky: "#38baf0",
    ground: "#b17b39",
    grass: "#55a64a",
    obstacles: [
      { position: 0.35, kind: "cactus" },
      { position: 0.68, kind: "pit" },
    ],
  },
  {
    name: "Starry Castle",
    game: "WORLD 3",
    sky: "#a1f1e9",
    ground: "#5b4b6d",
    grass: "#a23d44",
    obstacles: [
      { position: 0.32, kind: "block" },
      { position: 0.56, kind: "spikes" },
      { position: 0.78, kind: "pit" },
    ],
  },
] as const;

export const getObstacleWidth = (kind: ObstacleKind) => {
  if (kind === "spikes") return 56;
  if (kind === "pipe" || kind === "pit" || kind === "cactus") return 42;
  if (kind === "block") return 34;
  return 30;
};
