import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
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
const Button_Social_Global = ({ Label, onPress, icon }) => {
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
      <View>
        <TouchableOpacity style={Global_Styles.ButtonSocial} onPress={onPress}>
          <View style={Global_Styles.flexdirection_Row}>
            <Image style={styles.icon} source={icon}></Image>

            <Text
              style={[
                Global_Styles.ButtonTextSocial,
                Global_Fonts.FontMedium,
                { alignSelf: "center" },
              ]}
            >
              {Label}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
};

export default Button_Social_Global;

const styles = StyleSheet.create({
  icon: {
    width: 24,
    height: 24,
  },
});
