export default function BackendIndexPage() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: '40px', maxWidth: '800px', margin: '0 auto', color: '#0F172A' }}>
      <div style={{ display: 'inline-block', padding: '6px 14px', background: '#EFF6FF', color: '#2563EB', borderRadius: '9999px', fontSize: '13px', fontWeight: 'bold' }}>
        Next.js Backend API Server
      </div>
      <h1 style={{ fontSize: '32px', margin: '16px 0 8px 0' }}>HACKPRO Platform API Engine</h1>
      <p style={{ color: '#64748B', lineHeight: '1.6' }}>
        Next.js App Router API server powered by NoSQL (MongoDB/Mongoose) with microservices for QR Attendance, Compiler Sandboxing, Deliverables Incubation, and Event Scoping.
      </p>

      <div style={{ marginTop: '30px', padding: '20px', background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
        <h3 style={{ margin: '0 0 12px 0' }}>Available Endpoints:</h3>
        <ul style={{ lineHeight: '2' }}>
          <li><code>GET /api/health</code> - Server and NoSQL connection status</li>
          <li><code>GET /api/events</code> - List event architecture requests</li>
          <li><code>POST /api/events</code> - Submit new event inquiry (saves to MongoDB)</li>
          <li><code>POST /api/scanner</code> - Real-time QR attendance check-in verification</li>
          <li><code>POST /api/compiler</code> - Sandboxed code compilation & test cases evaluation</li>
          <li><code>GET /api/incubation</code> - Post-hackathon deliverables conversion pipeline</li>
        </ul>
      </div>

      <div style={{ marginTop: '24px', fontSize: '14px', color: '#64748B' }}>
        Frontend React Client: <a href="http://localhost:5173" style={{ color: '#2563EB' }}>http://localhost:5173</a>
      </div>
    </main>
  );
}
