import { Tabs } from "expo-router";
import React from "react";

const AcademicsTabsLayout = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: "Notes", headerTitleAlign: "center" }}
      />
      <Tabs.Screen
        name="papers"
        options={{ title: "Papers", headerTitleAlign: "center" }}
      />
      <Tabs.Screen
        name="labs"
        options={{ title: "Labs", headerTitleAlign: "center" }}
      />
      <Tabs.Screen
        name="books"
        options={{ title: "Books", headerTitleAlign: "center" }}
      />
    </Tabs>
  );
};

export default AcademicsTabsLayout;
