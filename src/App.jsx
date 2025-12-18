
import React from 'react';
import FirstComponent from './FirstComponent'; // Import the new component
import './App.css'; 

function App() {
  return (
    <div className="App">
      <h1>Welcome to React App</h1>
      <FirstComponent /> {/* Render the component */}
    </div>
  );
}

export default App;
