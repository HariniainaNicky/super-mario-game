import { Image, StyleSheet, View } from "react-native";

type PlayerProps = {
  left: number;
  jumpHeight: number;
  isDucking: boolean;
};

export const Player = ({ left, jumpHeight, isDucking }: PlayerProps) => (
  <View
    style={[
      styles.player,
      { left, bottom: 38 + jumpHeight, height: isDucking ? 38 : 64 },
    ]}
  >
    <Image
      source={require("../../assets/game/mario-sprite.png")}
      style={styles.sprite}
      resizeMode="stretch"
      accessibilityLabel="Mario"
    />
  </View>
);

const styles = StyleSheet.create({
  player: {
    position: "absolute",
    width: 32,
    zIndex: 5,
  },
  sprite: {
    width: 32,
    height: "100%",
  },
});
