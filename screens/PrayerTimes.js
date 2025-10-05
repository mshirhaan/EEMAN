import React from "react";
import { Text, View } from "react-native";

import { Coordinates, CalculationMethod, PrayerTimes } from "adhan";
import moment from "moment-timezone";

const PrayerTime = ({ location }) => {
  const coordinates = new Coordinates(
    location.coords.latitude,
    location.coords.longitude
  );
  const params = CalculationMethod.MoonsightingCommittee();
  const date = new Date();
  const prayerTimes = new PrayerTimes(coordinates, date, params);

  console.log("location", location.coords.latitude);
  console.log(
    "prayertime",
    moment(prayerTimes.dhuhr).tz("Asia/Kolkata").format("MMMM DD, YYYY h:mm A")
  );
  return (
    <View>
      <Text>PrayerTimes</Text>
      <Text>
        Fajr:{" "}
        {moment(prayerTimes.fajr)
          .tz("Asia/Kolkata")
          .format("MMMM DD, YYYY h:mm A")}
      </Text>
      <Text>
        Luhur:{" "}
        {moment(prayerTimes.dhuhr)
          .tz("Asia/Kolkata")
          .format("MMMM DD, YYYY h:mm A")}
      </Text>
      <Text>
        Asr:{" "}
        {moment(prayerTimes.asr)
          .tz("Asia/Kolkata")
          .format("MMMM DD, YYYY h:mm A")}
      </Text>
      <Text>
        Maghrib:{" "}
        {moment(prayerTimes.maghrib)
          .tz("Asia/Kolkata")
          .format("MMMM DD, YYYY h:mm A")}
      </Text>
      <Text>
        Isha:{" "}
        {moment(prayerTimes.isha)
          .tz("Asia/Kolkata")
          .format("MMMM DD, YYYY h:mm A")}
      </Text>
    </View>
  );
};

export default PrayerTime;
