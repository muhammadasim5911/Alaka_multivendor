import { StyleSheet } from "react-native";
import Global_Colors from "../../../utils/Global_Colors";
const Language_Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  section: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: "2%",
    marginHorizontal: "10%",
    justifyContent: "space-between",
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
    color: "gray",
    borderBottomWidth: 0.2,

    borderBottomColor: Global_Colors.LightGray,
    borderColor: "transparent",
  },
  paragraph: {
    fontSize: 14,
    fontFamily: "Poppins_500Medium",
  },
  checkbox: {
    margin: 8,
  },
  icon: {
    height: 18,
    width: 18,
    marginRight: "17%",
  },
});
export default Language_Styles;
