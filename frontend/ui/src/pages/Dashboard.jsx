import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Dashboard.css";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = () => {
      axios.get("http://127.0.0.1:8000/dashboard/stats")
        .then(res => setStats(res.data))
        .catch(err => console.error("Dashboard Error:", err));
    };

    load();
    const interval = setInterval(load, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div className="dashboard">
      <div className="cards">
        <div className="card"><h3>CPU</h3><p>{stats.cpu}%</p></div>
        <div className="card"><h3>RAM</h3><p>{stats.ram}%</p></div>
        <div className="card"><h3>Disk</h3><p>{stats.disk}%</p></div>
        <div className="card"><h3>Servers</h3><p>{stats.servers}</p></div>
      </div>

      <div className="system-info">
        <h3>System Info</h3>
        <p><strong>OS:</strong> {stats.platform}</p>
        <p><strong>Python:</strong> {stats.python}</p>
      </div>
    </div>
  );
}
