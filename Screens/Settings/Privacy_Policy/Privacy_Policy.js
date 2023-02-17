import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Styles from "../../../utils/Global_Styles";
import Header_Notif_Global from "../../../Components/Header_Notif_Global";
import { useNavigation } from "@react-navigation/native";
import Privacy_Policy_Styles from "./Privacy_Policy_Styles";

const Privacy_Policy = () => {
  const navigation = useNavigation();
  return (
    <View style={Global_Styles.Container}>
      <View
        style={[
          Global_Styles.Flex_One,
          Global_Styles.Aligncontent_Center,
          Global_Styles.Justifycontent_Center,
        ]}
      >
        <View
          style={[
            Global_Styles.Aligncontent_Center,
            Global_Styles.Justifycontent_Center,
          ]}
        >
          <Header_Notif_Global
            Title_Header={"Privacy Policy"}
            onPress={() => {
              navigation.navigate("Settings");
            }}
          ></Header_Notif_Global>
        </View>
      </View>
      <View style={[Global_Styles.CardView_Header_Global]}>
        <View style={Privacy_Policy_Styles.TextView}>
          <Text>
            Lorem Ipsum dolor sit amet, consecteture asispiscing elit. Sed dolor
            enim, Bibendum sed justo quis, accumsan eletfend mi. Morbi volutpat,
            dui feugiat pretium. UllamcorperLorem Ipsum dolor sit amet,
            consecteture asispiscing elit. Sed dolor enim, Bibendum sed justo
            quis, accumsan eletfend mi. Morbi volutpat, dui feugiat. pretium
            ullamcorper Lorem Ipsum dolor sit amet, consecteture asispiscing
            elit. Sed dolor enim, Bibendum sed justo quis, accumsan eletfend mi.
            Morbi volutpat, dui feugiat pretium ullamcorperLorem Ipsum dolor sit
            amet, consecteture asispiscing elit. Sed dolor enim, Bibendum sed
            justo quis, accumsan eletfend mi. Morbi volutpat, dui feugiat
            pretium ullamcorper. Lorem Ipsum dolor sit amet, consecteture
            asispiscing elit. Sed dolor enim, Bibendum sed justo quis, accumsan
            eletfend mi. Morbi volutpat, dui feugiat pretium ullamcorperLorem
            Ipsum dolor sit amet, Lorem Ipsum dolor sit amet, consecteture
            asispiscing elit. Sed dolor enim, Bibendum sed justo quis, accumsan
            eletfend mi. Morbi volutpat, dui feugiat pretium ullamcorperLorem
            Ipsum dolor sit amet, consecteture asispiscing elit. Sed dolor enim,
            Bibendum sed justo quis, accumsan eletfend mi. Morbi volutpat, dui
            feugiat
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Privacy_Policy;
