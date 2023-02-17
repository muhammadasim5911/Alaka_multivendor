import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Fonts from "../../../utils/Global_Fonts";

const Profile_Styles = StyleSheet.create({
  username: {
    alignSelf: "center",
    justifyContent: "center",
    paddingLeft: "5%",
    fontSize: 18,
    fontFamily: "Poppins_500Medium",
  },
  HeaderView: {
    marginHorizontal: "12%",
  },
  profileimage: {
    height: 63,
    width: 63,
  },
  detailView: {
    marginVertical: "2%",
  },
  Icon_Edit: {
    alignSelf: "flex-end",
    marginHorizontal: "5%",
    marginTop: "5%",
    height: 39,
    width: 39,
  },
});

export default Profile_Styles;
