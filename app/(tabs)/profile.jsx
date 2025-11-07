import { View, Text, StyleSheet, Button, Image } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
export default function profile() {
	const route = useRouter();
	const { type } = useLocalSearchParams();
	const typeStr = String(type);
	console.log("profile type param:", typeStr);
	const imageSource =
		typeStr == "dude"
			? require("../../assets/dude1.jpg")
			: typeStr === "girl"
			? require("../../assets/girl2.jpg")
			: { uri: "https://vectorified.com/images/no-profile-picture-icon-28.png" };
	const text = typeStr == "dude" ? "Dude Profile" : typeStr === "girl" ? "Girl Profile" : "No Selected Profile";
	return (
		<View style={styles.container}>
			<Image style={styles.image} source={imageSource} />
			<Text>{text}</Text>
		</View>
	);
}
const styles = StyleSheet.create({
	container: {
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		padding: 32,
		gap: 16,
	},
	image: {
		borderRadius: 32,
	},
});
