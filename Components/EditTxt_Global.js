import { Image, StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import Global_Styles from "../utils/Global_Styles";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { useFonts } from "expo-font";
import AppLoading from "expo-app-loading";
import Global_Fonts from "../utils/Global_Fonts";
const EditTxt_Global = ({ Label, icon, password, onChangeText }) => {
  let [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });
  if (!fontsLoaded) {
    return <AppLoading></AppLoading>;
  } else {
    return (
      <View style={{ alignSelf: "center", marginTop: "5%" }}>
        <Text style={[Global_Fonts.FontSemiBold, { fontSize: 12 }]}>
          {Label}
        </Text>
        <View style={[styles.text_input]}>
          <View style={{ flexDirection: "row" }}>
            <Image style={styles.icon} source={icon}></Image>

            <TextInput
              secureTextEntry={password}
              style={{ paddingLeft: "2%", flex: 1 }}
              onChangeText={onChangeText}
            ></TextInput>
          </View>
        </View>
      </View>
    );
  }
};

export default EditTxt_Global;

const styles = StyleSheet.create({
  icon: {
    width: 34,
    height: 34,
  },
  text_input: {
    marginTop: 5,
    borderRadius: 4,
    padding: 12,
    alignContent: "center",
    justifyContent: "center",
    width: 286,
    height: 60,
    color: "gray",
    borderWidth: 0.8,
    borderColor: "#D4D4EC",
    fontSize: 12,
  },
});
