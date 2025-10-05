import React, { useRef, useState } from "react";
import { View, FlatList, Text, StyleSheet } from "react-native";
import haddadRatheebData from "../data/haddadRatheebData.json";
import Paragraph from "../components/ui/Paragraph";
import { lightStyles, darkStyles } from "../styles";
import { Button } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Pressable } from "react-native";

function HaddadScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const theme = isDarkMode ? darkStyles : lightStyles;

  const toggleMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const flatListRef = useRef(null);

  return (
    <View style={theme.container}>
      <View style={styles.toggleButtonContainer}>
        {isDarkMode ? (
          <Pressable onPress={toggleMode}>
            <Feather name="moon" size={24} color="white" />
          </Pressable>
        ) : (
          <Pressable onPress={toggleMode}>
            <Feather name="sun" size={24} color="black" />
          </Pressable>
        )}
      </View>
      <FlatList
        ref={flatListRef}
        data={haddadRatheebData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Paragraph
            theme={theme}
            data={item}
            onReciteCountZero={() => {
              // Callback to scroll to the next item when reciteCount reaches 0
              const currentIndex = haddadRatheebData.findIndex(
                (para) => para.id === item.id
              );
              if (currentIndex < haddadRatheebData.length - 1) {
                flatListRef.current.scrollToIndex({
                  animated: true,
                  index: currentIndex + 1,
                });
              }
            }}
          />
        )}
      />
    </View>
  );
}

export default HaddadScreen;

const styles = StyleSheet.create({
  toggleButtonContainer: {
    alignItems: "center",
    marginTop: 20,
  },
});
