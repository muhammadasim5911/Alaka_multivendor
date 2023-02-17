import { StyleSheet, Text, View } from "react-native";
import React from "react";

const language_List_Item = ({ Icon, Label }) => {
  return (
    <View style={styles.section}>
      <View style={[Global_Styles.flexdirection_Row]}>
        <Image
          style={styles.icon}
          source={require("../../../assets/Language/english.png")}
        ></Image>
        <Text style={styles.paragraph}>English</Text>
      </View>

      <Checkbox
        style={styles.checkbox}
        value={isChecked}
        onValueChange={setChecked}
        color={isChecked ? Global_Colors.Green : undefined}
      />
    </View>
  );
};

export default language_List_Item;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  section: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: "2%",
    marginHorizontal: "10%",
    justifyContent: "space-between",
  },
  paragraph: {
    fontSize: 15,
  },
  checkbox: {
    margin: 8,
  },
  icon: {
    height: 18,
    width: 18,
  },
});
