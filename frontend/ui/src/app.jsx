import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Servers from "./pages/Servers";
import CreateServer from "./pages/CreateServer";
import ConsolePage from "./pages/ConsolePage";
import Plugins from "./pages/Plugins";
import Backups from "./pages/Backups";
import "./app.css";

export default function App() {
  return (
    <Router>
      <div className="app">
        <aside className="sidebar">
          <h1 className="logo">MCManager 5</h1>

          <nav>
            <Link to="/"><button>Dashboard</button></Link>
            <Link to="/servers"><button>Servers</button></Link>
            <Link to="/create"><button>Create Server</button></Link>
            <Link to="/console"><button>Console</button></Link>
            <Link to="/plugins"><button>Plugins</button></Link>
            <Link to="/backups"><button>Backups</button></Link>
          </nav>
        </aside>

        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/servers" element={<Servers />} />
            <Route path="/create" element={<CreateServer />} />
            <Route path="/console" element={<ConsolePage />} />
            <Route path="/plugins" element={<Plugins />} />
            <Route path="/backups" element={<Backups />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
