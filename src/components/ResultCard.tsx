"use client";

import React from "react";
import type { PredictResponse } from "@/lib/api";

interface ResultCardProps {
  result: PredictResponse | null;
  isLoading: boolean;
}

export default function ResultCard({ result, isLoading }: ResultCardProps) {
  if (isLoading) {
    return (
      <div id="result-card" className="card">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "1rem",
          }}
        >
          <span style={{ fontSize: "0.875rem" }}>🔬</span>
          <span
            style={{
              fontSize: "0.8125rem",
              fontWeight: 600,
              color: "var(--text-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Analyzing...
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div className="loading-shimmer" style={{ height: 32, borderRadius: 8 }} />
          <div className="loading-shimmer" style={{ height: 20, borderRadius: 8, width: "60%" }} />
          <div className="loading-shimmer" style={{ height: 48, borderRadius: 8 }} />
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div
        id="result-card"
        className="card"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 200,
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "var(--bg-surface)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.25rem",
            marginBottom: "0.75rem",
          }}
        >
          💓
        </div>
        <p
          style={{
            fontSize: "0.875rem",
            color: "var(--text-secondary)",
            fontWeight: 500,
          }}
        >
          No analysis yet
        </p>
        <p
          style={{
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            marginTop: "0.25rem",
          }}
        >
          Load a signal and click Analyze
        </p>
      </div>
    );
  }

  const badgeClass =
    result.prediction === "Normal"
      ? "badge-success"
      : result.prediction === "Supraventricular"
      ? "badge-warning"
      : "badge-danger";

  const probabilities = [
    {
      label: "Normal",
      value: result.probabilities.Normal,
      color: "var(--success)",
    },
    {
      label: "Supraventricular",
      value: result.probabilities.Supraventricular,
      color: "var(--warning)",
    },
    {
      label: "Ventricular",
      value: result.probabilities.Ventricular,
      color: "var(--danger)",
    },
  ];

  return (
    <div id="result-card" className="card animate-slide-up">
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          marginBottom: "1.25rem",
        }}
      >
        <span style={{ fontSize: "0.875rem" }}>🔬</span>
        <span
          style={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            color: "var(--text-secondary)",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          Analysis Result
        </span>
      </div>

      {/* Prediction */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "0.6875rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "0.25rem",
            }}
          >
            Classification
          </p>
          <span className={`badge ${badgeClass}`} style={{ fontSize: "0.875rem" }}>
            {result.prediction}
          </span>
        </div>
        <div style={{ textAlign: "right" }}>
          <p
            style={{
              fontSize: "0.6875rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "0.25rem",
            }}
          >
            Confidence
          </p>
          <p
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              lineHeight: 1,
            }}
          >
            {result.confidence}
          </p>
        </div>
      </div>

      {/* Alert */}
      <div
        style={{
          padding: "0.75rem 1rem",
          borderRadius: "var(--radius)",
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          marginBottom: "1.25rem",
          fontSize: "0.8125rem",
          lineHeight: 1.5,
        }}
      >
        {result.alert}
      </div>

      {/* Probability Bars */}
      <div>
        <p
          style={{
            fontSize: "0.6875rem",
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: "0.75rem",
          }}
        >
          Probability Distribution
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          {probabilities.map((p) => (
            <div key={p.label}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.25rem",
                  fontSize: "0.75rem",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>
                  {p.label}
                </span>
                <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                  {p.value.toFixed(1)}%
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${p.value}%`,
                    background: p.color,
                    boxShadow: `0 0 8px ${p.color}40`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Patient */}
      {result.patient_id && result.patient_id !== "unknown" && (
        <p
          style={{
            marginTop: "1rem",
            fontSize: "0.6875rem",
            color: "var(--text-muted)",
          }}
        >
          Patient: {result.patient_id}
        </p>
      )}
    </div>
  );
}
