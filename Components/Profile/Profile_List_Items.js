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
const Profile_List_Items = ({ Icon, Label, OnPress, Detail }) => {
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
        <View style={[Global_Styles.flexdirection_Row]}>
          <Image
            style={Label == "Phone Number" ? styles.Icon_Phone : [styles.Icon]}
            source={Icon}
          ></Image>
          <Text style={[styles.Text, Global_Fonts.FontSemiBold]}>{Label}</Text>
        </View>
        <View style={[Global_Styles.flexdirection_Row]}>
          <Image style={[styles.Icon]}></Image>
          <Text style={[styles.TextDetail, Global_Fonts.FontMedium]}>
            {Detail}
          </Text>
        </View>
      </View>
    );
  }
};

export default Profile_List_Items;

const styles = StyleSheet.create({
  container: {
    marginTop: "5%",
    height: 50,
    width: "83%",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "flex-start",
    alignSelf: "center",
  },
  Icon: {
    width: 19.69,
    alignSelf: "center",

    height: 13.91,
  },
  Icon_Phone: {
    width: 15.85,
    alignSelf: "center",

    height: 15.85,
  },

  Text: {
    alignSelf: "center",
    paddingLeft: 16.3,
    fontSize: 14,
    color: Global_Colors.DarkBlue,
  },
  TextDetail: {
    alignSelf: "center",
    paddingLeft: 16.3,
    fontSize: 14,
    color: Global_Colors.LightGray,
  },
});
