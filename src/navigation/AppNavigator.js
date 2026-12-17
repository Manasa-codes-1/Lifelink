import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DonorRegistrationScreen from "../screens/DonorRegistrationScreen";
import DonorScreen from "../screens/DonorScreen";
import MatchedDonorsScreen from "../screens/MatchedDonorsScreen";
import MyRequestsScreen from "../screens/MyRequestsScreen";
import RequestDetailScreen from "../screens/RequestDetailScreen";



import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";
import ProfileScreen from "../screens/ProfileScreen";
import RegisterScreen from "../screens/RegisterScreen";
import RequestScreen from "../screens/RequestScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
      <Stack.Navigator initialRouteName="Login">
        
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Request" component={RequestScreen} />
        <Stack.Screen name="Donor" component={DonorScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="DonorRegistration" component={DonorRegistrationScreen} />
        <Stack.Screen name="RequestDetail" component={RequestDetailScreen} />
        <Stack.Screen name="MatchedDonors" component={MatchedDonorsScreen} />
        <Stack.Screen name="MyRequests" component={MyRequestsScreen} />




      </Stack.Navigator>
  );
}
