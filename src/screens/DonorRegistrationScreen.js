import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth, db } from "../../firebase";

export default function DonorRegistrationScreen({ navigation }) {
  const [bloodGroup, setBloodGroup] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [available, setAvailable] = useState("");

  const handleSave = async () => {
    if (!bloodGroup || !phone || !city || !available) {
      alert("Please fill all fields");
      return;
    }

    try {
      const userId = auth.currentUser.uid;

      await setDoc(doc(db, "donors", userId), {
        bloodGroup,
        phone,
        city,
        available,
        userId
      });

      alert("Donor profile saved successfully!");
      navigation.navigate("Home");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold" }}>Become a Donor</Text>

      <TextInput
        placeholder="Blood Group (e.g., O+)"
        style={{ borderWidth: 1, marginTop: 15, padding: 10 }}
        value={bloodGroup}
        onChangeText={setBloodGroup}
      />

      <TextInput
        placeholder="Phone Number"
        style={{ borderWidth: 1, marginTop: 15, padding: 10 }}
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        placeholder="City"
        style={{ borderWidth: 1, marginTop: 15, padding: 10 }}
        value={city}
        onChangeText={setCity}
      />

      <TextInput
        placeholder="Availability (e.g., Anytime / Weekends)"
        style={{ borderWidth: 1, marginTop: 15, padding: 10 }}
        value={available}
        onChangeText={setAvailable}
      />

      <TouchableOpacity
        onPress={handleSave}
        style={{
          backgroundColor: "green",
          marginTop: 20,
          padding: 15,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}
