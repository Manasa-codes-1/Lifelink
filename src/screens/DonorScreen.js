import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { db } from "../../firebase";

export default function DonorScreen() {
  const [donors, setDonors] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      const snapshot = await getDocs(collection(db, "donors"));
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setDonors(list);
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredDonors = filter
    ? donors.filter((d) => d.bloodGroup === filter)
    : donors;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold" }}>Available Donors</Text>

      {/* Filter Buttons */}
      <View style={{ flexDirection: "row", marginVertical: 15, flexWrap: "wrap" }}>
        {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
          <TouchableOpacity
            key={bg}
            onPress={() => setFilter(bg)}
            style={{
              backgroundColor: filter === bg ? "red" : "gray",
              padding: 10,
              borderRadius: 8,
              margin: 5,
            }}
          >
            <Text style={{ color: "white" }}>{bg}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={() => setFilter("")}
          style={{
            backgroundColor: "black",
            padding: 10,
            borderRadius: 8,
            margin: 5,
          }}
        >
          <Text style={{ color: "white" }}>Reset</Text>
        </TouchableOpacity>
      </View>

      {/* Donor List */}
      <FlatList
        data={filteredDonors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              padding: 15,
              borderRadius: 10,
              marginVertical: 10,
            }}
          >
            <Text style={{ fontWeight: "bold", fontSize: 18 }}>
              {item.bloodGroup}
            </Text>
            <Text>City: {item.city}</Text>
            <Text>Phone: {item.phone}</Text>
            <Text>Availability: {item.available}</Text>
          </View>
        )}
      />
    </View>
  );
}
