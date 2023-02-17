import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import Main_Navigation from "./Navigations/Main_Navigation";
import { RootSiblingParent } from "react-native-root-siblings";

import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { useFonts } from "expo-font";
import AppLoading from "expo-app-loading";
import Global_Colors from "./utils/Global_Colors";
import { Provider } from "react-redux";
import { store } from "./Redux_Toolkit/store";
export default function App() {
  let [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });
  if (!fontsLoaded) {
    return <AppLoading />;
  } else {
    return (
      <Provider store={store}>
        <RootSiblingParent>
          <View style={styles.StatusBar}>
            <StatusBar style="dark" />
          </View>
          <Main_Navigation />
        </RootSiblingParent>
      </Provider>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  StatusBar: {
    height: "4%",
    backgroundColor: "#F8F8FF",
  },
});
