import { StyleSheet, Text, View } from "react-native";
import { Stack } from "./navigate";
import { ProfileDetailsStack, ProfileHome } from "./Stacks";

export function HomeTab() {
  return (
    <View>
      <Text>Home Tab</Text>
    </View>
  );
}

export function SearchTab() {
  return (
    <View>
      <Text>Search Tab</Text>
    </View>
  );
}

export function ProfileTab() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="home"
        component={ProfileHome}
        options={{
          headerTitleStyle: styles.header,
        }}
      />
      <Stack.Screen name="details" component={ProfileDetailsStack} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  header: {
    color: "blue",
  },
});
