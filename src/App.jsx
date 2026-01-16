import React from 'react';
import EmployeeTaxCalculator from './EmployeeTaxCalculator';
import './App.css'; // Optional: keeping it in case we want to add global minimal styles later, but usually fine to leave. 
// However, standard Create React App/Vite App.css has styles that center everything. 
// I will likely need to clear App.css or index.css to ensure "minimal" doesn't look weirdly centered.

function App() {
  return (
    <div className="App">
      <EmployeeTaxCalculator />
    </div>
  );
}

export default App;
