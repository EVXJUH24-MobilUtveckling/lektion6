import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { Tab } from "./exercises/navigate";
import { HomeTab, ProfileTab, SearchTab } from "./exercises/Tabs";
import { MaterialIcons } from "@expo/vector-icons";
import { apiRequestWithTimeout, RetryRequest } from "./api/product";

export default function App() {
  const request = new RetryRequest(
    "https://dummyjjkkjson.com/products/addko",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "",
        price: 4,
      }),
    },
    3,
    5000
  );

  // API requests -> Anthropic/Claude

  /*request.send(
    (res) => console.log(res),
    (err) => console.error(err),
    (retry) => console.log("Retry: ", retry)
  );*/

  apiRequestWithTimeout(1000)
    .then((res) => console.log(res))
    .catch((err) => console.error(err));

  /*request
    .send((retry) => {
      console.log("Retry: ", retry);
    })
    .then((res) => console.log(res))
    .catch((err) => console.error(err));*/

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen
          name="home"
          component={HomeTab}
          options={{
            title: "Home",
            tabBarIcon: ({ focused, color, size }) => (
              <MaterialIcons name="home" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="search"
          component={SearchTab}
          options={{
            title: "Search",
            tabBarIcon: ({ focused, color, size }) => (
              <MaterialIcons name="search" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="profile"
          component={ProfileTab}
          options={{
            title: "Profile",
            tabBarIcon: ({ focused, color, size }) => (
              <MaterialIcons name="person-3" color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
