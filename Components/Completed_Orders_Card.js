import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Styles from "../utils/Global_Styles";
import Global_Fonts from "../utils/Global_Fonts";
import Global_Colors from "../utils/Global_Colors";
import Button_Global from "./Button_Global";
import Button_View_Order from "./Button_View_Order";

const Completed_Orders_Card = ({
  Category,
  Item_Name,
  Item_Weight,
  Item_Price,
  Item_Image,
}) => {
  return (
    <View style={[Global_Styles.CardView_View_Order, { marginTop: "2%" }]}>
      <Image style={styles.image} source={Item_Image}></Image>

      <Text
        style={[
          Global_Fonts.FontSemiBold,
          { fontSize: 12, color: Global_Colors.Pink },
        ]}
      >
        {Category}
      </Text>
      <Text style={[Global_Fonts.FontSemiBold, { fontSize: 12 }]}>
        {Item_Name}
      </Text>
      <View
        style={[
          Global_Styles.flexdirection_Row,
          Global_Styles.Justifycontent_spaceBetween,
          { paddingTop: "5%" },
        ]}
      >
        <Text style={[Global_Fonts.FontSemiBold, styles.txt_weight]}>
          {Item_Weight}
        </Text>
        <Text style={[Global_Fonts.FontSemiBold, styles.txt_price]}>
          {Item_Price}
        </Text>
      </View>

      <Button_View_Order Label={"View Order"} />
    </View>
  );
};

export default Completed_Orders_Card;
const styles = StyleSheet.create({
  image: {
    height: 111,
    width: 134,
    marginTop: "7%",
  },
  desc_txt: {
    width: "100%",
    height: 101,
  },
  heading_desc: {
    fontSize: 18,
    color: Global_Colors.DarkBlue,
  },
  Image_View: {
    marginHorizontal: 20,
    marginVertical: 32,
  },
  itemdetailview: {
    marginHorizontal: 31,
    marginVertical: 32,
  },
  txt_weight: { fontSize: 12, color: Global_Colors.LightGray },
  txt_price: { fontSize: 12, color: Global_Colors.Green },
});
