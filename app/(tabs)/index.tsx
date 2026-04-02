import { View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={style.container}>
      <Text>Meu Primeiro App</Text>
    </View>
  );
}
const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center", 
  }

});