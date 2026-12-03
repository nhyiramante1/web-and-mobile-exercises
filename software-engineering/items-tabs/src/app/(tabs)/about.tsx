/**
 * About - Information about the app
 *
 * This tab describes what the app is, where its data comes from and who made
 * it. It reads no state, so it is a plain screen.
 */

import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { commonStyles } from "../../styles/common";

export default function About() {
    return (
        <ScrollView style={commonStyles.container}>
            <View style={styles.contentPadding}>
                <Text style={styles.titleText}>Product Items</Text>

                <View style={commonStyles.whiteCard}>
                    <Text style={styles.labelText}>What it does</Text>
                    <Text style={styles.bodyText}>
                        Browse a list of product items, open one to see all of
                        its details, and delete the ones you do not want.
                    </Text>
                </View>

                <View style={commonStyles.whiteCard}>
                    <Text style={styles.labelText}>Where the data comes from</Text>
                    <Text style={styles.bodyText}>
                        The items are loaded from a JSON file on the Calvin CS
                        site when the app starts. Deleting an item only changes
                        what this app shows. The file is not changed, and the
                        items come back the next time the app starts.
                    </Text>
                </View>

                <View style={commonStyles.whiteCard}>
                    <Text style={styles.labelText}>Made by</Text>
                    <Text style={styles.bodyText}>
                        Nhyira Mante, for a Software Engineering course at Calvin University.
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    contentPadding: {
        padding: 20,
    },
    titleText: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 20,
    },
    labelText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
        marginBottom: 8,
    },
    bodyText: {
        fontSize: 16,
        color: "#555",
        lineHeight: 24,
    },
});
