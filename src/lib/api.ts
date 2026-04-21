// ── Types ──────────────────────────────────────────────
export interface HealthResponse {
  status: string;
  model: string;
  accuracy: string;
}

export interface PredictRequest {
  signal: number[];
  patient_id: string;
}

export interface PredictResponse {
  patient_id: string;
  prediction: string;
  confidence: string;
  alert: string;
  probabilities: {
    Normal: number;
    Supraventricular: number;
    Ventricular: number;
  };
}

export interface ApiError {
  error: string;
}

// ── Helpers ────────────────────────────────────────────
// All requests go through Next.js API routes (/api/health, /api/predict)
// which proxy to the Colab backend server-side, bypassing CORS.

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      throw new Error(
        body?.error || `HTTP ${res.status}: ${res.statusText}`
      );
    }

    return await res.json();
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("Request timed out. Is the backend running?");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Ping the backend health endpoint (via Next.js proxy)
 */
export async function checkHealth(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>("/api/health");
}

/**
 * Send ECG signal for arrhythmia prediction (via Next.js proxy)
 */
export async function predictECG(
  signal: number[],
  patientId: string = "unknown"
): Promise<PredictResponse> {
  const body: PredictRequest = { signal, patient_id: patientId };

  const data = await apiFetch<PredictResponse | ApiError>("/api/predict", {
    method: "POST",
    body: JSON.stringify(body),
  });

  if ("error" in data) {
    throw new Error(data.error);
  }

  return data as PredictResponse;
}
