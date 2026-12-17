import { deleteDoc, doc, getDoc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { db } from "../../firebase";

export default function RequestDetailScreen({ route, navigation }) {
  const { requestId } = route.params;

  const [loading, setLoading] = useState(true);
  const [request, setRequest] = useState(null);

  const [unitsNeeded, setUnitsNeeded] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadRequest();
  }, []);

  const loadRequest = async () => {
    const ref = doc(db, "requests", requestId);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      const data = snap.data();
      setRequest(data);

      setUnitsNeeded(String(data.unitsNeeded));
      setPhone(data.phone);
      setCity(data.city);
      setMessage(data.message);
    }

    setLoading(false);
  };

  const saveChanges = async () => {
    await updateDoc(doc(db, "requests", requestId), {
      unitsNeeded: Number(unitsNeeded),
      phone,
      city,
      message,
    });

    Alert.alert("Saved", "Request updated.");
    navigation.goBack();   // ⭐ refreshes MyRequestsScreen
  };

  const markFulfilled = async () => {
    await updateDoc(doc(db, "requests", requestId), {
      status: "fulfilled",
    });

    Alert.alert("Updated", "Request marked fulfilled.");
    navigation.goBack();
  };

  const deleteRequest = async () => {
    Alert.alert("Delete?", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteDoc(doc(db, "requests", requestId));
          Alert.alert("Deleted");
          navigation.goBack();
        },
      },
    ]);
  };

  if (loading || !request)
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={styles.title}>Request Details</Text>

      <Text style={styles.label}>Blood Group</Text>
      <Text style={styles.value}>{request.bloodGroup}</Text>

      <Text style={styles.label}>Units Needed</Text>
      <TextInput
        value={unitsNeeded}
        onChangeText={setUnitsNeeded}
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>Phone</Text>
      <TextInput value={phone} onChangeText={setPhone} style={styles.input} />

      <Text style={styles.label}>City</Text>
      <TextInput value={city} onChangeText={setCity} style={styles.input} />

      <Text style={styles.label}>Message</Text>
      <TextInput
        value={message}
        onChangeText={setMessage}
        style={[styles.input, { height: 80 }]}
        multiline
      />

      <TouchableOpacity style={styles.saveBtn} onPress={saveChanges}>
        <Text style={styles.btnTxt}>Save Changes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.saveBtn, { backgroundColor: "green" }]}
        onPress={markFulfilled}
      >
        <Text style={styles.btnTxt}>Mark Fulfilled</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.saveBtn, { backgroundColor: "red" }]}
        onPress={deleteRequest}
      >
        <Text style={styles.btnTxt}>Delete</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  label: { marginTop: 15 },
  value: { fontSize: 18, fontWeight: "600" },
  input: { borderWidth: 1, padding: 10, borderRadius: 8, marginTop: 6 },
  saveBtn: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#d9534f",
    marginTop: 25,
  },
  btnTxt: { color: "white", textAlign: "center", fontWeight: "600" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
