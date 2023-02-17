import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Styles from "../../../utils/Global_Styles";
import Header_Orders from "../../../Components/Header_Orders";
import Current_Orders_Styles from "../Current_Orders/Current_Orders_Styles";
import Global_Fonts from "../../../utils/Global_Fonts";
import Global_Colors from "../../../utils/Global_Colors";
import Button_Global from "../../../Components/Button_Global";
import { useNavigation } from "@react-navigation/native";

const Current_Orders = () => {
  const navigation = useNavigation();

  const onpressoption = () => {
    navigation.navigate("Completed_Orders");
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
            Title_Header={"Current Order"}
            onPress={() => {
              onpressoption();
            }}
          ></Header_Orders>
        </View>
      </View>

      <View style={[Global_Styles.CardView_Header_Global]}>
        <View style={{ marginTop: "2%" }}>
          <ScrollView>
            <View style={[Current_Orders_Styles.itemdetailview]}>
              <Image
                style={Current_Orders_Styles.image}
                source={require("../../../assets/Orders/order_img.png")}
              ></Image>
              <View
                style={[
                  Global_Styles.flexdirection_Row,
                  Global_Styles.Justifycontent_spaceBetween,
                  { paddingTop: "5%" },
                ]}
              >
                <Text style={[Global_Fonts.FontSemiBold, { fontSize: 12 }]}>
                  Fresh Carrots with...
                </Text>
                <Text
                  style={[
                    Global_Fonts.FontSemiBold,
                    { fontSize: 12, color: Global_Colors.Pink },
                  ]}
                >
                  United Grocery
                </Text>
              </View>
              <View
                style={[
                  Global_Styles.flexdirection_Row,
                  Global_Styles.Justifycontent_spaceBetween,
                  { paddingTop: "5%" },
                ]}
              >
                <Text
                  style={[
                    Global_Fonts.FontSemiBold,
                    Current_Orders_Styles.txt_weight,
                  ]}
                >
                  500kg
                </Text>
                <Text
                  style={[
                    Global_Fonts.FontSemiBold,
                    Current_Orders_Styles.txt_price,
                  ]}
                >
                  $200
                </Text>
              </View>
              <Text
                style={[
                  Global_Fonts.FontSemiBold,
                  Current_Orders_Styles.heading_desc,
                ]}
              >
                Description
              </Text>

              <View style={Current_Orders_Styles.desc_txt}>
                <Text
                  style={[
                    Global_Fonts.FontRegular,
                    Current_Orders_Styles.txt_weight,
                  ]}
                >
                  Lorem ipsum dolor sit amet, conscetetur adipicing elt. Nuall
                  mauris dolor, gravida a varius blandit, auctor eget purus,
                  phasellus scelerisque sapien sit amet mauris laoreet,
                  scelerique cursus, Duis ultricies eget moliis. Lorem ipsum
                  dolor sit amet, conscetetur adipicing elt. Nuall mauris dolor,
                  gravida a varius blandit, auctor eget purus, phasellus
                  scelerisque sapien sit amet mauris laoreet, scelerique cursus,
                  Duis ultricies eget moliis.
                </Text>
              </View>
              <Button_Global Label={"Start Route"} />
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default Current_Orders;
