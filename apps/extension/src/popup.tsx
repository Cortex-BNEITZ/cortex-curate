import React from "react";
import { createRoot } from "react-dom/client";
import { APP_NAME, TAGLINE } from "@cortex/curate-shared/src/branding";
import { Button } from "@cortex/curate-ui/src";

const App = () => {
  const handleClick = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (tab?.url) {
        // For now, just echo the URL. Later we'll send it to the API/Drive.
        alert(`Captured URL:\n${tab.url}`);
      }
    });
  };

  return (
    <div style={{ width: 320, padding: 16, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto" }}>
      <h1 style={{ margin: 0, fontSize: 18 }}>{APP_NAME}</h1>
      <p style={{ marginTop: 4, opacity: 0.8 }}>{TAGLINE}</p>
      <Button onClick={handleClick} label="Capture This Page" />
      <p style={{ marginTop: 12, fontSize: 12, opacity: 0.7 }}>
        Coming soon: YouTube helper, batch import, Google Drive sync, and NotebookLM hand-off.
      </p>
    </div>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
