/**
 * TabLayout - The bottom tab bar
 *
 * Every file in this (tabs) directory becomes a tab. The parentheses mean the
 * directory name is not part of the URL, so "index" is still "/" and "about"
 * is "/about".
 *
 * Tabs:
 * - index: The list of items
 * - about: Information about the app
 */

import React from "react";
import { Tabs } from "expo-router";
import { commonStyles, headerConfig } from "../../styles/common";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerStyle: commonStyles.headerStyle,
                headerTintColor: headerConfig.tintColor,
                tabBarActiveTintColor: "#007AFF",
                // Text-only tabs: hide the icon slot so no placeholder shows
                tabBarIcon: () => null,
                tabBarIconStyle: { display: "none" },
                tabBarLabelStyle: { fontSize: 16, fontWeight: "600" },
            }}
        >
            <Tabs.Screen name="index" options={{ title: "Items" }} />
            <Tabs.Screen name="about" options={{ title: "About" }} />
        </Tabs>
    );
}
