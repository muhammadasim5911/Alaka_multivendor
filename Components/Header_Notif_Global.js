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
import { useNavigation } from "@react-navigation/native";

const Header_Notif_Global = ({ Title_Header, onPress }) => {
  const navigation = useNavigation();
  return (
    <View
      style={[
        Global_Styles.flexdirection_Row,
        Global_Styles.Justifycontent_spaceBetween,
        { marginHorizontal: "8%" },
      ]}
    >
      <TouchableOpacity style={{ alignSelf: "center" }} onPress={onPress}>
        <Image
          style={styles.backicon}
          source={require("../assets/back.png")}
        ></Image>
      </TouchableOpacity>

      <Text style={[Global_Fonts.FontMedium, { fontSize: 18 }]}>
        {Title_Header}
      </Text>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("Notifications");
        }}
        style={styles.notification_icon_view}
      >
        <View style={{ flexDirection: "row" }}>
          <Image
            source={require("../assets/notification_icon.png")}
            resizeMode="contain"
            style={styles.TabBarIcon}
          />
          <Badge
            value="2"
            status="error"
            badgeStyle={{ backgroundColor: "#51AB1D" }}
            containerStyle={styles.badgeStyle}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Header_Notif_Global;

const styles = StyleSheet.create({
  TabBarIcon: {
    height: 19.72,
    width: 19.72,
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
