import React from "react";
import { Vibration } from "react-native";
import { Pressable, StyleSheet } from "react-native";
import { View } from "react-native";
import { Text } from "react-native";

const CategoryScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Pressable
        android_ripple={{ color: "gray" }}
        style={(pressed) => [styles.card, pressed ? { opacity: 0.7 } : null]}
        onPress={() => {
          navigation.navigate("QaseedaBurda");
          Vibration.vibrate(20);
        }}
      >
        <Text style={styles.textContainer}>Burda</Text>
      </Pressable>

      <Pressable
        android_ripple={{ color: "gray" }}
        style={(pressed) => [styles.card, pressed ? { opacity: 0.7 } : null]}
        onPress={() => {
          Vibration.vibrate(20);
          navigation.navigate("HaddadRatheeb");
        }}
      >
        <Text style={styles.textContainer}>Haddad</Text>
      </Pressable>
    </View>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 40,
  },
  card: {
    elevation: 4,
    backgroundColor: "white",
    height: 100,
    width: 100,
    marginHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  textContainer: {
    textAlign: "center",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "bold",
  },
});
