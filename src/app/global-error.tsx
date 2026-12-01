"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", fontFamily: "sans-serif" }}>
          <div style={{ textAlign: "center", maxWidth: "400px" }}>
            <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "0.75rem" }}>
              Something went wrong
            </h1>
            <p style={{ color: "#6D7772", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
              A critical error occurred. Please refresh the page.
            </p>
            <button
              onClick={reset}
              style={{ padding: "0.625rem 1.5rem", background: "#123D32", color: "#F7F5EF", borderRadius: "0.375rem", border: "none", cursor: "pointer", fontSize: "0.875rem" }}
            >
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
