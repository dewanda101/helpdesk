export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold">Helpdesk System</h1>
        <p className="mt-4 text-gray-600">Welcome to Helpdesk Management System</p>
        
        <div className="mt-8">
          <div className="bg-blue-50 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Getting Started</h2>
            <ul className="space-y-2">
              <li>✓ Frontend (Next.js) Running on port 3000</li>
              <li>✓ Backend (Laravel) should be running on port 8000</li>
              <li>✓ Database (MySQL) configured</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
