import { useState } from "react";
import "./App.css";
import Contador from "./components/Contador";

function App() {
  const [people, setPeople] = useState(0);
  return <Contador people={people} setPeople>
}

    export default App;
