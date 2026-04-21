"use client";

import React, { useState } from "react";
import { sampleBeats } from "@/lib/samples";

interface SignalInputProps {
  signal: number[];
  setSignal: (s: number[]) => void;
  patientId: string;
  setPatientId: (id: string) => void;
}

export default function SignalInput({
  signal,
  setSignal,
  patientId,
  setPatientId,
}: SignalInputProps) {
  const [rawText, setRawText] = useState("");
  const [validationMsg, setValidationMsg] = useState<string | null>(null);
  const [activeSample, setActiveSample] = useState<string | null>(null);

  function parseSignal(text: string) {
    setRawText(text);
    setActiveSample(null);
    if (!text.trim()) {
      setSignal([]);
      setValidationMsg(null);
      return;
    }

    const parts = text
      .split(/[\s,;\n]+/)
      .map((s) => s.trim())
      .filter((s) => s !== "");

    const nums = parts.map(Number);

    if (nums.some(isNaN)) {
      setValidationMsg("⚠ Contains non-numeric values");
      setSignal([]);
      return;
    }

    if (nums.length !== 187) {
      setValidationMsg(
        `Signal has ${nums.length} points — needs exactly 187`
      );
      setSignal(nums.length > 0 ? nums : []);
      return;
    }

    setValidationMsg(null);
    setSignal(nums);
  }

  function loadSample(index: number) {
    const sample = sampleBeats[index];
    setSignal(sample.signal);
    setRawText(sample.signal.join(", "));
    setActiveSample(sample.label);
    setValidationMsg(null);
  }

  return (
    <div id="signal-input" className="card animate-fade-in">
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span style={{ fontSize: "0.875rem" }}>📊</span>
          <span
            style={{
              fontSize: "0.8125rem",
              fontWeight: 600,
              color: "var(--text-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            ECG Signal Input
          </span>
        </div>
        <span
          style={{
            fontSize: "0.6875rem",
            color: signal.length === 187 ? "var(--success)" : "var(--text-muted)",
            fontWeight: 500,
          }}
        >
          {signal.length > 0 ? `${signal.length}/187 points` : "187 points required"}
        </span>
      </div>

      {/* Patient ID */}
      <div style={{ marginBottom: "0.75rem" }}>
        <label
          htmlFor="patient-id"
          style={{
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            display: "block",
            marginBottom: "0.375rem",
          }}
        >
          Patient ID (optional)
        </label>
        <input
          id="patient-id"
          className="input"
          type="text"
          placeholder="e.g. patient_001"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          style={{ maxWidth: "240px" }}
        />
      </div>

      {/* Sample Beats */}
      <div style={{ marginBottom: "0.75rem" }}>
        <p
          style={{
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            marginBottom: "0.375rem",
          }}
        >
          Quick load sample beat:
        </p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {sampleBeats.map((beat, i) => (
            <button
              key={beat.label}
              id={`sample-btn-${beat.label.toLowerCase()}`}
              className="btn-ghost"
              onClick={() => loadSample(i)}
              style={{
                borderColor:
                  activeSample === beat.label
                    ? "var(--accent)"
                    : undefined,
                color:
                  activeSample === beat.label
                    ? "var(--accent)"
                    : undefined,
              }}
            >
              {beat.label === "Normal"
                ? "🟢"
                : beat.label === "Supraventricular"
                ? "🟡"
                : "🔴"}{" "}
              {beat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Textarea */}
      <textarea
        id="signal-textarea"
        className="input"
        rows={5}
        placeholder="Paste 187 comma-separated values here...&#10;e.g. 0.00, 0.01, 0.02, 0.05, 0.12, ..."
        value={rawText}
        onChange={(e) => parseSignal(e.target.value)}
        style={{ width: "100%" }}
      />

      {validationMsg && (
        <p
          style={{
            marginTop: "0.375rem",
            fontSize: "0.75rem",
            color:
              signal.length === 187 ? "var(--success)" : "var(--warning)",
          }}
        >
          {validationMsg}
        </p>
      )}
    </div>
  );
}
