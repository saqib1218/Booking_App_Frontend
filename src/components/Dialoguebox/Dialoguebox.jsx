import React from 'react';

export default function Dialoguebox({ open, onClose, type = 'info', title, message }) {
  if (!open) return null;
  const isSuccess = type === 'success';
  const isError = type === 'error';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-[90%] max-w-md rounded-lg bg-white shadow-xl p-5">
        <div className="flex items-start gap-3">
          <div className={`mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full ${isSuccess ? 'bg-green-100 text-green-700' : isError ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
            {isSuccess ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            ) : isError ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M11 7h2v2h-2V7zm0 4h2v6h-2v-6zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>
            )}
          </div>
          <div className="flex-1">
            {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
            {message && <p className="mt-1 text-sm text-gray-700 whitespace-pre-line">{message}</p>}
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <button onClick={onClose} className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md font-medium hover:opacity-90">OK</button>
        </div>
      </div>
    </div>
  );
}
