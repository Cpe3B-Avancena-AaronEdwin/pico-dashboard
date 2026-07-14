import { useEffect, useState } from "react";
import { db } from "./firebase";
import { onValue, ref } from "firebase/database";

function App() {
  const [distance, setDistance] = useState("--");
  const [time, setTime] = useState("--");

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
        fontFamily: "Arial, sans-serif",
        padding: "40px",
        background: "#f3f4f6",
        minHeight: "100vh",
        color: "black",
      }}
    >
      <h1 style={{ color: "black" }}>
        Pico W Ultrasonic Dashboard
      </h1>

      <div
        style={{
          marginTop: "30px",
          padding: "30px",
          width: "300px",
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          color: "black",
        }}
      >
        <h2 style={{ color: "black" }}>
          Distance
        </h2>

        <h1
          style={{
            color: "black",
            fontSize: "48px",
            margin: "10px 0",
          }}
        >
          {distance} cm
        </h1>

        <p style={{ color: "black" }}>
          Updated: {time}
        </p>
      </div>
    </div>
  );
}

export default App;