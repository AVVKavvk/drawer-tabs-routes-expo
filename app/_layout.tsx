import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer screenOptions={{ headerTitleAlign: "center" }}>
        {/* Main Home Screen */}
        <Drawer.Screen
          name="index"
          options={{ drawerLabel: "Home", title: "Home" }}
        />

        {/* The Tab Groups as Drawer Items */}
        <Drawer.Screen
          name="(academics-tabs)"
          options={{ drawerLabel: "Academics", title: "Academics" }}
        />
        <Drawer.Screen
          name="(placement-tabs)"
          options={{ drawerLabel: "Placement", title: "Placement" }}
        />

        {/* Hide internal stack routes from showing in the Drawer menu */}
        <Drawer.Screen
          name="note/[sem]"
          options={{ drawerItemStyle: { display: "none" }, title: "Notes" }}
        />
        <Drawer.Screen
          name="lab/[sem]"
          options={{ drawerItemStyle: { display: "none" }, title: "Labs" }}
        />
        <Drawer.Screen
          name="paper/[sem]"
          options={{ drawerItemStyle: { display: "none" }, title: "Papers" }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
