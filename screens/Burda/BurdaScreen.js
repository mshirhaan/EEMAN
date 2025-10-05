import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import BurdaChapter from "../../components/Burda/BurdaChapter";

import chapters from "../../data/qaseedaBurdaChapters.json";
import { useTheme } from "../../contexts/ThemeContext";
import { Pressable, StyleSheet, View } from "react-native";
import { Switch } from "react-native";
import { useScroll } from "../../contexts/ScrollContext";

const Drawer = createDrawerNavigator();

const BurdaScreen = () => {
  const { theme, isDarkMode, toggleMode } = useTheme();
  const { autoScroll, toggleAutoScroll } = useScroll();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: !isDarkMode ? "#598562" : "#1f2125" },
        headerTintColor: "white",
        drawerActiveBackgroundColor: isDarkMode ? "black" : "lightgray",
        drawerActiveTintColor: isDarkMode ? "black" : "white",
        drawerStyle: { backgroundColor: isDarkMode ? "#1f2125" : "white" },
        drawerLabelStyle: {
          color: isDarkMode ? "white" : "black", // Set the text color for drawer items
        },
      }}
    >
      {Object.keys(chapters).map((chapterId) => {
        return (
          <Drawer.Screen
            key={chapterId}
            name={`Burda Chapter ${chapterId}`}
            component={BurdaChapter}
            initialParams={{ chapterId }}
            options={{
              drawerLabel: `Chapter ${chapterId}`,
              drawerIcon: ({ color, size }) => (
                <Feather
                  name="book-open"
                  size={24}
                  color={isDarkMode ? "white" : "black"}
                />
              ),
              headerRight: () => {
                return (
                  <View style={{ flexDirection: "row", marginRight: 30 }}>
                    <View style={{ marginRight: 10 }}>
                      <Pressable
                        android_ripple={{ color: "gray" }}
                        onPress={toggleMode}
                        style={({ pressed }) => pressed && styles.pressed}
                      >
                        {isDarkMode ? (
                          <Feather name="moon" size={24} color="white" />
                        ) : (
                          <Feather name="sun" size={24} color="black" />
                        )}
                      </Pressable>
                    </View>
                    <Switch
                      trackColor={{ false: "#767577", true: "#81b0ff" }}
                      thumbColor={autoScroll ? "#f5dd4b" : "#f4f3f4"}
                      ios_backgroundColor="#3e3e3e"
                      onValueChange={toggleAutoScroll}
                      value={autoScroll}
                    />
                  </View>
                );
              },
            }}
          />
        );
      })}
    </Drawer.Navigator>
  );
};

export default BurdaScreen;

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});
