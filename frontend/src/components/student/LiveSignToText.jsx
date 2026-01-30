import { useEffect, useRef, useState } from "react";

export default function LiveSignToText() {
  const videoRef = useRef(null);
  const [text, setText] = useState("Show hand sign...");

  return (
    <div>
      <h3>📷 Live Sign to Text</h3>
      <video ref={videoRef} autoPlay style={{ width: "400px" }} />
      <p>{text}</p>
    </div>
  );
}
