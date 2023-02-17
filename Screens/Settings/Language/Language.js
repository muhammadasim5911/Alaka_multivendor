import { Image, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import Global_Styles from "../../../utils/Global_Styles";
import Header_Notif_Global from "../../../Components/Header_Notif_Global";
import { useNavigation } from "@react-navigation/native";
import Language_Styles from "./Language_Styles";
import Checkbox from "expo-checkbox";
import Global_Colors from "../../../utils/Global_Colors";
import Button_Global from "../../../Components/Button_Global";
const Language = () => {
  const navigation = useNavigation();
  const [isChecked, setChecked] = useState(false);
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
            Title_Header={"Switch Language"}
            onPress={() => {
              navigation.navigate("Settings");
            }}
          ></Header_Notif_Global>
        </View>
      </View>
      <View style={[Global_Styles.CardView_Header_Global]}>
        <View style={{ marginVertical: "10%" }}>
          <View style={Language_Styles.section}>
            <View style={[Global_Styles.flexdirection_Row]}>
              <Image
                style={Language_Styles.icon}
                source={require("../../../assets/Language/english.png")}
              ></Image>
              <Text style={Language_Styles.paragraph}>English</Text>
            </View>

            <Checkbox
              style={Language_Styles.checkbox}
              value={isChecked}
              onValueChange={setChecked}
              color={isChecked ? Global_Colors.Green : undefined}
            />
          </View>
          <View style={Language_Styles.section}>
            <View style={[Global_Styles.flexdirection_Row]}>
              <Image
                style={Language_Styles.icon}
                source={require("../../../assets/Language/arabic.png")}
              ></Image>
              <Text style={Language_Styles.paragraph}>Arabic</Text>
            </View>

            <Checkbox
              style={Language_Styles.checkbox}
              value={isChecked}
              onValueChange={setChecked}
              color={isChecked ? Global_Colors.Green : undefined}
            />
          </View>
          <View style={Language_Styles.section}>
            <View style={[Global_Styles.flexdirection_Row]}>
              <Image
                style={Language_Styles.icon}
                source={require("../../../assets/Language/kur.png")}
              ></Image>
              <Text style={Language_Styles.paragraph}>Kurdish</Text>
            </View>

            <Checkbox
              style={Language_Styles.checkbox}
              value={isChecked}
              onValueChange={setChecked}
              color={isChecked ? Global_Colors.Green : undefined}
            />
          </View>
          <Button_Global
            Label={"Save"}
            onPress={() => {
              navigation.navigate("Settings");
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default Language;
