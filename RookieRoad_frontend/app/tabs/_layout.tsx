import { Tabs } from "expo-router";
import { Text } from "react-native";
import {
  HouseIcon ,
  CarProfileIcon ,
  FileTextIcon ,
  BooksIcon ,
  ChartBarIcon 
} from "phosphor-react-native";
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 70,
          paddingBottom: 10,
          paddingTop: 5,
          backgroundColor: "#F2A268",
          borderTopWidth: 0,
          elevation: 10,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Inicio",
          tabBarIcon: () => <HouseIcon color="#ffffff"/>,
        }}
      />

      <Tabs.Screen
        name="test"
        options={{
          title: "Test",
          tabBarIcon: () => <FileTextIcon color="#ffffff"/>,
        }}
      />

      <Tabs.Screen
        name="temario"
        options={{
          title: "Temario",
          tabBarIcon: () => <BooksIcon color="#ffffff"/>,
        }}
      />

      <Tabs.Screen
        name="progreso"
        options={{
          title: "Progreso",
          tabBarIcon: () => <ChartBarIcon color="#ffffff"/>,
        }}
      />
    </Tabs>
  );
}