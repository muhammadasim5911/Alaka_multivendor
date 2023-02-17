import { View, Text } from "react-native";
import React from "react";

import Login from "../Screens/Auth/Login/Login";
import Forget_Password from "../Screens/Auth/Forget_Password/Forget_Password";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Otp_Screen from "../Screens/Auth/Otp_Screen/Otp_Screen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { CustomTabBar } from "../Components/CustomTabBar";
import Current_Orders from "../Screens/Orders/Current_Orders/Current_Orders";
import Wallet from "../Screens/Wallet/Wallet";
import Settings from "../Screens/Settings/Settings";
import Completed_Orders from "../Screens/Orders/Completed_Orders/Completed_Orders";
import Profile from "../Screens/Settings/Profile/Profile";
import Edit_Profile from "../Screens/Settings/Profile/Edit_Profile/Edit_Profile";
import Language from "../Screens/Settings/Language/Language";
import Privacy_Policy from "../Screens/Settings/Privacy_Policy/Privacy_Policy";
import Terms_Conditions from "../Screens/Settings/Terms_Conditions/Terms_Conditions";
import Notifications from "../Screens/Settings/Notifications/Notifications";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Main_Navigation() {
  return (
    <NavigationContainer independent={true}>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false, gestureEnabled: false }}
      >
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Otp_Screen" component={Otp_Screen} />
        <Stack.Screen name="Forget_Password" component={Forget_Password} />
        <Stack.Screen
          name="BottomTabNavigation"
          component={BottomTabNavigation}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export const BottomTabNavigation = ({ navigation, route }) => {
  return (
    <Tab.Navigator
      initialRouteName="Current_Orders"
      screenOptions={{
        tabBarShowLabel: true,
        headerShown: false,
        gestureEnabled: false,
        tabBarStyle: { border: "none" },
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Current_Orders" component={Current_Orders} />
      <Tab.Screen name="Completed_Orders" component={Completed_Orders} />
      <Tab.Screen name="Profile" component={Profile} />
      <Tab.Screen name="Edit_Profile" component={Edit_Profile} />
      <Tab.Screen name="Language" component={Language} />
      <Tab.Screen name="Privacy_Policy" component={Privacy_Policy} />
      <Tab.Screen name="Terms_Conditions" component={Terms_Conditions} />
      <Tab.Screen name="Notifications" component={Notifications} />

      <Tab.Screen name="Wallet" component={Wallet} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
};

export default Main_Navigation;
