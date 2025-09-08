import React from "react";

export default function DataIntegration() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-10 bg-gray-100 sm:px-8 md:px-16 lg:px-24">
      {/* Title */}
      <h1 className="mb-4 font-serif text-3xl text-center text-black sm:text-4xl md:text-6xl lg:text-7xl">
        Collaborative <br /> and connected
      </h1>

      {/* Subtitle */}
      <h2 className="max-w-2xl mb-10 text-base text-center text-gray-700 sm:text-lg md:text-xl">
        Bring together scattered datasets into one <br /> collaborative space.
      </h2>

      {/* Two-column Section */}
      <div className="flex items-center justify-center w-full">
        <div className="grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left Section */}
          <div className="p-6 bg-white shadow-sm rounded-xl">
            <h2 className="mb-2 text-xl font-semibold">
              Connect data seamlessly
            </h2>
            <p className="mb-6 text-gray-600">
              Drag in files, spreadsheets, and more to unify sources into one
              centralized space.
            </p>

            <div className="flex flex-col items-center justify-between gap-3 p-4 border rounded-lg md:flex-row">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-md">
                  📊 Q1 Financials
                </span>
                <span className="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-md">
                  📋 Competitors
                </span>
                <span className="px-3 py-1 text-sm font-medium text-purple-700 bg-purple-100 rounded-md">
                  🏢 Company Web
                </span>
              </div>
              <button className="px-4 py-2 text-white transition bg-gray-800 rounded-lg hover:bg-gray-700">
                Submit
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="p-6 bg-white shadow-sm rounded-xl">
            <h2 className="mb-2 text-xl font-semibold">Search the web</h2>
            <p className="mb-6 text-gray-600">
              Upload data from any of your sources and watch it instantly
              integrate into your workspace.
            </p>

            <div className="p-4 space-y-4 border rounded-lg">
              {/* Names */}
              <input
                type="text"
                value="Patrick Collison, John Collison"
                readOnly
                className="w-full px-3 py-2 text-sm text-gray-800 border rounded-lg bg-gray-50"
              />

              {/* Process */}
              <div>
                <p className="text-sm font-medium text-gray-500">Process</p>
                <div className="mt-1">
                  <span className="px-3 py-1 text-sm bg-gray-100 border rounded-lg">
                    🔍 Stripe founders
                  </span>
                </div>
              </div>

              {/* Read */}
              <div>
                <p className="text-sm font-medium text-gray-500">Read</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  <span className="px-3 py-1 text-sm bg-gray-100 rounded-md">
                    📖 Wikipedia
                  </span>
                  <span className="px-3 py-1 text-sm bg-gray-100 rounded-md">
                    📺 CNBC
                  </span>
                  <span className="px-3 py-1 text-sm bg-gray-100 rounded-md">
                    📊 Crunchbase
                  </span>
                </div>
              </div>

              {/* Confirmed */}
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Confirmed from multiple sources
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-1 bg-gray-100 rounded-full">🌐</span>
                  <span className="px-2 py-1 bg-gray-100 rounded-full">📺</span>
                  <span className="px-2 py-1 bg-gray-100 rounded-full">📊</span>
                  <span className="px-2 py-1 bg-gray-100 rounded-full">+4</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}