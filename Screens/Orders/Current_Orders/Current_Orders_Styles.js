import { StyleSheet } from "react-native";
import Global_Colors from "../../../utils/Global_Colors";
const Current_Orders_Styles = StyleSheet.create({
  image: {
    height: 259,
    width: "100%",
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
  txt_weight: { fontSize: 13, color: Global_Colors.LightGray },
  txt_price: { fontSize: 15, color: Global_Colors.Green },
});
export default Current_Orders_Styles;
