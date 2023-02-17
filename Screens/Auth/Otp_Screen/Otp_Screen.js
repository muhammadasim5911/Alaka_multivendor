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
import Button_Global from "../../../Components/Button_Global";
import Global_Constant_txt from "../../../utils/Global_Constant_txt";
import Otp_Screen_Styles from "./Otp_Screen_Styles";
import { useNavigation } from "@react-navigation/native";

const Otp_Screen = () => {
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
  const submit_btn_handler = () => {
    navigation.navigate("Forget_Password");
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
              <Image
                style={Otp_Screen_Styles.img}
                source={require("../../../assets/forget_password/img_forgot.png")}
              ></Image>
            </View>
          </View>
          <View style={Global_Styles.CardView_Global_flex1}>
            <Text style={[Global_Fonts.FontMedium, Otp_Screen_Styles.txt_otp]}>
              Enter OTP Code
            </Text>

            <Text style={[Global_Fonts.FontRegular, Otp_Screen_Styles.txt_des]}>
              {Global_Constant_txt.Txt_otp_des}
            </Text>
            <View
              style={[
                Global_Styles.flexdirection_Row,
                { justifyContent: "center", marginBottom: "2%" },
              ]}
            >
              <View style={Otp_Screen_Styles.text_inputOTP}>
                <TextInput
                  style={[Global_Fonts.FontSemiBold, { fontSize: 18 }]}
                  ref={ref1}
                  useRef={ref1}
                  value={pin1}
                  keyboardType="phone-pad"
                  maxLength={1}
                  onChangeText={(value) => {
                    // this.setState({ pin1: value });
                    setpin1(value);
                    if (value) {
                      ref2.current.focus();
                    }
                  }}
                ></TextInput>
              </View>
              <View style={Otp_Screen_Styles.text_inputOTP}>
                <TextInput
                  style={[Global_Fonts.FontSemiBold, { fontSize: 18 }]}
                  ref={ref2}
                  value={pin2}
                  keyboardType="phone-pad"
                  maxLength={1}
                  onKeyPress={(e) => {
                    if (e.nativeEvent.key === "Backspace") {
                      if (pin2 == "") {
                        ref1.current.focus();
                      }
                    }
                  }}
                  onChangeText={(value) => {
                    // this.setState({ pin2: value });
                    setpin2(value);
                    if (value) {
                      ref3.current.focus();
                    }
                  }}
                ></TextInput>
              </View>
              <View style={Otp_Screen_Styles.text_inputOTP}>
                <TextInput
                  style={[Global_Fonts.FontSemiBold, { fontSize: 18 }]}
                  ref={ref3}
                  value={pin3}
                  keyboardType="phone-pad"
                  maxLength={1}
                  onKeyPress={(e) => {
                    if (e.nativeEvent.key === "Backspace") {
                      if (pin3 == "") {
                        ref2.current.focus();
                      }
                    }
                  }}
                  onChangeText={(value) => {
                    //  this.setState({ pin3: value });
                    setpin3(value);
                    if (value) {
                      ref4.current.focus();
                    }
                  }}
                ></TextInput>
              </View>

              <View style={Otp_Screen_Styles.text_inputOTP}>
                <TextInput
                  style={[Global_Fonts.FontSemiBold, { fontSize: 18 }]}
                  ref={ref4}
                  value={pin4}
                  keyboardType="phone-pad"
                  maxLength={1}
                  onKeyPress={(e) => {
                    if (e.nativeEvent.key === "Backspace") {
                      if (pin4 == "") {
                        ref3.current.focus();
                      }
                    }
                  }}
                  onChangeText={(value) => {
                    //this.setState({ pin4: value });
                    setpin4(value);
                    if (value) {
                      ref5.current.focus();
                    }
                  }}
                ></TextInput>
              </View>
              <View style={Otp_Screen_Styles.text_inputOTP}>
                <TextInput
                  style={[Global_Fonts.FontSemiBold, { fontSize: 18 }]}
                  ref={ref5}
                  value={pin5}
                  keyboardType="phone-pad"
                  maxLength={1}
                  onKeyPress={(e) => {
                    if (e.nativeEvent.key === "Backspace") {
                      if (pin5 == "") {
                        ref4.current.focus();
                      }
                    }
                  }}
                  onChangeText={(value) => {
                    //this.setState({ pin4: value });
                    setpin5(value);
                  }}
                ></TextInput>
              </View>
            </View>

            <Button_Global
              Label={"Submit"}
              onPress={() => {
                submit_btn_handler();
              }}
            />

            <Text
              style={[Otp_Screen_Styles.resendotp, Global_Fonts.FontMedium]}
            >
              Resend OTP
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Otp_Screen;
