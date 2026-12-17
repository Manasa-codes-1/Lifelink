import { useFocusEffect } from "@react-navigation/native"; // ⭐ ADDED
import {
    collection,
    doc,
    getDocs,
    onSnapshot,
    orderBy,
    query,
    updateDoc,
    where,
} from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { auth, db } from "../../firebase";

export default function MyRequestsScreen({ navigation }) {
  const user = auth.currentUser;
  const userId = user?.uid;

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!userId) {
      setRequests([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "requests"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setRequests(list);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  // pull to refresh
  const onRefresh = useCallback(async () => {
    if (!userId) return;

    setRefreshing(true);
    try {
      const q = query(
        collection(db, "requests"),
        where("userId", "==", userId),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setRequests(list);
    } finally {
      setRefreshing(false);
    }
  }, [userId]);

  // ⭐ refresh EVERY TIME page is reopened
  useFocusEffect(
    useCallback(() => {
      onRefresh();
    }, [userId])
  );

  const cancelRequest = async (requestId) => {
    Alert.alert("Cancel", "Cancel this request?", [
      { text: "No", style: "cancel" },
      {
        text: "Yes",
        style: "destructive",
        onPress: async () => {
          await updateDoc(doc(db, "requests", requestId), {
            status: "cancelled",
          });
        },
      },
    ]);
  };

  const renderItem = ({ item }) => {
    const createdAt = item.createdAt?.toDate
      ? item.createdAt.toDate()
      : new Date();

    return (
      <View style={styles.card}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={styles.groupText}>{item.bloodGroup}</Text>
          <Text style={styles.statusText(item.status)}>
            {item.status?.toUpperCase()}
          </Text>
        </View>

        <Text>Units: {item.unitsNeeded}</Text>
        <Text>City: {item.city}</Text>
        <Text>Phone: {item.phone}</Text>

        {item.message ? <Text>{item.message}</Text> : null}

        <View style={styles.row}>
          <Text style={styles.time}>{createdAt.toLocaleString()}</Text>

          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: "#2b8cff", marginRight: 8 }]}
              onPress={() =>
                navigation.navigate("RequestDetail", { requestId: item.id })
              }
            >
              <Text style={styles.btnText}>View</Text>
            </TouchableOpacity>

            {item.status === "open" && (
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#c0392b" }]}
                onPress={() => cancelRequest(item.id)}
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="red" />
      </View>
    );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={requests}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  card: {
    padding: 12,
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  groupText: { fontSize: 20, fontWeight: "bold" },
  statusText: (s) => ({
    color: "#fff",
    backgroundColor:
      s === "open" ? "green" : s === "fulfilled" ? "blue" : "red",
    padding: 4,
    borderRadius: 6,
  }),
  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  time: { fontSize: 12, color: "#777" },
  btn: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8 },
  btnText: { color: "white", fontWeight: "600" },
});
