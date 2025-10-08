import { useNavigation, useRoute } from "@react-navigation/native";
import { Button, FlatList, Text, TouchableOpacity, View } from "react-native";

export function ProfileHome() {
  const navigation = useNavigation();

  const users = [
    {
      id: 1,
      name: "Anna Andersson",
      email: "anna@example.com",
      city: "Stockholm",
    },
    {
      id: 2,
      name: "Erik Nilsson",
      email: "erik@example.com",
      city: "Göteborg",
    },
    {
      id: 3,
      name: "Maria Svensson",
      email: "maria@example.com",
      city: "Malmö",
    },
  ];

  return (
    <View>
      <Text>Users</Text>

      <FlatList
        data={users}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("details", { user: item });
            }}
          >
            <View>
              <Text>{item.name}</Text>
              <Text>{item.email}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

interface ProfileDetailsParams {
  user: any;
}

export function ProfileDetailsStack() {
  const route = useRoute();

  // truthy
  if (!route.params) {
    return <Text>No route params defined</Text>;
  }

  const params: ProfileDetailsParams = route.params as ProfileDetailsParams;

  return (
    <View>
      <Text>{params.user.name}</Text>
      <Text>{params.user.email}</Text>
      <Text>{params.user.city}</Text>
    </View>
  );
}
