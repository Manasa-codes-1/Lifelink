import * as ImagePicker from "expo-image-picker";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth, db } from "../../firebase";

export default function ProfileScreen() {
  const user = auth.currentUser;
  const userId = user?.uid;

  const [email] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [availability, setAvailability] = useState("");
  const [photo, setPhoto] = useState(null);

  const DEFAULT_AVATAR =
    "https://res.cloudinary.com/dliyfhpoq/image/upload/v1763401877/avatar_cujmy4.jpg";

  useEffect(() => {
    (async () => {
      await ImagePicker.requestMediaLibraryPermissionsAsync();
      await ImagePicker.requestCameraPermissionsAsync();
    })();

    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    const ref = doc(db, "users", userId);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      const data = snap.data();
      setPhone(data.phone || "");
      setCity(data.city || "");
      setAvailability(data.availability || "");
      setPhoto(data.photo || null);
    }
  };

  // Upload to Cloudinary
  const uploadImage = async (base64Data) => {
    try {
      const base64Img = `data:image/jpeg;base64,${base64Data}`;

      const uploadData = {
        file: base64Img,
        upload_preset: "unsigned_profile",
        folder: "profile_pics"
      };

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dliyfhpoq/image/upload",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(uploadData)
        }
      );

      const result = await res.json();
      return result.secure_url || null;
    } catch (err) {
      console.log("Cloudinary Upload Error:", err);
      return null;
    }
  };

  // PICK FROM GALLERY
  const handlePickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
        base64: true
      });

      if (result.canceled) return;

      const asset = result.assets?.[0];
      if (!asset?.base64) return alert("Image selection failed.");

      const uploadedUrl = await uploadImage(asset.base64);
      if (!uploadedUrl) return alert("Upload failed.");

      await updateDoc(doc(db, "users", userId), { photo: uploadedUrl });
      setPhoto(uploadedUrl);

      alert("Profile photo updated!");
    } catch (err) {
      console.log("Image Picker error:", err);
    }
  };

  // TAKE PHOTO USING CAMERA
  const handleTakePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
        base64: true
      });

      if (result.canceled) return;

      const asset = result.assets?.[0];
      if (!asset?.base64) return alert("Camera error.");

      const uploadedUrl = await uploadImage(asset.base64);
      if (!uploadedUrl) return alert("Upload failed.");

      await updateDoc(doc(db, "users", userId), { photo: uploadedUrl });
      setPhoto(uploadedUrl);

      alert("Photo updated!");
    } catch (err) {
      console.log("Camera error:", err);
    }
  };

  // DELETE PHOTO — SET BACK TO DEFAULT AVATAR
  const handleDeletePhoto = async () => {
    await updateDoc(doc(db, "users", userId), { photo: null });
    setPhoto(null);
    alert("Profile photo removed!");
  };

  const handleSave = async () => {
    await updateDoc(doc(db, "users", userId), {
      phone,
      city,
      availability
    });

    alert("Profile info saved!");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold" }}>My Profile</Text>

      <Image
        source={{ uri: photo || DEFAULT_AVATAR }}
        style={{
          width: 130,
          height: 130,
          borderRadius: 65,
          alignSelf: "center",
          marginTop: 20,
          backgroundColor: "#ccc"
        }}
      />

      {/* BUTTONS */}
      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 15 }}>
        
        {/* CAMERA */}
        <TouchableOpacity
          onPress={handleTakePhoto}
          style={{
            backgroundColor: "#444",
            padding: 10,
            borderRadius: 8,
            marginHorizontal: 5
          }}
        >
          <Text style={{ color: "white" }}>Camera</Text>
        </TouchableOpacity>

        {/* GALLERY */}
        <TouchableOpacity
          onPress={handlePickFromGallery}
          style={{
            backgroundColor: "black",
            padding: 10,
            borderRadius: 8,
            marginHorizontal: 5
          }}
        >
          <Text style={{ color: "white" }}>Gallery</Text>
        </TouchableOpacity>

        {/* DELETE */}
        <TouchableOpacity
          onPress={handleDeletePhoto}
          style={{
            backgroundColor: "red",
            padding: 10,
            borderRadius: 8,
            marginHorizontal: 5
          }}
        >
          <Text style={{ color: "white" }}>Delete</Text>
        </TouchableOpacity>
      </View>

      {/* fields */}
      <TextInput
        value={email}
        editable={false}
        style={{
          borderWidth: 1,
          padding: 10,
          marginTop: 20,
          backgroundColor: "#eee"
        }}
      />

      <TextInput
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        style={{ borderWidth: 1, padding: 10, marginTop: 15 }}
      />

      <TextInput
        placeholder="City"
        value={city}
        onChangeText={setCity}
        style={{ borderWidth: 1, padding: 10, marginTop: 15 }}
      />

      <TextInput
        placeholder="Availability"
        value={availability}
        onChangeText={setAvailability}
        style={{ borderWidth: 1, padding: 10, marginTop: 15 }}
      />

      <TouchableOpacity
        onPress={handleSave}
        style={{
          backgroundColor: "green",
          padding: 15,
          borderRadius: 10,
          marginTop: 20
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Save Profile Info
        </Text>
      </TouchableOpacity>
    </View>
  );
}
