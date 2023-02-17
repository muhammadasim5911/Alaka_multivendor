import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import Global_Styles from "../../utils/Global_Styles";
import Global_Fonts from "../../utils/Global_Fonts";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { useFonts } from "expo-font";
import AppLoading from "expo-app-loading";
import Global_Colors from "../../utils/Global_Colors";
const Settings_List_Items = ({ Icon, Label, OnPress }) => {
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
      <View style={styles.container}>
        <TouchableOpacity onPress={OnPress}>
          <View style={[Global_Styles.flexdirection_Row]}>
            <Image
              style={
                Label == "Profile"
                  ? styles.IconProfile
                  : Label == "Change Password"
                  ? styles.IconChange
                  : Label === "Terms & Conditions"
                  ? styles.IconTerms
                  : [styles.Icon]
              }
              source={Icon}
            ></Image>
            <Text style={[styles.Text, Global_Fonts.FontMedium]}>{Label}</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
};

export default Settings_List_Items;

const styles = StyleSheet.create({
  container: {
    height: 50,
    width: "83%",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "flex-start",
    alignSelf: "center",
    marginTop: 5,
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
    color: "gray",
    borderBottomWidth: 0.2,

    borderBottomColor: Global_Colors.LightGray,
    borderColor: "transparent",
  },
  Icon: {
    width: 20.45,
    height: 20.57,
  },
  IconProfile: {
    width: 22,
    height: 21,
  },
  IconChange: {
    width: 15.75,
    height: 19.2,
  },
  IconTerms: {
    width: 16.73,
    height: 20.38,
  },

  Text: {
    alignSelf: "center",
    paddingLeft: 16.3,
    fontSize: 14,
    color: Global_Colors.LightGray,
  },
});
