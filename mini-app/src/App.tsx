import { useState, useEffect } from "react";
import { ws } from "./ws";
import { Onboarding } from "./components/Onboarding";
import { SessionList } from "./components/SessionList";
import { CreateSession } from "./components/CreateSession";
import { SessionView } from "./components/SessionView";
import { DestroyOverlay } from "./components/DestroyOverlay";
import { Settings } from "./components/Settings";
import { IconPhantom, IconSettings } from "./components/icons";
import { api } from "./api";

type Screen =
  | { type: "onboarding" }
  | { type: "home" }
  | { type: "create" }
  | { type: "session"; id: string }
  | { type: "destroying" };

export default function App() {
  const [screen, setScreen] = useState<Screen>(() => {
    const onboarded = localStorage.getItem("phantom_onboarded");
    return onboarded ? { type: "home" } : { type: "onboarding" };
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [identityTrustRefreshToken, setIdentityTrustRefreshToken] = useState(0);

  useEffect(() => {
    // Initialize Telegram WebApp
    try {
      const tg = (window as any).Telegram?.WebApp;
      if (tg) {
        tg.ready();
        tg.expand();
        tg.setHeaderColor("#000000");
        tg.setBackgroundColor("#000000");
      }
    } catch {}

    // Connect WebSocket
    ws.connect();

    // Handle deep links
    const hash = window.location.hash.replace("#", "");
    if (hash.startsWith("join/")) {
      const inviteCode = hash.slice(5);
      handleJoinByInvite(inviteCode);
    } else if (hash.startsWith("session/")) {
      setScreen({ type: "session", id: hash.slice(8) });
    }

    return () => ws.disconnect();
  }, []);

  const handleJoinByInvite = async (inviteCode: string) => {
    try {
      const result = await api.joinByInvite(inviteCode);
      setScreen({ type: "session", id: result.session.id });
      window.location.hash = `session/${result.session.id}`;
    } catch (err) {
      console.error("Failed to join:", err);
    }
  };

  const handleOpenSession = (sessionId: string) => {
    setScreen({ type: "session", id: sessionId });
    window.location.hash = `session/${sessionId}`;
  };

  const handleBack = () => {
    setScreen({ type: "home" });
    window.location.hash = "";
  };

  const handleDestroyed = () => {
    setScreen({ type: "destroying" });
  };

  const handleDestroyComplete = () => {
    setScreen({ type: "home" });
    window.location.hash = "";
  };

  const handleSessionCreated = (sessionId: string) => {
    setScreen({ type: "session", id: sessionId });
    window.location.hash = `session/${sessionId}`;
  };

  // ── Render ──────────────────────────────────────────────

  if (screen.type === "onboarding") {
    return <Onboarding onComplete={() => setScreen({ type: "home" })} />;
  }

  if (screen.type === "destroying") {
    return <DestroyOverlay onComplete={handleDestroyComplete} />;
  }

  return (
    <div className="app-container">
      {/* Top Bar — only on home and create screens */}
      {(screen.type === "home" || screen.type === "create") && (
        <div className="top-bar">
          <div className="top-bar-brand">
            <span className="top-bar-lock"><IconPhantom size={18} /></span>
            <span className="top-bar-logo">PHANTOM</span>
          </div>
          <div className="top-bar-actions">
            <button
              className="top-bar-btn"
              title="Settings"
              aria-label="Settings"
              onClick={() => setSettingsOpen(true)}
            >
              <IconSettings size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="page-content">
        {screen.type === "home" && (
          <SessionList
            onOpenSession={handleOpenSession}
            onCreateSession={() => setScreen({ type: "create" })}
          />
        )}

        {screen.type === "create" && (
          <CreateSession
            onCreated={handleSessionCreated}
            onBack={() => setScreen({ type: "home" })}
          />
        )}

        {screen.type === "session" && (
          <SessionView
            sessionId={screen.id}
            onDestroyed={handleDestroyed}
            onBack={handleBack}
            onInfo={() => setSettingsOpen(true)}
            identityTrustRefreshToken={identityTrustRefreshToken}
          />
        )}
      </div>

      {settingsOpen && (
        <Settings
          onClose={() => setSettingsOpen(false)}
          onIdentityTrustChanged={() => setIdentityTrustRefreshToken((current) => current + 1)}
        />
      )}
    </div>
  );
}
