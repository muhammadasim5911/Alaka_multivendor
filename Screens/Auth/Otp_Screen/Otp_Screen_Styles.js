import { StyleSheet } from "react-native";
import Global_Colors from "../../../utils/Global_Colors";
import Otp_Screen from "./Otp_Screen";
const Otp_Screen_Styles = StyleSheet.create({
  img: {
    width: 346,
    height: 265.63,
    alignSelf: "center",
  },
  txt_otp: { fontSize: 17, alignSelf: "center", marginTop: "5%" },

  txt_des: {
    fontSize: 12,
    textAlign: "center",
    paddingHorizontal: "5%",
  },

  text_inputOTP: {
    marginTop: 5,
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,

    marginLeft: "3%",
    width: 43,
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    height: 45,
    color: "gray",
    borderBottomWidth: 3,
    borderBottomColor: Global_Colors.Green,
    borderColor: "transparent",
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
  },

  resendotp: {
    marginTop: 20,
    color: Global_Colors.Blue,
    fontSize: 14,
    alignSelf: "center",
  },
});
export default Otp_Screen_Styles;
