import React, { useEffect, useRef, useState } from "react";
import { Vibration } from "react-native";
import { View, Text, Button, StyleSheet } from "react-native";
import CounterButton from "./CounterButton";

function Paragraph({ data, onReciteCountZero, theme }) {
  const [reciteCount, setReciteCount] = useState(data.reciteCount);
  const [scrollDone, setScrollDone] = useState(false);
  const prevReciteCountRef = useRef(reciteCount);

  const handleRecite = () => {
    if (reciteCount > 0) {
      setReciteCount(reciteCount - 1);
      Vibration.vibrate(50);
    } else if (!scrollDone) {
      setScrollDone(true);
      onReciteCountZero();
    }
  };

  useEffect(() => {
    if (
      reciteCount === 0 &&
      reciteCount !== prevReciteCountRef.current &&
      !scrollDone
    ) {
      prevReciteCountRef.current = reciteCount;
      onReciteCountZero();
    }
  }, [reciteCount, onReciteCountZero, scrollDone]);

  useEffect(() => {
    // Reset the scrollDone flag when the component unmounts
    return () => {
      setScrollDone(false);
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={[styles.text, styles.arabicText, theme.text]}>
          {data.arabicContent}
        </Text>
        <Text style={[styles.text, styles.englishText, theme.text]}>
          {data.englishContent}
        </Text>
      </View>
      <View>
        <CounterButton
          style={{ backgroundColor: reciteCount > 0 ? "green" : "gray" }}
          onPress={handleRecite}
        >{`Recite (${reciteCount})`}</CounterButton>
      </View>
    </View>
  );
}

export default Paragraph;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    padding: 30,
  },
  textContainer: {},

  text: {
    fontSize: 25,
    textAlign: "center",
    marginVertical: 20,
  },

  englishText: {
    fontSize: 15,
  },
  arabicText: {
    fontFamily: "Uthmanic",
  },
  buttonContainer: {},
});
