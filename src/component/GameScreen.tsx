import { StyleSheet, Text, View } from "react-native";
import { LevelScene } from "./LevelScene";
import { Player } from "./Player";
import { levels } from "./levels";

type GameScreenProps = {
  levelIndex: number;
  playerLeft: number;
  jumpHeight: number;
  isDucking: boolean;
  height: number;
  gameWon: boolean;
  onRestart: () => void;
  onStageLayout: (width: number) => void;
};

export const GameScreen = ({
  levelIndex,
  playerLeft,
  jumpHeight,
  isDucking,
  height,
  gameWon,
  onRestart,
  onStageLayout,
}: GameScreenProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.progressRow}>
        <View style={styles.progress}>
          {levels.map((item, index) => (
            <View
              key={item.game}
              style={[styles.progressDot, index <= levelIndex && styles.progressActive]}
            />
          ))}
        </View>
      </View>
      <View
        style={[styles.stage, { height }]}
        onLayout={({ nativeEvent }) => onStageLayout(nativeEvent.layout.width - 6)}
      >
        <LevelScene levelIndex={levelIndex} />
        <Player left={playerLeft} jumpHeight={jumpHeight} isDucking={isDucking} />
        {gameWon && (
          <View style={styles.overlay}>
            <Text style={styles.overlayTitle}>You win!</Text>
            <Text style={styles.overlayButton} onPress={onRestart}>
              Tap to try again
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 12,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  progress: {
    flexDirection: "row",
    gap: 6,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#d8dce4",
  },
  progressActive: {
    backgroundColor: "#e9583d",
  },
  stage: {
    position: "relative",
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#ffffff",
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(20, 26, 45, 0.78)",
  },
  overlayTitle: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "900",
    marginBottom: 12,
  },
  overlayButton: {
    color: "#ffe274",
    fontSize: 16,
    fontWeight: "700",
    padding: 12,
  },
});
