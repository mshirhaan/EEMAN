import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Magnetometer, Gyroscope } from "expo-sensors";

const Compass = () => {
  const [magnetometerData, setMagnetometerData] = useState({
    x: 0,
    y: 0,
    z: 0,
  });
  const [gyroscopeData, setGyroscopeData] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    Magnetometer.addListener((data) => {
      setMagnetometerData(data);
    });

    Gyroscope.addListener((data) => {
      setGyroscopeData(data);
    });

    return () => {
      Magnetometer.removeAllListeners();
      Gyroscope.removeAllListeners();
    };
  }, []);

  const calculateHeading = () => {
    // Calculate the rotation angle based on magnetometer data
    const { x, y } = magnetometerData;
    const angle = Math.atan2(y, x) * (180 / Math.PI);

    // Adjust the angle to make it positive
    let heading = angle >= 0 ? angle : 360 + angle;

    // Rotate the compass based on gyroscope data for smoother motion
    const rotation = 360 - heading - gyroscopeData.z;

    return rotation.toFixed(2);
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/compass.jpg")} // Replace with your compass image path
        style={[
          styles.compass,
          { transform: [{ rotate: `${calculateHeading()}deg` }] },
        ]}
      />
      <Text style={styles.headingText}>Heading: {calculateHeading()}°</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  compass: {
    width: 200,
    height: 200,
  },
  headingText: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default Compass;
