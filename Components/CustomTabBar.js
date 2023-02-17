import * as React from "react";
import { View, Image, Pressable, Text, StyleSheet } from "react-native";
import { Badge } from "react-native-elements";
import Global_Styles from "../utils/Global_Styles";
import Global_Colors from "../utils/Global_Colors";
export const CustomTabBar = ({ navigation, route }) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.childContainer}>
        <Pressable
          style={styles.Pressable_view}
          hitSlop={40}
          onPress={() => {
            navigation.navigate("BottomTabNavigation", {
              screen: "Settings",
            });
          }}
        >
          <Image
            source={require("../assets/TabBar/settings.png")}
            resizeMode="contain"
            style={Global_Styles.TabBarIcon}
          />

          <Text style={styles.tabtxt}>Settings</Text>
        </Pressable>
      </View>

      <View style={styles.childContainer}>
        <Pressable
          style={styles.Pressable_view}
          hitSlop={20}
          onPress={() => {
            navigation.navigate("BottomTabNavigation", {
              screen: "Current_Orders",
            });
          }}
        >
          <Image
            source={require("../assets/TabBar/orders.png")}
            resizeMode="contain"
            style={Global_Styles.TabBarIcon}
          />
          <Text style={styles.tabtxt}>Orders</Text>
        </Pressable>
      </View>

      <View style={styles.childContainer}>
        <Pressable
          style={styles.Pressable_view}
          hitSlop={20}
          onPress={() => {
            navigation.navigate("Wallet");
          }}
        >
          <View style={{ flexDirection: "row" }}>
            <Image
              source={require("../assets/TabBar/wallet.png")}
              resizeMode="contain"
              style={Global_Styles.TabBarIcon}
            />
            <Badge
              value="$20"
              status="error"
              badgeStyle={{ backgroundColor: Global_Colors.Green }}
              containerStyle={styles.badgeStyle}
            />
          </View>

          <Text style={styles.tabtxt}>Wallet</Text>
        </Pressable>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    height: "7%",
    alignContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "white",
    shadowColor: Global_Colors.dropshedow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 10,
  },
  badgeStyle: {
    position: "absolute",
    top: -7,
    right: -26,
  },
  childContainer: {
    marginTop: "2%",

    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
  },
  Pressable_view: {
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
  },
  tabtxt: {
    fontFamily: "Poppins_500Medium",
    fontSize: 10,
    paddingTop: "0.7%",
  },
});
