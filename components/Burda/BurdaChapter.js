import React, { useEffect, useRef, useState } from "react";

import { StyleSheet, Text, View } from "react-native";

import chapters from "../../data/qaseedaBurdaChapters.json";
import chaptersAudio from "../../data/qaseedaBurdaAudio.json";
import BurdaCouplet from "./BurdaCouplet";
import { FlatList, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "../../contexts/ThemeContext";
import AudioPlayer from "../ui/AudioPlayer";
import { lightStyles, darkStyles } from "../../styles";
import { useScroll } from "../../contexts/ScrollContext";

const BurdaChapter = ({ route }) => {
  const [currentPosition, setCurrentPosition] = useState(0);
  const { theme, isDarkMode, toggleMode } = useTheme();
  const { autoScroll, toggleAutoScroll } = useScroll();
  const themeStyles = isDarkMode ? darkStyles : lightStyles;

  const flatListRef = useRef(null);

  useEffect(() => {}, [currentPosition]);

  const { chapterId } = route.params;

  const audioMappings =
    chaptersAudio.reciters["Thwaha Thangal and Shahin Babu"].audioMapping[
      "chapter" + chapterId
    ];

  function renderCouplet(itemData) {
    const coupletAudioStart = +audioMappings[itemData.index].audioStart;
    const coupletAudioEnd = +audioMappings[itemData.index].audioEnd;
    const isPlaying =
      +currentPosition / 1000 >= coupletAudioStart &&
      +currentPosition / 1000 <= coupletAudioEnd;

    if (autoScroll && isPlaying && flatListRef && flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index: itemData.index,
        animated: true,
        viewPosition: 0.5, // Scroll to the middle of the view
      });
    }
    return (
      <BurdaCouplet
        isPlaying={isPlaying}
        couplet={itemData.item}
        theme={theme}
        themeStyles={themeStyles}
        setPlaybackTime={setCurrentPosition}
        audioMapping={audioMappings[itemData.index]}
      />
    );
  }
  const chapter = chapters[chapterId];
  const audioUrl =
    chaptersAudio.reciters["Thwaha Thangal and Shahin Babu"].fullAudioUrls[
      +chapterId - 1
    ];

  const audioName = `Thwaha-Thangal-and-Shahin-Babu-part${chapterId}.mp3`;

  useEffect(() => {
    // Add your clean-up logic here
    return () => {
      // This function will be called when the component is unmounted
      // You can perform clean-up tasks here
      console.log("testing ", chapterId);
    };
  }, []);

  return (
    <View style={[styles.container, theme.container]}>
      <View style={{ flex: 1 }}>
        <FlatList
          ref={flatListRef}
          keyExtractor={(item) => item.id}
          data={chapter.chapterDetails}
          renderItem={renderCouplet}
          ListHeaderComponent={() => (
            <View style={styles.titleContainer}>
              <Text style={[styles.title, { fontSize: 30 }, theme.text]}>
                {chapter.arabicTitle}
              </Text>
              <Text style={[styles.title, theme.text]}>
                {chapter.englishTitle}
              </Text>
            </View>
          )}
        />
      </View>
      <View>
        <AudioPlayer
          audioUrl={audioUrl}
          audioName={audioName}
          currentPosition={currentPosition}
          onPositionChange={setCurrentPosition}
        />
      </View>
    </View>
  );
};

export default BurdaChapter;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 40,
  },
  titleContainer: {
    padding: 30,
    borderBottomColor: "gray",
    borderBottomWidth: 1,
  },
  title: {
    textAlign: "center",
    fontSize: 20,
    fontFamily: "Uthmanic",
  },
});
