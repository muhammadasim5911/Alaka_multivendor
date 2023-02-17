import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import Global_Styles from "../../../utils/Global_Styles";
import Header_Notif_Global from "../../../Components/Header_Notif_Global";
import Profile_Styles from "./Profile_Styles";
import Profile_List_Items from "../../../Components/Profile/Profile_List_Items";
import { useNavigation } from "@react-navigation/native";

const Profile = () => {
  const navigation = useNavigation();
  const onpressedit = () => {
    navigation.navigate("Edit_Profile");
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
          <View
            style={[Global_Styles.flexdirection_Row, Profile_Styles.HeaderView]}
          >
            <View style={Global_Styles.circularimg}>
              <Image
                style={Profile_Styles.profileimage}
                source={require("../../../assets/Settings/profile.png")}
              ></Image>
            </View>

            <Text style={Profile_Styles.username}>David Johnson</Text>
          </View>
        </View>
      </View>
      <View style={[Global_Styles.CardView_Header_Global]}>
        <TouchableOpacity
          onPress={() => {
            onpressedit();
          }}
        >
          <Image
            style={Profile_Styles.Icon_Edit}
            source={require("../../../assets/Profile/edit.png")}
          ></Image>
        </TouchableOpacity>

        <View style={Profile_Styles.detailView}>
          <Profile_List_Items
            Icon={require("../../../assets/Profile/email.png")}
            Label={"Email"}
            Detail={"davidjohn@abc.com"}
          />
          <Profile_List_Items
            Icon={require("../../../assets/Profile/phone.png")}
            Label={"Phone Number"}
            Detail={"+34 - 08 000 000"}
          />
          <Profile_List_Items
            Icon={require("../../../assets/Profile/driving.png")}
            Label={"Driving License"}
            Detail={"458"}
          />
          <Profile_List_Items
            Icon={require("../../../assets/Profile/vehicleno.png")}
            Label={"Vehicle Number"}
            Detail={"465464"}
          />
        </View>
      </View>
    </View>
  );
};

export default Profile;
