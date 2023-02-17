import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Styles from "../../utils/Global_Styles";
import Header_Notif_Global from "../../Components/Header_Notif_Global";
import { useNavigation } from "@react-navigation/native";
import Account_Balance from "../../Components/Wallet/Account_Balance";

const Wallet = () => {
  const navigation = useNavigation();
  return (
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
            Title_Header={"My Wallet"}
            onPress={() => {
              navigation.navigate("Current_Orders");
            }}
          ></Header_Notif_Global>
        </View>
      </View>
      <View style={[Global_Styles.CardView_Header_Global]}>
        <View style={{ marginTop: "5%" }}>
          <ScrollView>
            <Account_Balance Balance={"$2000"} />
            <Text style={{ alignSelf: "center" }}>Recent Transactions</Text>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default Wallet;

const styles = StyleSheet.create({});
