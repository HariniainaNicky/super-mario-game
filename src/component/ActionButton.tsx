import { View, StyleSheet, Pressable, Text } from "react-native";

type ActionButtonProps = {
    onJump: () => void;
    onRestart: () => void;
};

export const ActionButton = ({ onJump, onRestart }: ActionButtonProps) => (
    <View style={styles.container}>
        <Pressable style={[styles.button, styles.jump]} onPress={onJump} accessibilityLabel="Jump">
            <Text style={styles.text}>A</Text>
            <Text style={styles.hint}>JUMP</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.restart]} onPress={onRestart} accessibilityLabel="Restart level">
            <Text style={styles.text}>B</Text>
            <Text style={styles.hint}>RESET</Text>
        </Pressable>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    button: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: "#ffffff",
        elevation: 3,
    },
    jump: { backgroundColor: "#e9573f" },
    restart: { backgroundColor: "#596b8d" },
    text: {
        color: "#ffffff",
        fontSize: 22,
        lineHeight: 25,
        fontWeight: "900",
    },
    hint: {
        color: "#ffffff",
        fontSize: 8,
        fontWeight: "800",
        letterSpacing: 0.5,
    },
});
