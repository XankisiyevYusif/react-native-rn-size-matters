import {
  StyleSheet,
  View,
} from "react-native";
import { scale, verticalScale, s, vs } from "react-native-size-matters";

export default function App() {

  return (
    <View style={styles.container}>
      <View
        style={{
          width: s(300),
          height: vs(200),
          //width: scale(300),
          //height: verticalScale(200),
          backgroundColor: "orange",
        }}
      ></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
});
