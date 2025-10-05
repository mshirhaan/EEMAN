import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const BurdaCouplet = ({
  couplet,
  audioMapping,
  theme,
  isPlaying,
  setPlaybackTime,
  themeStyles,
}) => {
  return (
    <View
      style={[
        styles.container,
        isPlaying ? themeStyles.highlightedBackground : null,
      ]}
    >
      <View style={styles.audioControls}>
        <Button
          title="reset"
          onPress={() => setPlaybackTime(audioMapping.audioStart)}
        />
      </View>
      {couplet.arabicLines.map((str) => (
        <Text
          style={[
            styles.text,
            styles.arabicText,
            theme.text,
            isPlaying ? themeStyles.highlightedText : null,
          ]}
        >
          {str}
        </Text>
      ))}
      {couplet.englishLines.map((str) => (
        <Text
          style={[
            styles.text,
            styles.englishText,
            theme.text,
            isPlaying ? themeStyles.highlightedText : null,
          ]}
        >
          {str}
        </Text>
      ))}
    </View>
  );
};

export default BurdaCouplet;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderBottomColor: "gray",
    borderBottomWidth: 1,
  },
  text: { textAlign: "center" },
  arabicText: {
    fontSize: 30,
    fontFamily: "Uthmanic",
  },
  englishText: {
    fontSize: 15,
  },
});
