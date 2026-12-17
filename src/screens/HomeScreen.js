import { Text, TouchableOpacity, View } from "react-native";
import { auth } from "../../firebase";

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 25, fontWeight: "bold", marginBottom: 20 }}>
        Home
      </Text>

      {/* Request Blood */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Request")}
        style={{
          backgroundColor: "#D32F2F",
          padding: 15,
          marginVertical: 10,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center", fontSize: 16 }}>
          Request Blood / Plasma
        </Text>
      </TouchableOpacity>

      {/* View Donors */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Donor")}
        style={{
          backgroundColor: "#1976D2",
          padding: 15,
          marginVertical: 10,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center", fontSize: 16 }}>
          View Donors
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
  onPress={() => {
    auth.signOut();
    navigation.replace("Login");
  }}
  style={{
    backgroundColor: "black",
    padding: 15,
    marginTop: 20,
    borderRadius: 10,
  }}
>
  <Text style={{ color: "white", textAlign: "center" }}>
    Logout
  </Text>
</TouchableOpacity>
<TouchableOpacity
  onPress={() => navigation.navigate("MyRequests")}
  style={{
    backgroundColor: "purple",
    padding: 15,
    marginTop: 20,
    borderRadius: 10,
  }}
>
  <Text style={{ color: "white", textAlign: "center" }}>My Requests</Text>
</TouchableOpacity>


<TouchableOpacity
  onPress={() => navigation.navigate("Profile")}
  style={{ backgroundColor: "purple", padding: 15, marginTop: 20, borderRadius: 10 }}
>
  <Text style={{ color: "white", textAlign: "center" }}>My Profile</Text>
</TouchableOpacity>
      {/* Become a Donor */}
      <TouchableOpacity
        onPress={() => navigation.navigate("DonorRegistration")}
        style={{
          backgroundColor: "#388E3C",
          padding: 15,
          marginVertical: 10,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center", fontSize: 16 }}>
          Become a Donor
        </Text>
      </TouchableOpacity>
    </View>
  );
}
