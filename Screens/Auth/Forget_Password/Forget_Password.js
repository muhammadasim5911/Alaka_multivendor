import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, { useState } from "react";
import Global_Styles from "../../../utils/Global_Styles";
import Global_Fonts from "../../../utils/Global_Fonts";
import Forgot_Password_Styles from "./Forget_Password_styles";
import Button_Global from "../../../Components/Button_Global";
import Global_Constant_txt from "../../../utils/Global_Constant_txt";
import Header_Notif_Global from "../../../Components/Header_Notif_Global";
import { useNavigation } from "@react-navigation/native";
import EditTxt_Global from "../../../Components/EditTxt_Global";

const Forget_Password = () => {
  const navigation = useNavigation();

  const [ref1, setref1] = useState(React.createRef());
  const [ref2, setref2] = useState(React.createRef());
  const [ref3, setref3] = useState(React.createRef());
  const [ref4, setref4] = useState(React.createRef());
  const [ref5, setref5] = useState(React.createRef());

  const [pin1, setpin1] = useState("");
  const [pin2, setpin2] = useState("");
  const [pin3, setpin3] = useState("");
  const [pin4, setpin4] = useState("");
  const [pin5, setpin5] = useState("");

  const presshandler = () => {
    Keyboard.dismiss();
  };
  const submit_handler = () => {
    navigation.navigate("Login");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == "ios" ? "padding" : ""}
      style={Global_Styles.Flex_One}
    >
      <TouchableWithoutFeedback onPress={() => presshandler()}>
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
                Title_Header={"Enter New Password?"}
                onPress={() => {
                  navigation.goBack();
                }}
              ></Header_Notif_Global>
            </View>
          </View>
          <View style={[Global_Styles.CardView_Header_Global]}>
            <View style={Forgot_Password_Styles.editxts_view}>
              <EditTxt_Global
                Label="New Password"
                icon={require("../../../assets/login/email_icon.png")}
                password={true}
                onChangeText={(Text) => {}}
              ></EditTxt_Global>
              <EditTxt_Global
                Label="Confirm New Password"
                icon={require("../../../assets/login/email_icon.png")}
                password={true}
                onChangeText={(Text) => {}}
              ></EditTxt_Global>
            </View>
            <View style={Forgot_Password_Styles.Main_container}>
              <Button_Global
                Label={"Submit"}
                onPress={() => {
                  submit_handler();
                }}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Forget_Password;
