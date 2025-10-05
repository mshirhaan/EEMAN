import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { View } from "react-native";

const CounterButton = ({ children, onPress, style }) => {
  return (
    <View style={[styles.buttonOuterContainer]}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) =>
          pressed
            ? [styles.buttonInnerContainer, styles.pressed, style]
            : [styles.buttonInnerContainer, style]
        }
        android_ripple={{ color: "darkgreen" }}
      >
        <Text style={styles.buttonText}>{children}</Text>
      </Pressable>
    </View>
  );
};

export default CounterButton;

const styles = StyleSheet.create({
  buttonOuterContainer: {
    borderRadius: 28,
    margin: 4,
    overflow: "hidden",
  },
  buttonInnerContainer: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    elevation: 2,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 18
  },
  pressed: {
    opacity: 0.75,
  },
});
