import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [pincode, setPincode] = useState('');
  const [data, setData] = useState(null);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPincodeData = async () => {
    if (pincode.length !== 6) {
      alert("Pincode must be exactly 6 digits");
      return;
    }

    setLoading(true);
    setError('');
    setData(null);

    try {
      const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const result = await response.json();

      if (result[0].Status === "Error") {
        setError("Error fetching data. Please try again.");
      } else if (result[0].Status === "Success") {
        setData(result[0]);
      } else {
        setError("No data found for this pincode.");
      }
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const filteredPostOffices = data?.PostOffice?.filter(item => 
    item.Name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="pincode-app">
      {!data && !loading && (
        <>
          <h3 className="title">Enter Pincode</h3>
          <input 
            className="main-input"
            type="text" 
            placeholder="Pincode" 
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
          />
          <button className="lookup-btn" onClick={fetchPincodeData}>Lookup</button>
        </>
      )}

      {loading && <div className="loader"></div>}
      
      {error && <p style={{color: 'red'}}>{error}</p>}

      {data && !loading && (
        <div className="filter-section">
          <p><strong>Pincode: {pincode}</strong></p>
          <p><strong>Message:</strong> {data.Message}</p>
          
          <input 
            className="filter-input"
            type="text" 
            placeholder="Filter" 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />

          {filteredPostOffices.length === 0 ? (
            <p>Couldn't find the postal data you're looking for...</p>
          ) : (
            <div className="grid-container">
              {filteredPostOffices.map((po, index) => (
                <div key={index} className="post-card">
                  <div><span>Name:</span> {po.Name}</div>
                  <div><span>Branch Type:</span> {po.BranchType}</div>
                  <div><span>Delivery Status:</span> {po.DeliveryStatus}</div>
                  <div><span>District:</span> {po.District}</div>
                  <div><span>Division:</span> {po.Division}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default App;