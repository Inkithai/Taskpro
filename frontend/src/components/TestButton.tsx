import { useState, useEffect } from 'react';

export default function TestButton() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-8">Tailwind CSS Test</h1>
      
      {/* Test 1: Basic purple button */}
      <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
        Purple Test Button
      </button>

      {/* Test 2: Text color */}
      <p className="text-purple-600 mt-4 text-xl">
        This text should be purple
      </p>

      {/* Test 3: Background gradient */}
      <div className="mt-6 p-6 bg-gradient-to-r from-purple-100 via-purple-50 to-purple-100 rounded-lg">
        <p className="text-purple-900">Gradient background test</p>
      </div>

      {/* Test 4: Check if any styles are applied at all */}
      <div className="mt-4 p-4 border-2 border-purple-400 bg-purple-50">
        <p className="text-purple-800">Border and background test</p>
      </div>

      {/* Debug info */}
      <div className="mt-8 p-4 bg-gray-100 rounded">
        <p className="font-mono text-sm">
          Component mounted: {mounted ? '✅' : '❌'}<br/>
          If you see this text and the purple elements above, Tailwind IS working!<br/>
          If everything looks plain/unstyled, Tailwind is NOT being applied.
        </p>
      </div>
    </div>
  );
}
