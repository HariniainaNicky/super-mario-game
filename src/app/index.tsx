import { Buttons } from "@/component/Buttons";
import { GameScreen } from "@/component/GameScreen";
import { getObstacleWidth, levels } from "@/component/levels";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type AirMode = "grounded" | "jumping" | "falling";

const isOverPit = (playerLeft: number, levelIndex: number, width: number) => {
  const playerCenter = playerLeft + 16;
  return levels[levelIndex].obstacles.some((obstacle) => {
    if (obstacle.kind !== "pit") return false;
    const pitLeft = width * obstacle.position;
    return playerCenter >= pitLeft && playerCenter <= pitLeft + getObstacleWidth("pit");
  });
};

export default function Index() {
  const [stageWidth, setStageWidth] = useState(0);
  const [levelIndex, setLevelIndex] = useState(0);
  const [playerLeft, setPlayerLeft] = useState(0);
  const [jumpHeight, setJumpHeight] = useState(0);
  const [isDucking, setIsDucking] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const playerLeftRef = useRef(0);
  const levelIndexRef = useRef(0);
  const stageWidthRef = useRef(stageWidth);
  const respawnPoint = useRef(0);
  const verticalOffset = useRef(0);
  const verticalSpeed = useRef(0);
  const airModeRef = useRef<AirMode>("grounded");

  useEffect(() => {
    stageWidthRef.current = stageWidth;
    levelIndexRef.current = levelIndex;
  }, [stageWidth, levelIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      const mode = airModeRef.current;
      if (mode === "grounded") return;

      if (mode === "jumping") {
        verticalSpeed.current -= 0.9;
      } else {
        verticalSpeed.current = Math.max(-8, verticalSpeed.current - 0.7);
      }

      const nextOffset = verticalOffset.current + verticalSpeed.current;

      if (mode === "jumping" && nextOffset <= 0) {
        verticalOffset.current = 0;
        verticalSpeed.current = 0;
        setJumpHeight(0);
        if (isOverPit(playerLeftRef.current, levelIndexRef.current, stageWidthRef.current)) {
          airModeRef.current = "falling";
          verticalSpeed.current = -1.5;
        } else {
          airModeRef.current = "grounded";
          respawnPoint.current = playerLeftRef.current;
        }
        return;
      }

      if (mode === "falling" && nextOffset <= -120) {
        verticalOffset.current = 0;
        verticalSpeed.current = 0;
        playerLeftRef.current = respawnPoint.current;
        setPlayerLeft(respawnPoint.current);
        setJumpHeight(0);
        airModeRef.current = "grounded";
        return;
      }

      verticalOffset.current = nextOffset;
      setJumpHeight(nextOffset);
    }, 30);

    return () => clearInterval(timer);
  }, []);

  const restartGame = () => {
    playerLeftRef.current = 0;
    levelIndexRef.current = 0;
    respawnPoint.current = 0;
    verticalOffset.current = 0;
    verticalSpeed.current = 0;
    airModeRef.current = "grounded";
    setLevelIndex(0);
    setPlayerLeft(0);
    setJumpHeight(0);
    setIsDucking(false);
    setGameWon(false);
  };

  const jump = () => {
    if (gameWon || airModeRef.current !== "grounded") return;
    verticalSpeed.current = 14;
    airModeRef.current = "jumping";
  };

  const move = (direction: -1 | 1) => {
    if (gameWon || stageWidth <= 0 || airModeRef.current === "falling") return;

    const nextLeft = Math.max(0, Math.min(stageWidth - 42, playerLeftRef.current + direction * 22));
    const activeLevel = levels[levelIndexRef.current];
    const nextCenter = nextLeft + 16;
    const pit = activeLevel.obstacles.find((obstacle) => {
      if (obstacle.kind !== "pit") return false;
      const pitLeft = stageWidth * obstacle.position;
      return nextCenter >= pitLeft && nextCenter <= pitLeft + getObstacleWidth("pit");
    });

    if (airModeRef.current === "grounded") {
      const blocked = activeLevel.obstacles.some((obstacle) => {
        if (obstacle.kind === "pit") return false;
        const obstacleLeft = stageWidth * obstacle.position;
        const obstacleRight = obstacleLeft + getObstacleWidth(obstacle.kind);
        const alreadyOverlapping = playerLeftRef.current + 30 > obstacleLeft && playerLeftRef.current < obstacleRight;
        const nextPositionOverlaps = nextLeft + 30 > obstacleLeft && nextLeft < obstacleRight;
        return nextPositionOverlaps && !alreadyOverlapping;
      });
      if (blocked) return;
    }

    playerLeftRef.current = nextLeft;
    setPlayerLeft(nextLeft);

    if (pit && airModeRef.current === "grounded") {
      respawnPoint.current = Math.max(0, stageWidth * pit.position - 48);
      verticalSpeed.current = -1.5;
      airModeRef.current = "falling";
      return;
    }

    if (pit && airModeRef.current === "jumping") {
      respawnPoint.current = Math.max(0, stageWidth * pit.position - 48);
    } else if (airModeRef.current === "grounded") {
      respawnPoint.current = nextLeft;
    }

    if (nextLeft >= stageWidth - 44) {
      if (levelIndexRef.current === levels.length - 1) {
        setGameWon(true);
      } else {
        const nextLevel = levelIndexRef.current + 1;
        levelIndexRef.current = nextLevel;
        setLevelIndex(nextLevel);
        respawnPoint.current = 0;
        verticalOffset.current = 0;
        verticalSpeed.current = 0;
        airModeRef.current = "grounded";
        setJumpHeight(0);
        playerLeftRef.current = 0;
        setPlayerLeft(0);
      }
      return;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.game}>
          <GameScreen
            levelIndex={levelIndex}
            playerLeft={playerLeft}
            jumpHeight={jumpHeight}
            isDucking={isDucking}
            height={320}
            gameWon={gameWon}
            onRestart={restartGame}
            onStageLayout={setStageWidth}
          />
          <Buttons
            onMoveLeft={() => move(-1)}
            onMoveRight={() => move(1)}
            onJump={jump}
            onDuckStart={() => setIsDucking(true)}
            onDuckEnd={() => setIsDucking(false)}
            onRestart={restartGame}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f6f3ec",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  game: {
    width: "100%",
    maxWidth: 520,
    gap: 12,
  },
});

