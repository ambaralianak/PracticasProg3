import app from "firebase/app"
import firebase from "firebase"

const firebaseConfig = {
  apiKey: "AIzaSyDY52CQMqSD9gxPAIpI86LXGnKO5c9kxFo",
  authDomain: "fir-11-a0dab.firebaseapp.com",
  projectId: "fir-11-a0dab",
  storageBucket: "fir-11-a0dab.firebasestorage.app",
  messagingSenderId: "937233856135",
  appId: "1:937233856135:web:bdf84f4ebba40f347baa22"
};

app.initializeApp(firebaseConfig)

export const auth = firebase.auth()
export const storage = app.storage()
export const db = app.firestore()