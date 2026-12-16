import { View, StyleSheet } from "react-native";
import { Joystick } from "./Joystick";
import { ActionButton } from "./ActionButton";

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        paddingHorizontal: 4,
    }
});

type ButtonsProps = {
    onMoveLeft: () => void;
    onMoveRight: () => void;
    onJump: () => void;
    onDuckStart: () => void;
    onDuckEnd: () => void;
    onRestart: () => void;
};

export const Buttons = ({ onMoveLeft, onMoveRight, onJump, onDuckStart, onDuckEnd, onRestart }: ButtonsProps) => {
    return (
        <View style={styles.container}>
            <Joystick
                onMoveLeft={onMoveLeft}
                onMoveRight={onMoveRight}
                onJump={onJump}
                onDuckStart={onDuckStart}
                onDuckEnd={onDuckEnd}
            />
            <ActionButton onJump={onJump} onRestart={onRestart} />
        </View>
    )
}
