import { Image, StyleSheet, Text, View } from "react-native";
import { levels, Obstacle } from "./levels";

type LevelSceneProps = {
  levelIndex: number;
};

const LevelObstacle = ({ obstacle, pitColor }: { obstacle: Obstacle; pitColor: string }) => {
  const left = `${obstacle.position * 100}%` as `${number}%`;

  if (obstacle.kind === "pipe") {
    return (
      <View style={[styles.pipe, { left }]}>
        <View style={styles.pipeTop} />
      </View>
    );
  }

  if (obstacle.kind === "cactus") {
    return (
      <View style={[styles.cactus, { left }]}>
        <View style={styles.cactusArmLeft} />
        <View style={styles.cactusArmRight} />
      </View>
    );
  }

  if (obstacle.kind === "pit") {
    return <View style={[styles.pit, { left, backgroundColor: pitColor }]} />;
  }

  if (obstacle.kind === "spikes") {
    return (
      <Text style={[styles.spikes, { left }]}>
        ▲ ▲ ▲
      </Text>
    );
  }

  return <View style={[styles.block, { left }]} />;
};

export const LevelScene = ({ levelIndex }: LevelSceneProps) => {
  const level = levels[levelIndex];
  const sky = levelIndex === 0
    ? require("../../assets/game/backgrounds/playable/level-1-sky.png")
    : levelIndex === 1
      ? require("../../assets/game/backgrounds/playable/level-2-sky.png")
      : require("../../assets/game/backgrounds/playable/level-3-sky.png");
  const skyHeight = levelIndex === 1 ? "96%" : "72%";

  return (
    <View style={[styles.scene, { backgroundColor: level.sky }]}>
      <Image
        source={sky}
        style={[styles.skyImage, { height: skyHeight }]}
        resizeMode="stretch"
      />
      {levelIndex === 0 && (
        <Image
          source={require("../../assets/game/backgrounds/playable/level-1-mountains.png")}
          style={styles.mountains}
          resizeMode="stretch"
        />
      )}
      <View style={[styles.ground, { backgroundColor: level.ground, borderTopColor: level.grass }]} />
      {level.obstacles.map((obstacle, index) => (
        <LevelObstacle key={`${obstacle.kind}-${index}`} obstacle={obstacle} pitColor={level.sky} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  scene: {
    width: "100%",
    height: "100%",
    overflow: "hidden",
    borderRadius: 14,
    position: "relative",
  },
  skyImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
  },
  mountains: {
    position: "absolute",
    bottom: 48,
    left: 0,
    width: "100%",
    height: "35%",
  },
  ground: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 48,
    borderTopWidth: 9,
  },
  pipe: {
    position: "absolute",
    bottom: 38,
    left: 0,
    width: 38,
    height: 66,
    backgroundColor: "#159447",
    borderColor: "#075b2c",
    borderWidth: 2,
    borderTopWidth: 0,
    zIndex: 3,
  },
  pipeTop: {
    position: "absolute",
    top: -10,
    left: -6,
    width: 46,
    height: 14,
    backgroundColor: "#29bd58",
    borderWidth: 2,
    borderColor: "#075b2c",
  },
  cactus: {
    position: "absolute",
    bottom: 38,
    left: 0,
    width: 24,
    height: 64,
    backgroundColor: "#287f39",
    borderRadius: 10,
    zIndex: 3,
  },
  cactusArmLeft: {
    position: "absolute",
    top: 24,
    left: -9,
    width: 12,
    height: 25,
    borderWidth: 5,
    borderRightWidth: 0,
    borderColor: "#287f39",
    borderTopLeftRadius: 10,
  },
  cactusArmRight: {
    position: "absolute",
    top: 34,
    right: -9,
    width: 12,
    height: 25,
    borderWidth: 5,
    borderLeftWidth: 0,
    borderColor: "#287f39",
    borderTopRightRadius: 10,
  },
  pit: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: 42,
    height: 48,
    zIndex: 2,
  },
  spikes: {
    position: "absolute",
    bottom: 32,
    left: 0,
    color: "#f4eee9",
    fontSize: 30,
    letterSpacing: -5,
    zIndex: 3,
  },
  block: {
    position: "absolute",
    bottom: 38,
    left: 0,
    width: 34,
    height: 34,
    backgroundColor: "#d58a42",
    borderWidth: 3,
    borderColor: "#7f3e29",
    zIndex: 3,
  },
});
