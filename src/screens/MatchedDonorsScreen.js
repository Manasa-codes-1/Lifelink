import MapLibreGL from "@maplibre/maplibre-react-native";
import { Dimensions, StyleSheet, Text, View } from "react-native";

MapLibreGL.setAccessToken(null);

export default function MatchedDonorsScreen() {
  const donors = [
    { id: 1, name: "Rahul", lat: 17.4375, lng: 78.4483 },
    { id: 2, name: "Aisha", lat: 17.4410, lng: 78.4570 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nearby Donors</Text>

      <View style={styles.mapContainer}>
        <MapLibreGL.MapView style={styles.map}>
          <MapLibreGL.Camera
            zoomLevel={13}
            centerCoordinate={[78.4483, 17.4375]}
          />

          {donors.map((donor) => (
            <MapLibreGL.PointAnnotation
              key={donor.id}
              id={String(donor.id)}
              coordinate={[donor.lng, donor.lat]}
            >
              <View style={styles.marker}>
                <Text style={styles.markerText}>♥</Text>
              </View>
            </MapLibreGL.PointAnnotation>
          ))}
        </MapLibreGL.MapView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 12 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  mapContainer: { height: Dimensions.get("window").height * 0.75 },
  map: { flex: 1 },
  marker: {
    backgroundColor: "red",
    width: 28,
    height: 28,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  markerText: { color: "white", fontSize: 16 },
});
