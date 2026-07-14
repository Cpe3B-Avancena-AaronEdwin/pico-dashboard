import { useEffect, useState } from "react";
import { db } from "./firebase";
import { onValue, ref } from "firebase/database";

function App() {
  const [distance, setDistance] = useState("--");
  const [time, setTime] = useState("");

  useEffect(() => {
    const sensorRef = ref(db, "sensor");

    const unsubscribe = onValue(sensorRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        setDistance(data.distance);
        setTime(new Date().toLocaleTimeString());
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "40px",
        background: "#f3f4f6",
        minHeight: "100vh",
      }}
    >
      <h1>Pico W Ultrasonic Dashboard</h1>

      <div
        style={{
          marginTop: 30,
          padding: 30,
          width: 300,
          background: "white",
          borderRadius: 10,
          boxShadow: "0 2px 10px rgba(0,0,0,.1)",
        }}
      >
        <h2>Distance</h2>

        <h1>{distance} cm</h1>

        <p>Updated: {time}</p>
      </div>
    </div>
  );
}

export default App;