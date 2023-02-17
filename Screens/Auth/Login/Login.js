import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React from "react";
import Global_Styles from "../../../utils/Global_Styles";
import Login_styles from "./Login_styles";
import EditTxt_Global from "../../../Components/EditTxt_Global";
import Global_Fonts from "../../../utils/Global_Fonts";
import Button_Global from "../../../Components/Button_Global";
import Button_Social_Global from "../../../Components/Button_Social_Global";
import { useNavigation } from "@react-navigation/native";
import Global_Colors from "../../../utils/Global_Colors";
import { SafeAreaProvider } from "react-native-safe-area-context";

const Login = () => {
  const navigation = useNavigation();

  const presshandler = () => {
    Keyboard.dismiss();
  };
  const forget_pass_handler = () => {
    navigation.navigate("Otp_Screen");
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
                Global_Styles.Circular_View,
                Global_Styles.Aligncontent_Center,
                Global_Styles.Justifycontent_Center,
                Login_styles.Circular_Img_View,
              ]}
            >
              <Image
                style={Login_styles.Ealakalogo}
                source={require("../../../assets/login/EalakaLogo.png")}
              ></Image>
            </View>
          </View>

          <View style={Global_Styles.CardView_Global}>
            <EditTxt_Global
              Label="Email"
              icon={require("../../../assets/login/email_icon.png")}
              password={false}
            />
            <EditTxt_Global
              Label="Password"
              icon={require("../../../assets/login/pass_icon.png")}
              password={true}
              onChangeText={(Text) => {}}
            ></EditTxt_Global>
            <TouchableOpacity
              onPress={() => {
                forget_pass_handler();
              }}
            >
              <Text
                style={[
                  Global_Styles.Selfalign_Center,
                  Login_styles.Forgot_Password,
                  Global_Fonts.FontSemiBold,
                ]}
              >
                Forgot Password?
              </Text>
            </TouchableOpacity>

            <Button_Global
              Label={"Sign In "}
              onPress={() => {
                navigation.navigate("BottomTabNavigation");
              }}
            />
            <View
              style={[Global_Styles.flexdirection_Row, Login_styles.SocialView]}
            >
              <Button_Social_Global
                Label={"Google "}
                onPress={() => {}}
                icon={require("../../../assets/login/google.png")}
              />
              <Button_Social_Global
                Label={"Facebook "}
                onPress={() => {}}
                icon={require("../../../assets/login/fb.png")}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Login;
