import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Servers.css";

export default function Servers() {
  const [servers, setServers] = useState([]);

  useEffect(() => {
    const fetchServers = () => {
      axios.get("http://127.0.0.1:8000/servers/list")
        .then(res => setServers(res.data))
        .catch(err => console.error("Servers Error:", err));
    };

    fetchServers();
    const interval = setInterval(fetchServers, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="servers-container">
      <h2>Your Servers</h2>

      {servers.length === 0 && (
        <p>No servers found. Create one in the Create Server tab.</p>
      )}

      <div className="servers-list">
        {servers.map((srv, i) => (
          <div key={i} className="server-card">
            <h3>{srv.name}</h3>

            <p><strong>Status:</strong> {srv.status}</p>
            <p><strong>Path:</strong> {srv.path}</p>
            <p><strong>Has server.jar:</strong> {srv.has_jar ? "Yes" : "No"}</p>

            <div className="server-buttons">
              <button className="start">Start</button>
              <button className="stop">Stop</button>
              <button className="open">Open Folder</button>
              <button className="delete">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
