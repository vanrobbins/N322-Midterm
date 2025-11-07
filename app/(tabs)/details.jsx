import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
export default function details() {
	const route = useRouter();
	return (
		<View style={styles.container}>
			<Pressable
				style={styles.pressBtn}
				onPress={() => {
					route.push("detail?info=Welcome to detail from details");
				}}
			>
				<Text>Let's Go look at details!</Text>
			</Pressable>
			<Pressable
				style={styles.pressBtn}
				onPress={() => {
					route.push("detail?info=The Quick Brown Fox Jumps Over the Lazy Dog");
				}}
			>
				<Text>Passing Info to Details</Text>
			</Pressable>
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
	image: {
		flex: 1,
		maxHeight: 400,
		aspectRatio: 1.5,
		borderRadius: 8,
	},
	pressBtn: {
		padding: 16,
		backgroundColor: "yellow",
	},
});
