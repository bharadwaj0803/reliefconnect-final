import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// ---------- Navbar ----------
function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>ReliefConnect</h2>
      <div>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/admin">Admin</Link>
        <Link style={styles.link} to="/donor">Donor</Link>
        <Link style={styles.link} to="/recipient">Recipient</Link>
        <Link style={styles.link} to="/logistics">Logistics</Link>
      </div>
    </nav>
  );
}

// ---------- Home ----------
function Home() {
  return (
    <Page>
      <h2>Donating Essentials During Emergencies</h2>
    </Page>
  );
}

// ---------- Admin ----------
function Admin() {
  const [drive, setDrive] = useState("");
  const drives = JSON.parse(localStorage.getItem("drives")) || [];

  const addDrive = () => {
    const updated = [...drives, { name: drive }];
    localStorage.setItem("drives", JSON.stringify(updated));
    setDrive("");
  };

  return (
    <Page>
      <h2>Admin Dashboard</h2>
      <input
        style={styles.input}
        value={drive}
        onChange={e => setDrive(e.target.value)}
        placeholder="Create Donation Drive"
      />
      <button style={styles.button} onClick={addDrive}>Add Drive</button>

      <h4>Existing Drives:</h4>
      <ul>
        {drives.map((d, i) => <li key={i}>{d.name}</li>)}
      </ul>
    </Page>
  );
}

// ---------- Donor ----------
function Donor() {
  const [item, setItem] = useState("");
  const donations = JSON.parse(localStorage.getItem("donations")) || [];

  const addDonation = () => {
    const updated = [...donations, { item, status: "Pending" }];
    localStorage.setItem("donations", JSON.stringify(updated));
    setItem("");
  };

  return (
    <Page>
      <h2>Donor Dashboard</h2>
      <input
        style={styles.input}
        value={item}
        onChange={e => setItem(e.target.value)}
        placeholder="Item to Donate"
      />
      <button style={styles.button} onClick={addDonation}>Donate</button>

      <h4>Your Donations:</h4>
      <ul>
        {donations.map((d, i) => (
          <li key={i}>{d.item} - {d.status}</li>
        ))}
      </ul>
    </Page>
  );
}

// ---------- Recipient ----------
function Recipient() {
  const donations = JSON.parse(localStorage.getItem("donations")) || [];
  const [feedback, setFeedback] = useState("");

  const submitFeedback = () => {
    localStorage.setItem("feedback", feedback);
    setFeedback("");
  };

  return (
    <Page>
      <h2>Recipient Dashboard</h2>
      <h4>Available Donations:</h4>
      <ul>
        {donations.map((d, i) => <li key={i}>{d.item}</li>)}
      </ul>

      <textarea
        style={styles.input}
        placeholder="Provide Feedback"
        value={feedback}
        onChange={e => setFeedback(e.target.value)}
      />
      <button style={styles.button} onClick={submitFeedback}>Submit Feedback</button>
    </Page>
  );
}

// ---------- Logistics ----------
function Logistics() {
  const donations = JSON.parse(localStorage.getItem("donations")) || [];

  const markDelivered = (index) => {
    donations[index].status = "Delivered";
    localStorage.setItem("donations", JSON.stringify(donations));
    window.location.reload();
  };

  return (
    <Page>
      <h2>Logistics Dashboard</h2>
      <h4>Manage Deliveries:</h4>
      <ul>
        {donations.map((d, i) => (
          <li key={i}>
            {d.item} - {d.status}
            {d.status === "Pending" && (
              <button style={styles.smallBtn} onClick={() => markDelivered(i)}>Mark Delivered</button>
            )}
          </li>
        ))}
      </ul>
    </Page>
  );
}

// ---------- Page Layout ----------
function Page({ children }) {
  return (
    <div style={styles.page}>
      <div style={styles.card}>{children}</div>
    </div>
  );
}

// ---------- Main App ----------
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/donor" element={<Donor />} />
        <Route path="/recipient" element={<Recipient />} />
        <Route path="/logistics" element={<Logistics />} />
      </Routes>
    </Router>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#243b55",
    color: "white"
  },
  link: {
    marginLeft: "15px",
    color: "white",
    textDecoration: "none"
  },
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "90vh",
    background: "linear-gradient(135deg, #1f4037, #99f2c8)"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "400px",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "8px",
    margin: "8px 0"
  },
  button: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    cursor: "pointer"
  },
  smallBtn: {
    marginLeft: "10px",
    padding: "4px 8px",
    cursor: "pointer"
  }
};

export default App;
