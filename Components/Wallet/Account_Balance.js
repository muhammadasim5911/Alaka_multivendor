import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Colors from "../../utils/Global_Colors";
import Global_Fonts from "../../utils/Global_Fonts";

const Account_Balance = ({ Balance }) => {
  return (
    <View style={styles.Main}>
      <Text style={[Global_Fonts.FontMedium, styles.heading]}>
        Total Earning
      </Text>
      <Text style={[Global_Fonts.FontBold, styles.Balance]}>{Balance}</Text>
    </View>
  );
};

export default Account_Balance;

const styles = StyleSheet.create({
  Main: {
    backgroundColor: Global_Colors.Green,
    height: 100,
    width: 308,
    alignSelf: "center",
    borderRadius: 25,
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 15,
    color: Global_Colors.LightGreen,
  },
  Balance: {
    color: "white",
    fontSize: 32,
  },
});
