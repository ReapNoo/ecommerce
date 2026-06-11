import { useState } from 'react';
import CustomAlert from '../components/CustomAlert'; // Import the new modal
import './Memberships.css';

export default function Memberships() {
  const [signupName, setSignupName] = useState('');
  const [checkId, setCheckId] = useState('');
  const [lookupName, setLookupName] = useState('');
  
  // State to control our custom modal
  const [alertMessage, setAlertMessage] = useState(null);

  const handleSignup = async () => {
    if (!signupName) return setAlertMessage("PLEASE ENTER A NAME.");
    try {
      const res = await fetch('http://localhost:3000/api/members/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: signupName })
      });
      const data = await res.json();
      setAlertMessage(data.member_id ? `${data.message}\nYOUR ID IS: ${data.member_id}` : data.error);
    } catch (err) {
      setAlertMessage("SERVER CONNECTION FAILED.");
    }
  };

  const handleCheck = async () => {
    if (!checkId) return setAlertMessage("PLEASE ENTER AN ID.");
    try {
      const res = await fetch(`http://localhost:3000/api/members/status/${checkId}`);
      const data = await res.json();
      setAlertMessage(data.name ? `${data.name} STATUS: ${data.is_active ? 'ACTIVE' : 'INACTIVE'}` : data.error || "ID NOT FOUND");
    } catch (err) {
      setAlertMessage("SERVER CONNECTION FAILED.");
    }
  };

  const handleLookup = async () => {
    if (!lookupName) return setAlertMessage("PLEASE ENTER A NAME.");
    try {
      const res = await fetch(`http://localhost:3000/api/members/lookup?name=${lookupName}`);
      const data = await res.json();
      setAlertMessage(data.member_id ? `FOUND ID: ${data.member_id}` : data.error || "NO MEMBER FOUND");
    } catch (err) {
      setAlertMessage("SERVER CONNECTION FAILED.");
    }
  };

  return (
    <div className="memberships-container">
      <div className="membership-row">
        
        {/* SIGN UP SECTION */}
        <div className="membership-card">
          <h2>SIGN UP</h2>
          <div className="input-group">
            <label>NAME:</label>
            <input value={signupName} onChange={(e) => setSignupName(e.target.value)} />
          </div>
          <button className="action-button" onClick={handleSignup}>ACCEPT</button>
        </div>

        {/* CHECK STATUS SECTION */}
        <div className="membership-card">
          <h2>CHECK IF ACTIVE</h2>
          <div className="input-group">
            <label>ID:</label>
            <input value={checkId} onChange={(e) => setCheckId(e.target.value)} />
          </div>
          <button className="action-button" onClick={handleCheck}>CHECK</button>
        </div>

        {/* FORGOT ID SECTION */}
        <div className="membership-card">
          <h2>FORGOT YOUR ID</h2>
          <div className="input-group">
            <label>NAME:</label>
            <input value={lookupName} onChange={(e) => setLookupName(e.target.value)} />
          </div>
          <button className="action-button" onClick={handleLookup}>LOOK UP</button>
        </div>

      </div>

      {/* Renders our sleek custom modal whenever there is a message */}
      <CustomAlert 
        message={alertMessage} 
        onClose={() => setAlertMessage(null)} 
      />
    </div>
  );
}