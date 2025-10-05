import React, { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet, Vibration } from "react-native";
import Slider from "@react-native-community/slider";
import { Audio } from "expo-av";
import * as FileSystem from "expo-file-system";
import { useIsFocused } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../contexts/ThemeContext";

const AudioPlayer = ({
  audioUrl,
  audioName,
  currentPosition,
  onPositionChange,
}) => {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const { isDarkMode } = useTheme();
  const isFocused = useIsFocused();

  useEffect(() => {
    onPositionChange(position);
  }, [position]);

  useEffect(() => {
    if (!isFocused) {
      // The screen is focused, handle route change here

      stopSong();
    }
  }, [isFocused]);

  useEffect(() => {
    checkIfSongExists();
  }, []);

  const checkIfSongExists = async () => {
    const directory = `${FileSystem.documentDirectory}music/`;
    const fileName = audioName;
    const filePath = `${directory}${fileName}`;

    try {
      const fileInfo = await FileSystem.getInfoAsync(filePath);

      if (fileInfo.exists) {
        // The song has already been downloaded, so we can play it
        console.log("Song already downloaded.");
        initPlayer(filePath);
      } else {
        // The song hasn't been downloaded, so we can initiate the download
        console.log("Song not downloaded yet.");
        downloadSong();
      }
    } catch (error) {
      console.error("Error checking if song exists:", error);
    }
  };

  const initPlayer = async (filePath) => {
    if (sound) {
      await sound.unloadAsync();
      setSound(null);
    }

    const { sound } = await Audio.Sound.createAsync(
      { uri: filePath },
      { shouldPlay: false }
    );

    sound.setOnPlaybackStatusUpdate((status) => {
      setPosition(status.positionMillis);
      setDuration(status.durationMillis);
      setIsPlaying(status.isPlaying);
    });

    setSound(sound);
  };

  const downloadSong = async () => {
    // Replace with the Google Drive download link

    // Create a directory for storing downloaded songs
    const directory = `${FileSystem.documentDirectory}music/`;

    try {
      // Check if the song file already exists
      const fileName = audioName;
      const filePath = `${directory}${fileName}`;
      const fileInfo = await FileSystem.getInfoAsync(filePath);

      if (!fileInfo.exists) {
        // The song hasn't been downloaded, so initiate the download
        await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
        const { uri } = await FileSystem.downloadAsync(audioUrl, filePath);

        // Play the downloaded song
        initPlayer(uri);
      }
    } catch (error) {
      console.error("Error downloading and playing the song:", error);
    }
  };

  const togglePlayback = async () => {
    if (sound) {
      Vibration.vibrate(25);
      if (isPlaying) {
        await sound.pauseAsync();
      } else {
        await sound.playAsync();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const stopSong = async () => {
    if (sound) {
      Vibration.vibrate(20);
      await sound.stopAsync();
      setPosition(0);
      setIsPlaying(false);
      onPositionChange(0); // Notify the parent component of the new position
    }
  };

  const formatTime = (milliseconds) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  return (
    <View style={{ alignItems: "center" }}>
      <Slider
        style={{ width: 200 }}
        minimumValue={0}
        maximumValue={duration}
        value={position} // Use the currentPosition prop here
        onValueChange={(value) => {
          onPositionChange(value);
        }}
        onSlidingComplete={(value) => sound.setPositionAsync(value)}
      />
      <Text style={{ color: isDarkMode ? "white" : "black" }}>{`${formatTime(
        position
      )} / ${formatTime(duration)}`}</Text>
      <View style={styles.buttonContainer}>
        {isPlaying ? (
          <Feather
            name="pause"
            size={36}
            color={isDarkMode ? "white" : "black"}
            onPress={togglePlayback}
          />
        ) : (
          <Feather
            name="play"
            size={36}
            color={isDarkMode ? "white" : "black"}
            onPress={togglePlayback}
          />
        )}

        <Ionicons
          name="stop-outline"
          size={36}
          color={isDarkMode ? "white" : "black"}
          onPress={stopSong}
        />
      </View>
    </View>
  );
};

export default AudioPlayer;

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    width: "30%",
    justifyContent: "space-around",
  },
});
