import { useState } from "react";
import "./App.css";
import { db } from "./lib/firebase/config";
import { collection, getDocs } from "firebase/firestore";

// Test connection
getDocs(collection(db, "persons")).then((snapshot) => {
  console.log("Connected! Found", snapshot.size, "persons in dev-londr");
});

function App() {
  return (
    <>
      <div className="app-wrapper">
        <h1>Londr Admin</h1>
      </div>
    </>
  );
}

export default App;
