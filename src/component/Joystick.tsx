import { Pressable, StyleSheet, Text, View } from "react-native";

type JoystickProps = {
    onMoveLeft: () => void;
    onMoveRight: () => void;
    onJump: () => void;
    onDuckStart: () => void;
    onDuckEnd: () => void;
};

export const Joystick = ({ onMoveLeft, onMoveRight, onJump, onDuckStart, onDuckEnd }: JoystickProps) => {
    return (
        <View style={styles.base}>
            <View style={styles.pad}>
                <Pressable style={[styles.button, styles.up]} onPress={onJump} accessibilityLabel="Jump">
                    <Text style={styles.arrow}>↑</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.left]} onPress={onMoveLeft} accessibilityLabel="Move left">
                    <Text style={styles.arrow}>←</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.right]} onPress={onMoveRight} accessibilityLabel="Move right">
                    <Text style={styles.arrow}>→</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.down]} onPressIn={onDuckStart} onPressOut={onDuckEnd} accessibilityLabel="Duck">
                    <Text style={styles.arrow}>↓</Text>
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    base: {
        alignItems: "center",
    },
    pad: {
        width: 136,
        height: 136,
    },
    button: {
        position: "absolute",
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: "#ffffff",
        borderWidth: 1,
        borderColor: "#d8dce4",
        alignItems: "center",
        justifyContent: "center",
        elevation: 2,
    },
    up: { top: 0, left: 46 },
    down: { bottom: 0, left: 46 },
    left: { left: 0, top: 46 },
    right: { right: 0, top: 46 },
    arrow: {
        color: "#30364a",
        fontSize: 24,
        fontWeight: "700",
    },
});
