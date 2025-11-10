import React from "react";
import FixedSection from "./components/FixedSection";
import LoadingOverlay from "./components/LoadingOverlay";
import SoundToggle from "./components/SoundToggle";
import EndSection from "./components/EndSection";
import "./App.css";

export default function App() {
  return (
    <div className="relative w-full h-full bg-black text-white overflow-hidden">
      <LoadingOverlay />
      <SoundToggle />
      <FixedSection />
      <EndSection />
    </div>
  );
}
