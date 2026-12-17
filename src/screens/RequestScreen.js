import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth, db } from "../../firebase";

export default function RequestScreen({ navigation }) {
  const [bloodGroup, setBloodGroup] = useState("");
  const [unitsNeeded, setUnitsNeeded] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleRequest = async () => {
    if (!bloodGroup || !unitsNeeded || !city || !phone) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const userId = auth.currentUser.uid;

      await addDoc(collection(db, "requests"), {
        userId,
        bloodGroup,
        unitsNeeded: Number(unitsNeeded),
        city,
        phone,
        message,
        status: "open",       // ✔ correct status
        createdAt: serverTimestamp()
      });

      alert("Request submitted successfully!");
      navigation.navigate("MyRequests");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 25, fontWeight: "bold" }}>Request Blood</Text>

      <TextInput
        placeholder="Blood Group"
        style={input}
        value={bloodGroup}
        onChangeText={setBloodGroup}
      />

      <TextInput
        placeholder="Units Needed"
        style={input}
        value={unitsNeeded}
        keyboardType="numeric"
        onChangeText={setUnitsNeeded}
      />

      <TextInput
        placeholder="City"
        style={input}
        value={city}
        onChangeText={setCity}
      />

      <TextInput
        placeholder="Phone Number"
        style={input}
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        placeholder="Message (Optional)"
        style={[input, { height: 90 }]}
        value={message}
        multiline
        onChangeText={setMessage}
      />

      <TouchableOpacity onPress={handleRequest} style={button}>
        <Text style={{ color: "white", textAlign: "center" }}>
          Submit Request
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const input = {
  borderWidth: 1,
  padding: 10,
  marginTop: 15,
  borderRadius: 8,
};

const button = {
  backgroundColor: "red",
  padding: 15,
  marginTop: 20,
  borderRadius: 10,
};
