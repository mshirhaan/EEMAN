// styles.js
import { StyleSheet } from "react-native";

export const lightStyles = StyleSheet.create({
  // Define your light mode styles here
  container: {
    backgroundColor: "white",
  },
  text: {
    color: "black", // Define text color for light mode
  },

  highlightedText: {
    color: "white", // Define text color for light mode
  },
  highlightedBackground: {
    backgroundColor: "#598562",
  },
  // Add more styles as needed
});

export const darkStyles = StyleSheet.create({
  // Define your dark mode styles here
  container: {
    backgroundColor: "#1f2125",
  },
  text: {
    color: "white", // Define text color for dark mode
  },
  highlightedBackground: {
    backgroundColor: "#474747",
  },
  highlightedText: {
    color: "white", // Define text color for light mode
  },
  // Add more styles as needed
});
