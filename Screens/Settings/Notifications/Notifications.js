import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";
import Global_Styles from "../../../utils/Global_Styles";
import Header_Notif_Global from "../../../Components/Header_Notif_Global";
import { useNavigation } from "@react-navigation/native";
import Notification_List_Item from "../../../Components/Notification/Notification_List_Item";

const Notifications = () => {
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
            Title_Header={"Notifications"}
            onPress={() => {
              navigation.navigate("Settings");
            }}
          ></Header_Notif_Global>
        </View>
      </View>
      <View style={[Global_Styles.CardView_Header_Global]}>
        <View style={{ marginTop: "2%" }}>
          <ScrollView>
            <Notification_List_Item
              icon={require("../../../assets/Notifications/img.png")}
              SenderName={"Asim"}
              Datelabel={"Apr 13, 2022 at 10:41 AM"}
              Notificationdesc={
                "Jonathan Smith placed an order for freshbroccoli in zone 1. "
              }
            />
            <Notification_List_Item
              icon={require("../../../assets/Notifications/img2.png")}
              SenderName={"Asim"}
              Datelabel={"Apr 13, 2022 at 10:41 AM"}
              Notificationdesc={
                "Jonathan Smith placed an order for freshbroccoli in zone 1. "
              }
            />
            <Notification_List_Item
              icon={require("../../../assets/Notifications/img2.png")}
              SenderName={"Asim"}
              Datelabel={"Apr 13, 2022 at 10:41 AM"}
              Notificationdesc={
                "Jonathan Smith placed an order for freshbroccoli in zone 1. "
              }
            />
            <Notification_List_Item
              icon={require("../../../assets/Notifications/img.png")}
              SenderName={"Asim"}
              Datelabel={"Apr 13, 2022 at 10:41 AM"}
              Notificationdesc={
                "Jonathan Smith placed an order for freshbroccoli in zone 1. "
              }
            />
            <Notification_List_Item
              icon={require("../../../assets/Settings/profile.png")}
              SenderName={"Asim"}
              Datelabel={"Apr 13, 2022 at 10:41 AM"}
              Notificationdesc={
                "Jonathan Smith placed an order for freshbroccoli in zone 1. "
              }
            />
            <Notification_List_Item
              icon={require("../../../assets/Notifications/img2.png")}
              SenderName={"Asim"}
              Datelabel={"Apr 13, 2022 at 10:41 AM"}
              Notificationdesc={
                "Jonathan Smith placed an order for freshbroccoli in zone 1. "
              }
            />
            <Notification_List_Item
              icon={require("../../../assets/Notifications/img.png")}
              SenderName={"Asim"}
              Datelabel={"Apr 13, 2022 at 10:41 AM"}
              Notificationdesc={
                "Jonathan Smith placed an order for freshbroccoli in zone 1. "
              }
            />
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default Notifications;
