import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React from "react";
import EditTxt_Global from "../../../../Components/EditTxt_Global";
import Global_Fonts from "../../../../utils/Global_Fonts";
import Button_Global from "../../../../Components/Button_Global";
import Button_Social_Global from "../../../../Components/Button_Social_Global";
import { useNavigation } from "@react-navigation/native";
import Global_Styles from "../../../../utils/Global_Styles";
import Edit_Profile_Styles from "./Edit_Profile_Styles";

const Edit_Profile = () => {
  const navigation = useNavigation();

  const presshandler = () => {
    Keyboard.dismiss();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == "ios" ? "padding" : ""}
      style={Global_Styles.Flex_One}
    >
      <TouchableWithoutFeedback onPress={() => presshandler()}>
        <ScrollView style={Global_Styles.Container}>
          <View
            style={[
              Global_Styles.Flex_One,
              Global_Styles.Aligncontent_Center,
              Global_Styles.Justifycontent_Center,
            ]}
          >
            <View
              style={[
                Global_Styles.Circular_View,
                Global_Styles.Aligncontent_Center,
                Global_Styles.Justifycontent_Center,
                Edit_Profile_Styles.Circular_Img_View,
              ]}
            >
              <Image
                style={Edit_Profile_Styles.Ealakalogo}
                source={require("../../../../assets/Settings/profile.png")}
              ></Image>
            </View>
          </View>

          <View style={[Global_Styles.CardView_Global, { marginTop: "2%" }]}>
            <EditTxt_Global
              Label="First Name"
              icon={require("../../../../assets/Edit_Profile/username_icon.png")}
              password={false}
            />
            <EditTxt_Global
              Label="Last Name"
              icon={require("../../../../assets/Edit_Profile/username_icon.png")}
              password={true}
              onChangeText={(Text) => {}}
            ></EditTxt_Global>
            <EditTxt_Global
              Label="Email"
              icon={require("../../../../assets/Edit_Profile/email_icon.png")}
              password={true}
              onChangeText={(Text) => {}}
            ></EditTxt_Global>
            <EditTxt_Global
              Label="Driving License *"
              icon={require("../../../../assets/Edit_Profile/driving_icon.png")}
              password={true}
              onChangeText={(Text) => {}}
            ></EditTxt_Global>
            <EditTxt_Global
              Label="Vehicle Number *"
              icon={require("../../../../assets/Edit_Profile/vehicle_icon.png")}
              password={true}
              onChangeText={(Text) => {}}
            ></EditTxt_Global>
            <Button_Global
              Label={"Submit"}
              onPress={() => {
                navigation.navigate("Login");
              }}
            />
            <View
              style={[
                Global_Styles.flexdirection_Row,
                Edit_Profile_Styles.SocialView,
              ]}
            ></View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Edit_Profile;
