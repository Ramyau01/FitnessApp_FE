export function ClerkSkeleton() {
  return (
    <div
      style={{
        width: 400,
        background: "white",
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.06)",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "2rem 2rem 1.5rem" }}>
        {/* title + subtitle */}
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div
            className="bg-gray-200 animate-pulse"
            style={{
              height: 22,
              width: 160,
              borderRadius: 6,
              margin: "0 auto 10px",
            }}
          />
          <div
            className="bg-gray-200 animate-pulse"
            style={{
              height: 14,
              width: 230,
              borderRadius: 4,
              margin: "0 auto",
            }}
          />
        </div>

        {/* oauth buttons */}
        <div style={{ display: "flex", gap: 10, marginBottom: "1.25rem" }}>
          <div
            className="bg-gray-200 animate-pulse"
            style={{ flex: 1, height: 40, borderRadius: 8 }}
          />
          <div
            className="bg-gray-200 animate-pulse"
            style={{ flex: 1, height: 40, borderRadius: 8 }}
          />
          <div
            className="bg-gray-200 animate-pulse"
            style={{ flex: 1, height: 40, borderRadius: 8 }}
          />
        </div>

        {/* or divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: "1.25rem",
          }}
        >
          <div style={{ flex: 1, height: 1, background: "#e8e8e8" }} />
          <div
            className="bg-gray-200 animate-pulse"
            style={{ height: 13, width: 16, borderRadius: 3 }}
          />
          <div style={{ flex: 1, height: 1, background: "#e8e8e8" }} />
        </div>

        {/* email field */}
        <div style={{ marginBottom: "1rem" }}>
          <div
            className="bg-gray-200 animate-pulse"
            style={{ height: 13, width: 90, borderRadius: 3, marginBottom: 8 }}
          />
          <div
            className="bg-gray-200 animate-pulse"
            style={{ height: 40, borderRadius: 8 }}
          />
        </div>

        {/* password field */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            className="bg-gray-200 animate-pulse"
            style={{ height: 13, width: 65, borderRadius: 3, marginBottom: 8 }}
          />
          <div
            className="bg-gray-200 animate-pulse"
            style={{ height: 40, borderRadius: 8 }}
          />
        </div>

        {/* continue button */}
        <div
          className="bg-gray-200 animate-pulse"
          style={{ height: 42, borderRadius: 8, opacity: 0.5 }}
        />
      </div>

      {/* footer */}
      <div
        style={{
          borderTop: "1px solid #f0f0f0",
          padding: "1rem 2rem",
          background: "#fafafa",
        }}
      >
        <div
          className="bg-gray-200 animate-pulse"
          style={{
            height: 13,
            width: 180,
            borderRadius: 3,
            margin: "0 auto 12px",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <div
            className="bg-gray-200 animate-pulse"
            style={{ width: 14, height: 14, borderRadius: "50%" }}
          />
          <div
            className="bg-gray-200 animate-pulse"
            style={{ height: 13, width: 90, borderRadius: 3 }}
          />
        </div>
        <div
          style={{
            height: 13,
            width: 110,
            borderRadius: 3,
            background: "#fde8d8",
            margin: "8px auto 0",
          }}
        />
      </div>
    </div>
  );
}
