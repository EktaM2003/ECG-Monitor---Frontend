"use client";

import React, { useMemo } from "react";

interface WaveformChartProps {
  signal: number[];
  prediction?: string | null;
}

export default function WaveformChart({ signal, prediction }: WaveformChartProps) {
  const width = 800;
  const height = 200;
  const padding = { top: 20, right: 20, bottom: 20, left: 40 };

  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const pathData = useMemo(() => {
    if (signal.length === 0) return "";

    const minVal = Math.min(...signal);
    const maxVal = Math.max(...signal);
    const range = maxVal - minVal || 1;

    return signal
      .map((v, i) => {
        const x = padding.left + (i / (signal.length - 1)) * chartWidth;
        const y =
          padding.top +
          chartHeight -
          ((v - minVal) / range) * chartHeight;
        return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(" ");
  }, [signal, chartWidth, chartHeight, padding.left, padding.top]);

  // Color based on prediction
  const lineColor =
    prediction === "Normal"
      ? "var(--success)"
      : prediction === "Supraventricular"
      ? "var(--warning)"
      : prediction === "Ventricular"
      ? "var(--danger)"
      : "var(--accent)";

  if (signal.length === 0) {
    return (
      <div
        className="ecg-container"
        style={{
          height: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div className="ecg-grid" />
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.8125rem",
            zIndex: 1,
          }}
        >
          Load a signal to see the waveform
        </p>
      </div>
    );
  }

  return (
    <div className="ecg-container animate-fade-in" style={{ position: "relative" }}>
      <div className="ecg-grid" />
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          position: "relative",
          zIndex: 1,
        }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Zero line */}
        {(() => {
          const minVal = Math.min(...signal);
          const maxVal = Math.max(...signal);
          const range = maxVal - minVal || 1;
          const zeroY =
            padding.top + chartHeight - ((0 - minVal) / range) * chartHeight;
          return (
            <line
              x1={padding.left}
              y1={zeroY}
              x2={padding.left + chartWidth}
              y2={zeroY}
              stroke="var(--text-muted)"
              strokeWidth="0.5"
              strokeDasharray="4,4"
              opacity={0.5}
            />
          );
        })()}

        {/* ECG Waveform */}
        <path
          d={pathData}
          fill="none"
          stroke={lineColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            filter: `drop-shadow(0 0 6px ${lineColor})`,
          }}
        />

        {/* Glow duplicate */}
        <path
          d={pathData}
          fill="none"
          stroke={lineColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.15}
        />
      </svg>

      {/* Label */}
      <div
        style={{
          position: "absolute",
          top: "0.5rem",
          right: "0.75rem",
          fontSize: "0.6875rem",
          color: "var(--text-muted)",
          zIndex: 2,
        }}
      >
        {signal.length} pts • Lead II
      </div>
    </div>
  );
}
