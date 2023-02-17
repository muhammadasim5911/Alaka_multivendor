import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import Global_Styles from "../utils/Global_Styles";
import { Badge } from "react-native-elements";
import Global_Fonts from "../utils/Global_Fonts";

const Header_Orders = ({ Title_Header, onPress }) => {
  return (
    <View
      style={[
        Global_Styles.flexdirection_Row,
        Global_Styles.Justifycontent_spaceBetween,
        { marginHorizontal: "8%" },
      ]}
    >
      <TouchableOpacity style={{ alignSelf: "center" }}>
        <Image style={styles.backicon}></Image>
      </TouchableOpacity>

      <Text style={[Global_Fonts.FontMedium, { fontSize: 18 }]}>
        {Title_Header}
      </Text>
      <View style={styles.notification_icon_view}>
        <TouchableOpacity onPress={onPress} style={{ flexDirection: "row" }}>
          <Image
            source={require("../assets/Orders/options.png")}
            resizeMode="contain"
            style={styles.TabBarIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header_Orders;

const styles = StyleSheet.create({
  TabBarIcon: {
    height: 15,
    width: 29,
  },
  notification_icon_view: {
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
  },
  backicon: {
    height: 18.88,
    width: 10.79,
    alignSelf: "center",
  },
  badgeStyle: {
    position: "absolute",
    top: -8,
    right: -12,
  },
});
