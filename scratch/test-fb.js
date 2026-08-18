import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, collection, getDocs } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCnm5vRwE7Cm7CTF9tuLIUmfefd9oWgYDo",
  authDomain: "hr-entec.firebaseapp.com",
  projectId: "hr-entec",
  storageBucket: "hr-entec.firebasestorage.app",
  messagingSenderId: "539558143909",
  appId: "1:539558143909:web:5f491a516d042e5dad6a4c",
  measurementId: "G-4LZR8R521N",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function main() {
  try {
    const docRef = doc(db, "settings_doc", "general");
    const snap = await getDoc(docRef);
    console.log("Settings Doc 'general':", snap.exists() ? snap.data() : "NOT FOUND");

    const attSnap = await getDocs(collection(db, "attendance"));
    console.log(`Total attendance records: ${attSnap.size}`);
    attSnap.forEach(d => {
      console.log(d.id, "=>", d.data());
    });
  } catch (err) {
    console.error("Error:", err);
  }
  process.exit(0);
}

main();
