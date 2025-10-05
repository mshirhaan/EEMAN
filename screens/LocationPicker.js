import React, { useEffect, useState } from "react";
import { Text, View, Button, Alert } from "react-native";
import {
  getCurrentPositionAsync,
  useForegroundPermissions,
  PermissionStatus,
} from "expo-location";
import Compass from "./Compass";
import PrayerTimes from "./PrayerTimes";

const LocationPicker = () => {
  const [locationPermissionInformation, requestPermission] =
    useForegroundPermissions();
  const [location, setLocation] = useState(null);

  async function locateUserHandler() {
    const hasPermission = await verifyPermissions();

    if (!hasPermission) return;

    const location = await getCurrentPositionAsync();
    console.log(location);
    setLocation(location);
  }

  useEffect(() => {
    const fetchLocation = async () => {
      const hasPermission = await verifyPermissions();

      if (hasPermission) {
        const userLocation = await getCurrentPositionAsync();
        setLocation(userLocation);
      }
    };

    fetchLocation();
  }, []); // Empty dependency array to run the effect only once on component load

  async function verifyPermissions() {
    if (
      locationPermissionInformation.status === PermissionStatus.UNDETERMINED
    ) {
      const permissionResponse = await requestPermission();
      return permissionResponse.granted;
    }

    if (locationPermissionInformation.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Insufficient Permissions!",
        "You need to grant location permissions to use this app"
      );
      return false;
    }

    return true; // Return true if already granted
  }

  return (
    <View style={{ marginTop: 200 }}>
      <View>
        <Text>Locate user</Text>
      </View>
      <View>
        <Button title={"Locate user"} onPress={locateUserHandler}></Button>
      </View>
      {location ? <Compass location={location} /> : null}
      {location ? <PrayerTimes location={location} /> : null}
    </View>
  );
};

export default LocationPicker;
