import { View, Text, Image, Button, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
export default function home() {
	const route = useRouter();
	return (
		<View style={styles.container}>
			<View style={styles.imgContainer}>
				<Pressable
					onPress={() => {
						// pass a named query param so profile can read it with useLocalSearchParams
						route.push("profile?type=girl");
					}}
				>
					<Image style={styles.image} source={require("../../assets/girl2.jpg")} />
				</Pressable>
				<Pressable
					onPress={() => {
						route.push("profile?type=dude");
					}}
				>
					<Image style={styles.image} source={require("../../assets/dude1.jpg")} />
				</Pressable>
			</View>
			<Text>Press the girl or dude for profile page</Text>
			<Button
				style={styles.btn}
				onPress={() => {
					route.push("/detail");
				}}
				title="Detail Page"
			/>
		</View>
	);
}
const styles = StyleSheet.create({
	container: {
		display: "flex",
		justifyContent: "center",
		padding: 32,
		gap: 40,
	},
	btn: {},
	imgContainer: {
		display: "flex",
		flexDirection: "row",
		gap: 32,
		justifyContent: "space-around",
	},
	image: {
		width: "45%",
		aspectRatio: 1,
		borderRadius: 16,
	},
});
