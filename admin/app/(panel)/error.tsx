"use client";

import { DatabaseZap } from "lucide-react";

export default function PanelError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="card mx-auto mt-10 max-w-lg p-8 text-center">
      <DatabaseZap className="mx-auto h-10 w-10 text-amber-600" />
      <h1 className="mt-3 font-display text-2xl font-bold">Could not load this page</h1>
      <p className="mt-2 text-sm text-gray-600">
        Check your internet connection and try again. If it still fails, ask your developer to check the backend and that this computer’s IP address is allowed in MongoDB Atlas.
      </p>
      <button onClick={reset} className="btn-gold mt-5">Try again</button>
    </div>
  );
}
