import { Stack } from "expo-router";

export default function RootLayout() {
	return (
		<Stack>
			<Stack.Screen name={"(tabs)"} options={{ title: "Back", headerShown: false }} />
			<Stack.Screen name={"detail"} options={{ title: "Detail" }} />
		</Stack>
	);
}
