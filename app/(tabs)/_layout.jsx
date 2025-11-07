import { View, Text } from "react-native";
import React from "react";
import { useRouter, Tabs } from "expo-router";

export default function RootTabs() {
	const route = useRouter();
	return (
		<Tabs>
			<Tabs.Screen name="index" options={{ title: "Home" }}></Tabs.Screen>
			<Tabs.Screen name="details" options={{ title: "Details" }}></Tabs.Screen>
			<Tabs.Screen name="profile" options={{ title: "Profile" }}></Tabs.Screen>
		</Tabs>
	);
}
