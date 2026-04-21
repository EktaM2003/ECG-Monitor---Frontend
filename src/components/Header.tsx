"use client";

import React from "react";

interface HeaderProps {
  isConnected: boolean;
  isLoading: boolean;
}

export default function Header({ isConnected, isLoading }: HeaderProps) {
  const statusClass = isLoading
    ? "loading"
    : isConnected
    ? "connected"
    : "disconnected";

  const statusText = isLoading
    ? "Connecting..."
    : isConnected
    ? "API Connected"
    : "Disconnected";

  return (
    <header
      id="app-header"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.25rem 2rem",
        borderBottom: "1px solid var(--border-subtle)",
        background: "var(--bg-surface)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(12px)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {/* Heartbeat Icon */}
        <div className="animate-heartbeat" style={{ fontSize: "1.5rem" }}>
          🫀
        </div>
        <div>
          <h1
            style={{
              fontSize: "1.125rem",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
            }}
          >
            <span className="gradient-text">ECG Monitor</span>
          </h1>
          <p
            style={{
              fontSize: "0.6875rem",
              color: "var(--text-muted)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              marginTop: "2px",
            }}
          >
            Arrhythmia Detection System
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          fontSize: "0.75rem",
          color: "var(--text-secondary)",
        }}
      >
        <span className={`status-dot ${statusClass}`} />
        <span>{statusText}</span>
      </div>
    </header>
  );
}
