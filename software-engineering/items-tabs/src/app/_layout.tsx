/**
 * RootLayout - Main app layout component using Expo Router
 *
 * This module defines the root navigation structure using Expo Router's
 * Stack navigator, and wraps everything in the ItemProvider so every screen
 * shares the same items.
 *
 * Navigation Structure:
 * - (tabs): The tabbed screens (Items and About). The tab layout draws its
 *   own header, so the stack hides its header for this group.
 * - details: Individual item details with delete functionality. It sits in
 *   the stack, outside the tabs, so it opens full screen with a back button.
 */

import React from "react";
import { Stack } from "expo-router";
import { commonStyles, headerConfig } from "../styles/common";
import { ItemProvider } from "../context/ItemContext";

export default function RootLayout() {
    return (
        <ItemProvider>
            <Stack>
                <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="details"
                    options={{
                        title: "Item Details",
                        headerStyle: commonStyles.headerStyle,
                        headerTintColor: headerConfig.tintColor,
                    }}
                />
            </Stack>
        </ItemProvider>
    );
}
