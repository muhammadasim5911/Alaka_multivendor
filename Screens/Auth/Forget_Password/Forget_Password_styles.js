import { StyleSheet } from "react-native";
import Global_Colors from "../../../utils/Global_Colors";
const Forgot_Password_Styles = StyleSheet.create({
  Main_container: {
    marginTop: "5%",
  },
  editxts_view: {
    marginTop: "15%",
  },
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
  centeredview: {
    flex: 1,
    paddingTop: 80,
    alignItems: "center",
    backgroundColor: "#00000099",
  },

  text: {
    color: "#51AB1D",
    fontSize: 21,
    marginTop: "15%",
    fontFamily: "Poppins_500Medium",
  },
  absolute: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  text_style_name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
    marginTop: "5%",
  },
  text_style_name_change: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#51AB1D",
    fontFamily: "Poppins_500Medium",
    marginTop: 10,
  },

  text_input: {
    marginTop: 5,
    borderRadius: 5,
    padding: 12,
    width: 286,
    height: 45,
    color: "gray",
    borderWidth: 1,
    borderColor: "#E4E9F3",
    fontSize: 12,
    fontFamily: "Poppins_500Medium",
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

  modalView: {
    width: "85%",
    height: "62%",
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 10,
    shadowColor: "black",
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.57,
    shadowRadius: 15.19,

    elevation: 23,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: "#F194FF",
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
  resendotp: {
    marginTop: 20,
    color: Global_Colors.Blue,
    fontSize: 14,
    alignSelf: "center",
  },
  text_input_mobile: {
    marginTop: 5,
    borderRadius: 5,
    width: 286,
    height: 45,
    color: "gray",
    borderWidth: 1,
    borderColor: "#E4E9F3",
    fontSize: 12,
    fontFamily: "Poppins_500Medium",
  },
  Button: {
    marginTop: 20,
    height: 50,
    borderColor: "black",
    borderRadius: 4,
    backgroundColor: "#53ab1b",
    width: 286,
    alignContent: "center",
    alignItems: "center",
    padding: 10,
  },
  child_view: {
    flex: 1,
    marginTop: "10%",
    alignContent: "center",
    alignSelf: "center",
  },
  logoViewStyle: {},
});
export default Forgot_Password_Styles;
