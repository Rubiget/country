// src/App.tsx
import { useState } from "react";
import { StartScreen } from "./components/StartScreen";
import { MapView } from "./components/MapView";

function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);

  return (
    <>
      {!isGameStarted ? (
        <StartScreen onStart={() => setIsGameStarted(true)} />
      ) : (
        <MapView />
      )}
    </>
  );
}

export default App;