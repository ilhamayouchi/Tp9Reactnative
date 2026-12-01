import React from "react";
import { View, StyleSheet, Platform } from "react-native";

import WelcomeScreen from "../components/WelcomeScreen";

export default function App() {
  return (
    <View style={styles.container}>
      <WelcomeScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Sur le web, laisse la place à la barre « Expo Starter » du template
    paddingTop: Platform.OS === "web" ? 80 : 0,
  },
});
