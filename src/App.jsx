import Header from "./components/Header";
import UserInput from "./components/UserInput.jsx";
import { useState } from "react";
import { calculateInvestmentResults } from "./util/investment.js";
import Results from "./components/Results.jsx";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 300,
    expectedReturn: 5.5,
    duration: 12,

  });
  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevInput) => {
      const updatedInput = { ...prevInput };
      updatedInput[inputIdentifier] = newValue * 1;
      return updatedInput;
    });
  }
  const results = calculateInvestmentResults(userInput);
  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange}/>
    
    <Results
    results={results}
    initialInvestment={userInput.initialInvestment}
    />
    </>
  );
}


export default App
