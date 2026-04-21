"use client";

import React, { useState } from "react";
import { checkHealth } from "@/lib/api";

interface ApiConfigProps {
  apiUrl: string;
  setApiUrl: (url: string) => void;
  isConnected: boolean;
  setIsConnected: (v: boolean) => void;
  setIsLoading: (v: boolean) => void;
  setModelInfo: (info: { model: string; accuracy: string } | null) => void;
}

export default function ApiConfig({
  apiUrl,
  setApiUrl,
  isConnected,
  setIsConnected,
  setIsLoading,
  setModelInfo,
}: ApiConfigProps) {
  const [error, setError] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);

  async function handleConnect() {
    if (!apiUrl.trim()) return;
    setConnecting(true);
    setIsLoading(true);
    setError(null);

    try {
      const health = await checkHealth(apiUrl.trim());
      setIsConnected(true);
      setModelInfo({ model: health.model, accuracy: health.accuracy });
    } catch (err: unknown) {
      setIsConnected(false);
      setModelInfo(null);
      setError(
        err instanceof Error ? err.message : "Failed to connect to API"
      );
    } finally {
      setConnecting(false);
      setIsLoading(false);
    }
  }

  return (
    <div id="api-config" className="card animate-fade-in">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          marginBottom: "0.75rem",
        }}
      >
        <span style={{ fontSize: "0.875rem" }}>🔗</span>
        <span
          style={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            color: "var(--text-secondary)",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          Backend Connection
        </span>
      </div>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          id="api-url-input"
          className="input"
          type="url"
          placeholder="https://your-colab-url.googleusercontent.com"
          value={apiUrl}
          onChange={(e) => setApiUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleConnect()}
          style={{ flex: 1 }}
        />
        <button
          id="connect-btn"
          className="btn-primary"
          onClick={handleConnect}
          disabled={connecting || !apiUrl.trim()}
        >
          {connecting ? (
            <span className="loading-shimmer" style={{ width: 60, height: 16, display: "inline-block", borderRadius: 4 }} />
          ) : isConnected ? (
            "✓ Connected"
          ) : (
            "Connect"
          )}
        </button>
      </div>

      {error && (
        <p
          style={{
            marginTop: "0.5rem",
            fontSize: "0.75rem",
            color: "var(--danger)",
          }}
        >
          ✕ {error}
        </p>
      )}

      {isConnected && (
        <p
          style={{
            marginTop: "0.5rem",
            fontSize: "0.75rem",
            color: "var(--success)",
          }}
        >
          ✓ API is healthy and ready
        </p>
      )}
    </div>
  );
}
