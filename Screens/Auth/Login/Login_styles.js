import { StyleSheet } from "react-native";
import Global_Colors from "../../../utils/Global_Colors";
import Global_Fonts from "../../../utils/Global_Fonts";
const Login_styles = StyleSheet.create({
  Ealakalogo: {
    width: 68,
    height: 66,
    alignSelf: "center",
  },
  Circular_Img_View: {
    marginTop: "15%",
    alignSelf: "center",
  },
  Forgot_Password: {
    paddingTop: "5%",
    color: Global_Colors.Green,
  },
  SocialView: {
    width: 286,
    alignSelf: "center",
    justifyContent: "space-around",
  },
});

export default Login_styles;
