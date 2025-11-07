import { View, Text, Button, Image, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
export default function Detail() {
	const route = useRouter();
	const { info } = useLocalSearchParams();
	return (
		<View style={styles.container}>
			<Image style={styles.image} source={{ uri: "https://picsum.photos/300/200" }} />
			<Text>{info ? String(info) : "Welcome to the details page"}</Text>
			<Button
				style={styles.btn}
				title="Back"
				onPress={() => {
					if (route.canGoBack) {
						route.back();
					} else {
						route.push("(tabs)");
					}
				}}
			/>
		</View>
	);
}
const styles = StyleSheet.create({
	container: {
		display: "flex",
		justifyContent: "center",
		padding: 32,
		gap: 16,
	},
	btn: {
		width: "40%",
	},
	image: {
		width: "100%",
		height: 200,
	},
});
