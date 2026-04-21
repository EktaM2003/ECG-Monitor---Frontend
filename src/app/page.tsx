"use client";

import React, { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import SignalInput from "@/components/SignalInput";
import WaveformChart from "@/components/WaveformChart";
import ResultCard from "@/components/ResultCard";
import { checkHealth, predictECG, type PredictResponse } from "@/lib/api";



export default function Home() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "Backend Proxy";

  // API state
  const [isConnected, setIsConnected] = useState(false);
  const [isApiLoading, setIsApiLoading] = useState(true);
  const [modelInfo, setModelInfo] = useState<{
    model: string;
    accuracy: string;
  } | null>(null);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  // Signal state
  const [signal, setSignal] = useState<number[]>([]);
  const [patientId, setPatientId] = useState("");

  // Result state
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-connect to backend on mount
  const connectToBackend = useCallback(async () => {
    setIsApiLoading(true);
    setConnectionError(null);
    try {
      const health = await checkHealth();
      setIsConnected(true);
      setModelInfo({ model: health.model, accuracy: health.accuracy });
    } catch (err: unknown) {
      setIsConnected(false);
      setModelInfo(null);
      setConnectionError(
        err instanceof Error ? err.message : "Failed to connect"
      );
    } finally {
      setIsApiLoading(false);
    }
  }, []);

  useEffect(() => {
    connectToBackend();
  }, [connectToBackend]);

  async function handleAnalyze() {
    if (signal.length !== 187 || !isConnected) return;

    setAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const response = await predictECG(
        signal,
        patientId || "unknown"
      );
      setResult(response);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Prediction failed");
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header isConnected={isConnected} isLoading={isApiLoading} />

      <main
        style={{
          flex: 1,
          maxWidth: 1100,
          width: "100%",
          margin: "0 auto",
          padding: "1.5rem 1.5rem 3rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.25rem",
        }}
      >
        {/* Model info bar */}
        {modelInfo && (
          <div
            className="animate-fade-in"
            style={{
              display: "flex",
              gap: "1.5rem",
              padding: "0.75rem 1.25rem",
              borderRadius: "var(--radius)",
              background: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              fontSize: "0.75rem",
              color: "var(--text-secondary)",
            }}
          >
            <span>
              Model: <strong style={{ color: "var(--text-primary)" }}>{modelInfo.model}</strong>
            </span>
            <span>
              Accuracy: <strong style={{ color: "var(--accent)" }}>{modelInfo.accuracy}</strong>
            </span>
            <span>
              Endpoint: <strong style={{ color: "var(--text-primary)" }}>{API_URL}</strong>
            </span>
          </div>
        )}

        {/* Connection error banner */}
        {connectionError && (
          <div
            className="animate-fade-in"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0.75rem 1.25rem",
              borderRadius: "var(--radius)",
              background: "#ef44441a",
              border: "1px solid #ef444433",
              fontSize: "0.8125rem",
              color: "var(--danger)",
            }}
          >
            <span>✕ Cannot reach backend at <strong>{API_URL}</strong> — {connectionError}</span>
            <button
              className="btn-ghost"
              onClick={connectToBackend}
              style={{ fontSize: "0.75rem", padding: "0.375rem 0.75rem" }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Two column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1.25rem",
          }}
        >
          {/* Left: Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <SignalInput
              signal={signal}
              setSignal={setSignal}
              patientId={patientId}
              setPatientId={setPatientId}
            />

            {/* Analyze Button */}
            <button
              id="analyze-btn"
              className="btn-primary"
              onClick={handleAnalyze}
              disabled={signal.length !== 187 || !isConnected || analyzing}
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "0.875rem",
                fontSize: "0.9375rem",
              }}
            >
              {analyzing ? (
                <>
                  <span
                    style={{
                      display: "inline-block",
                      width: 16,
                      height: 16,
                      border: "2px solid transparent",
                      borderTop: "2px solid var(--bg-primary)",
                      borderRadius: "50%",
                      animation: "spin 0.6s linear infinite",
                    }}
                  />
                  Analyzing...
                </>
              ) : (
                <>🫀 Analyze ECG</>
              )}
            </button>

            {error && (
              <div
                style={{
                  padding: "0.75rem 1rem",
                  borderRadius: "var(--radius)",
                  background: "#ef44441a",
                  border: "1px solid #ef444433",
                  fontSize: "0.8125rem",
                  color: "var(--danger)",
                }}
              >
                ✕ {error}
              </div>
            )}
          </div>

          {/* Right: Results */}
          <ResultCard result={result} isLoading={analyzing} />
        </div>

        {/* Waveform – full width */}
        <div className="card" style={{ padding: "1rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "0.75rem",
            }}
          >
            <span style={{ fontSize: "0.875rem" }}>📈</span>
            <span
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                color: "var(--text-secondary)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              ECG Waveform
            </span>
          </div>
          <WaveformChart signal={signal} prediction={result?.prediction} />
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "1rem",
          fontSize: "0.6875rem",
          color: "var(--text-muted)",
          borderTop: "1px solid var(--border-subtle)",
        }}
      >
        ECG Monitor • ML-Powered Arrhythmia Detection • For research use only
      </footer>

      {/* Spin keyframe for loading button */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          main > div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
