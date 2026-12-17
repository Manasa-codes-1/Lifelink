import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";



const firebaseConfig = {
  apiKey: "AIzaSyCoN7BhM_IM6S5Gzua_vnl8nljB8YrN6fc",
  authDomain: "blood-locator-7462d.firebaseapp.com",
  projectId: "blood-locator-7462d",
  storageBucket: "blood-locator-7462d.firebasestorage.app",
  messagingSenderId: "243465520336",
  appId: "1:243465520336:android:7c39a0e0284e33b0468ad5"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

export const storage = getStorage(app);
