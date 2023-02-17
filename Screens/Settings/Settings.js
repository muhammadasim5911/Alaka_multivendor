import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Styles from "../../utils/Global_Styles";
import Header_Notif_Global from "../../Components/Header_Notif_Global";
import { useNavigation } from "@react-navigation/native";
import Settings_List_Items from "../../Components/Settings/Settings_List_Items";
import Settings_Styles from "./Settings_Styles";

const Settings = () => {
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
            Title_Header={"Settings"}
            onPress={() => {
              navigation.goBack();
            }}
          ></Header_Notif_Global>
        </View>
      </View>
      <View style={[Global_Styles.CardView_Header_Global]}>
        <View style={Settings_Styles.listView}>
          <Settings_List_Items
            Icon={require("../../assets/Settings/profile.png")}
            Label={"Profile"}
            OnPress={() => {
              navigation.navigate("Profile");
            }}
          />
          <Settings_List_Items
            Icon={require("../../assets/Settings/lock.png")}
            Label={"Change Password"}
            OnPress={() => {
              navigation.navigate("Forget_Password");
            }}
          />
          <Settings_List_Items
            Icon={require("../../assets/Settings/lang.png")}
            Label={"Languages"}
            OnPress={() => {
              navigation.navigate("Language");
            }}
          />
          <Settings_List_Items
            Icon={require("../../assets/Settings/privacy.png")}
            Label={"Privacy Policy"}
            OnPress={() => {
              navigation.navigate("Privacy_Policy");
            }}
          />
          <Settings_List_Items
            Icon={require("../../assets/Settings/terms.png")}
            Label={"Terms & Conditions"}
            OnPress={() => {
              navigation.navigate("Terms_Conditions");
            }}
          />
          <Settings_List_Items
            Icon={require("../../assets/Settings/logout.png")}
            Label={"Logout"}
            OnPress={() => {
              navigation.navigate("Login");
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default Settings;
