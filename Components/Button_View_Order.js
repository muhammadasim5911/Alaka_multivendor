import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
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
const Button_View_Order = ({ Label, onPress }) => {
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
        <TouchableOpacity
          style={Global_Styles.ButtonViewOrder}
          onPress={onPress}
        >
          <Text
            style={[Global_Styles.ButtonTextViewOrder, Global_Fonts.FontMedium]}
          >
            {Label}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
};

export default Button_View_Order;

const styles = StyleSheet.create({});
