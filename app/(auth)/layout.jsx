import React from 'react'

export default function AuthLayout({ children }) {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-foreground mb-2">
            TodoZen
          </h1>
          <p className="text-muted-foreground text-sm">
            Simple, clean task management
          </p>
        </div>
        {children}
      </div>
    </main>
  )
}
