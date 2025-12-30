import React, { useState } from "react";

export default function VideoSummary() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleChange = e => setFile(e.target.files[0]);
  
  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch("/api/video-summarize", {
      method: "POST",
      body: formData
    });
    const data = await res.json();
    setResult(data.summary);
  };

  return (
    <div style={panelStyle}>
      <h2>Video Summarize</h2>
      <input type="file" accept="video/*" onChange={handleChange} />
      <p>Supports video files</p>
      <button style={btnStyle} onClick={handleSubmit}>Summarize Video</button>
      <div style={{ marginTop: 32 }}>
        {result ? <pre>{result}</pre> : <p>Upload a video and click Summarize</p>}
      </div>
    </div>
  );
}

const panelStyle = {
  padding: 40, maxWidth: 600, margin: "40px auto", background: "#fff", borderRadius: 14
};
const btnStyle = {
  marginTop: 18, padding: "12px 32px",
  background: "linear-gradient(to right, #05e, #0ac)", color: "#fff",
  border: "none", borderRadius: 6, fontWeight: "bold"
};
