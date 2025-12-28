import { Feather } from "@expo/vector-icons";
import React from "react";
import {
	Image,
	ScrollView,
	StatusBar,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfileScreen = () => {
	return (
		<SafeAreaView className="flex-1 bg-white">
			<StatusBar barStyle="dark-content" />

			{/* Header */}
			<View className="flex-row items-center justify-between px-5 py-4">
				<TouchableOpacity className="w-10 h-10 items-center justify-center">
					<Feather
						name="arrow-left"
						size={24}
						color="#000"
					/>
				</TouchableOpacity>
				<Text className="text-lg font-semibold text-gray-900">Profile</Text>
				<TouchableOpacity className="w-10 h-10 items-center justify-center">
					<Feather
						name="search"
						size={24}
						color="#000"
					/>
				</TouchableOpacity>
			</View>

			<ScrollView
				className="flex-1"
				showsVerticalScrollIndicator={false}>
				{/* Profile Image */}
				<View className="items-center mt-6 mb-8">
					<View className="relative">
						<Image
							source={{ uri: "https://i.pravatar.cc/200" }}
							className="w-32 h-32 rounded-full"
						/>
						<TouchableOpacity className="absolute bottom-0 right-0 bg-orange-500 w-10 h-10 rounded-full items-center justify-center border-4 border-white">
							<Feather
								name="edit-2"
								size={16}
								color="#fff"
							/>
						</TouchableOpacity>
					</View>
				</View>

				{/* Profile Information */}
				<View className="px-5 space-y-4">
					{/* Full Name */}
					<View className="flex-row items-center bg-orange-50 rounded-2xl p-4">
						<View className="bg-white w-10 h-10 rounded-full items-center justify-center mr-4">
							<Feather
								name="user"
								size={20}
								color="#F97316"
							/>
						</View>
						<View className="flex-1">
							<Text className="text-xs text-gray-500 mb-1">Full Name</Text>
							<Text className="text-base font-semibold text-gray-900">
								Adrian Hajdin
							</Text>
						</View>
					</View>

					{/* Email */}
					<View className="flex-row items-center bg-orange-50 rounded-2xl p-4">
						<View className="bg-white w-10 h-10 rounded-full items-center justify-center mr-4">
							<Feather
								name="mail"
								size={20}
								color="#F97316"
							/>
						</View>
						<View className="flex-1">
							<Text className="text-xs text-gray-500 mb-1">Email</Text>
							<Text className="text-base font-semibold text-gray-900">
								adrian@jsmastery.com
							</Text>
						</View>
					</View>

					{/* Phone Number */}
					<View className="flex-row items-center bg-orange-50 rounded-2xl p-4">
						<View className="bg-white w-10 h-10 rounded-full items-center justify-center mr-4">
							<Feather
								name="phone"
								size={20}
								color="#F97316"
							/>
						</View>
						<View className="flex-1">
							<Text className="text-xs text-gray-500 mb-1">Phone number</Text>
							<Text className="text-base font-semibold text-gray-900">
								+1 555 123 4567
							</Text>
						</View>
					</View>

					{/* Address 1 - Home */}
					<View className="flex-row items-center bg-orange-50 rounded-2xl p-4">
						<View className="bg-white w-10 h-10 rounded-full items-center justify-center mr-4">
							<Feather
								name="map-pin"
								size={20}
								color="#F97316"
							/>
						</View>
						<View className="flex-1">
							<Text className="text-xs text-gray-500 mb-1">
								Address 1 - (Home)
							</Text>
							<Text className="text-base font-semibold text-gray-900">
								123 Main Street, Springfield, IL 62704
							</Text>
						</View>
					</View>

					{/* Address 2 - Work */}
					<View className="flex-row items-center bg-orange-50 rounded-2xl p-4">
						<View className="bg-white w-10 h-10 rounded-full items-center justify-center mr-4">
							<Feather
								name="map-pin"
								size={20}
								color="#F97316"
							/>
						</View>
						<View className="flex-1">
							<Text className="text-xs text-gray-500 mb-1">
								Address 2 - (Work)
							</Text>
							<Text className="text-base font-semibold text-gray-900">
								221B Rose Street, Foodville, FL 12345
							</Text>
						</View>
					</View>
				</View>

				{/* Buttons */}
				<View className="px-5 mt-8 mb-6 space-y-4">
					{/* Edit Profile Button */}
					<TouchableOpacity className="bg-white border-2 border-orange-500 rounded-full py-4 items-center">
						<Text className="text-orange-500 font-semibold text-base">
							Edit Profile
						</Text>
					</TouchableOpacity>

					{/* Logout Button */}
					<TouchableOpacity className="bg-white border-2 border-red-300 rounded-full py-4 items-center flex-row justify-center">
						<Feather
							name="log-out"
							size={20}
							color="#F87171"
						/>
						<Text className="text-red-400 font-semibold text-base ml-2">
							Logout
						</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>

			{/* Bottom Navigation */}
			<View className="flex-row items-center justify-around px-5 py-3 bg-white border-t border-gray-100">
				<TouchableOpacity className="items-center py-2">
					<Feather
						name="home"
						size={24}
						color="#9CA3AF"
					/>
					<Text className="text-xs text-gray-400 mt-1">Home</Text>
				</TouchableOpacity>

				<TouchableOpacity className="items-center py-2">
					<Feather
						name="search"
						size={24}
						color="#9CA3AF"
					/>
					<Text className="text-xs text-gray-400 mt-1">Search</Text>
				</TouchableOpacity>

				<TouchableOpacity className="items-center py-2 relative">
					<Feather
						name="shopping-cart"
						size={24}
						color="#9CA3AF"
					/>
					<View className="absolute -top-1 -right-2 bg-orange-500 w-5 h-5 rounded-full items-center justify-center">
						<Text className="text-white text-xs font-bold">2</Text>
					</View>
					<Text className="text-xs text-gray-400 mt-1">Cart</Text>
				</TouchableOpacity>

				<TouchableOpacity className="items-center py-2">
					<Feather
						name="user"
						size={24}
						color="#F97316"
					/>
					<Text className="text-xs text-orange-500 mt-1">Profile</Text>
				</TouchableOpacity>
			</View>
		</SafeAreaView>
	);
};

export default ProfileScreen;
