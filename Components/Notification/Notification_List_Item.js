import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useFonts } from "expo-font";
import {
  Poppins_100Thin,
  Poppins_100Thin_Italic,
  Poppins_200ExtraLight,
  Poppins_200ExtraLight_Italic,
  Poppins_300Light,
  Poppins_300Light_Italic,
  Poppins_400Regular,
  Poppins_400Regular_Italic,
  Poppins_500Medium,
  Poppins_500Medium_Italic,
  Poppins_600SemiBold,
  Poppins_600SemiBold_Italic,
  Poppins_700Bold,
  Poppins_700Bold_Italic,
  Poppins_800ExtraBold,
  Poppins_800ExtraBold_Italic,
  Poppins_900Black,
  Poppins_900Black_Italic,
} from "@expo-google-fonts/poppins";
import AppLoading from "expo-app-loading";
import Global_Colors from "../../utils/Global_Colors";
import Global_Styles from "../../utils/Global_Styles";

export default function Notification_List_Item({
  icon,
  SenderName,
  Datelabel,
  Notificationdesc,
}) {
  let [fontsLoaded] = useFonts({
    Poppins_100Thin,
    Poppins_100Thin_Italic,
    Poppins_200ExtraLight,
    Poppins_200ExtraLight_Italic,
    Poppins_300Light,
    Poppins_300Light_Italic,
    Poppins_400Regular,
    Poppins_400Regular_Italic,
    Poppins_500Medium,
    Poppins_500Medium_Italic,
    Poppins_600SemiBold,
    Poppins_600SemiBold_Italic,
    Poppins_700Bold,
    Poppins_700Bold_Italic,
    Poppins_800ExtraBold,
    Poppins_800ExtraBold_Italic,
    Poppins_900Black,
    Poppins_900Black_Italic,
  });

  if (!fontsLoaded) {
    return <AppLoading></AppLoading>;
  } else {
    return (
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          {<Image style={styles.circularimg} source={icon}></Image>}
          <View style={{ flexDirection: "column" }}>
            {<Text style={styles.hidingH1}>{SenderName}</Text>}
            {<Text style={styles.text1}>{Notificationdesc}</Text>}
            {
              <Text style={[styles.text1, { paddingTop: 10 }]}>
                {Datelabel}
              </Text>
            }
          </View>
        </View>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  circularimg: {
    width: 48,
    height: 48,
    borderRadius: 48 / 2,
    overflow: "hidden",
    alignSelf: "center",
    alignContent: "center",
    justifyContent: "center",
    zIndex: 1,
    borderWidth: 2,
  },
  container: {
    flex: 1,

    marginHorizontal: "10%",
    marginVertical: "2%",
  },
  innerContainer: {
    flexDirection: "row",
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
    color: "gray",
    borderBottomWidth: 0.2,

    borderBottomColor: Global_Colors.LightGray,
    borderColor: "transparent",
  },
  text1: {
    paddingLeft: 10,
    paddingRight: 10,
    marginRight: 30,
    fontSize: 12,
    color: "#6E6E6E",
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Poppins_500Medium",
  },

  hidingH1: {
    color: "#51AB1D",
    fontWeight: "bold",
    padding: 10,
    fontSize: 14,
    fontFamily: "Poppins_500Medium",
  },
});
