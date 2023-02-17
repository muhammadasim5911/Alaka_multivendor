import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Styles from "../../../utils/Global_Styles";
import Header_Notif_Global from "../../../Components/Header_Notif_Global";
import Header_Orders from "../../../Components/Header_Orders";
import Current_Orders_Styles from "../Current_Orders/Current_Orders_Styles";
import Global_Fonts from "../../../utils/Global_Fonts";
import Global_Colors from "../../../utils/Global_Colors";
import Button_Global from "../../../Components/Button_Global";
import { useNavigation } from "@react-navigation/native";
import Completed_Orders_Card from "../../../Components/Completed_Orders_Card";

const Completed_Orders = () => {
  const navigation = useNavigation();
  const onpressoption = () => {
    navigation.navigate("Current_Orders");
  };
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
          <Header_Orders
            Title_Header={"Completed Order"}
            onPress={() => {
              onpressoption();
            }}
          ></Header_Orders>
        </View>
      </View>

      <View style={[Global_Styles.CardView_Header_Global]}>
        <View style={{ marginTop: "2%" }}>
          <ScrollView>
            <View
              style={[
                Global_Styles.flexdirection_Row,
                Global_Styles.Justifycontent_spaceBetween,
                {
                  marginHorizontal: 32,
                  marginVertical: 30,
                },
              ]}
            >
              <Completed_Orders_Card
                Category={"Carrots"}
                Item_Name={"Red"}
                Item_Weight={"500kg"}
                Item_Price={"$200"}
                Item_Image={require("../../../assets/Orders/order_img.png")}
              />
              <Completed_Orders_Card
                Category={"ABC"}
                Item_Name={"GREEN"}
                Item_Weight={"50KG"}
                Item_Price={"$900"}
                Item_Image={require("../../../assets/Orders/order_img.png")}
              />
            </View>
            <View
              style={[
                Global_Styles.flexdirection_Row,
                Global_Styles.Justifycontent_spaceBetween,
                {
                  marginHorizontal: 32,
                  marginVertical: 30,
                },
              ]}
            >
              <Completed_Orders_Card
                Category={"Carrots"}
                Item_Name={"Red"}
                Item_Weight={"500kg"}
                Item_Price={"$200"}
                Item_Image={require("../../../assets/Orders/order_img.png")}
              />
              <Completed_Orders_Card
                Category={"ABC"}
                Item_Name={"GREEN"}
                Item_Weight={"50KG"}
                Item_Price={"$900"}
                Item_Image={require("../../../assets/Orders/order_img.png")}
              />
            </View>
            <View
              style={[
                Global_Styles.flexdirection_Row,
                Global_Styles.Justifycontent_spaceBetween,
                {
                  marginHorizontal: 32,
                  marginVertical: 30,
                },
              ]}
            >
              <Completed_Orders_Card
                Category={"Carrots"}
                Item_Name={"Red"}
                Item_Weight={"500kg"}
                Item_Price={"$200"}
                Item_Image={require("../../../assets/Orders/order_img.png")}
              />
              <Completed_Orders_Card
                Category={"ABC"}
                Item_Name={"GREEN"}
                Item_Weight={"50KG"}
                Item_Price={"$900"}
                Item_Image={require("../../../assets/Orders/order_img.png")}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default Completed_Orders;
