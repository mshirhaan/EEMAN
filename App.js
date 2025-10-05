import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HaddadScreen from "./screens/HaddadScreen";
import { useFonts } from "expo-font";
import * as Font from "expo-font";
import { useEffect, useState } from "react";
import AppLoading from "expo-app-loading";
import LocationPicker from "./screens/LocationPicker";
import BurdaScreen from "./screens/Burda/BurdaScreen";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ScrollProvider } from "./contexts/ScrollContext";
import CategoryScreen from "./screens/CategoryScreen";

const Stack = createNativeStackNavigator();

const fetchFonts = async () =>
  await Font.loadAsync({
    Uthmanic: require("./assets/fonts/Uthmanic.otf"),
  });

export default function App() {
  const [dataLoaded, setDataLoaded] = useState(false);

  if (!dataLoaded) {
    return (
      <AppLoading
        startAsync={fetchFonts}
        onFinish={() => setDataLoaded(true)}
        onError={(err) => console.log(err)}
      />
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <ThemeProvider>
        <ScrollProvider>
          <NavigationContainer>
            <Stack.Navigator>
              <Stack.Screen name="CategoryScreen" component={CategoryScreen} />
              <Stack.Screen name="QaseedaBurda" component={BurdaScreen} />
              <Stack.Screen
                name="HaddadRatheeb"
                options={{
                  title: "Haddad Ratheeb",
                  headerStyle: {
                    backgroundColor: "orange",
                  },
                  headerTintColor: "black",
                  contentStyle: {
                    backgroundColor: "red",
                  },
                }}
                component={HaddadScreen}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </ScrollProvider>
      </ThemeProvider>

      {/* <LocationPicker /> */}
    </>
  );
}
