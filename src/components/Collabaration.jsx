import React from "react";

export default function Collaboration() {
  return (
    <div className="flex items-center justify-center p-6 bg-gray-50">
      <div className="grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
        
        {/* Left Section */}
        <div className="p-6 bg-white shadow-sm rounded-xl">
          <h2 className="mb-2 text-xl font-semibold">
            Integrates with data you already trust
          </h2>
          <p className="mb-6 text-gray-600">
            Engage with our diversified set of data providers or integrate with
            your own stack.
          </p>

          {/* Providers */}
          <div className="flex flex-wrap gap-4">
            {[
              { name: "Crunchbase", short: "cb", color: "bg-blue-500" },
              { name: "RocketReach", short: "🚀", color: "bg-indigo-500" },
              { name: "Apollo.io", short: "✦", color: "bg-gray-800" },
              { name: "LinkedIn", short: "in", color: "bg-blue-700" },
            ].map((provider, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-3 border rounded-lg shadow-sm bg-gray-50"
              >
                <div
                  className={`w-8 h-8 flex items-center justify-center text-white rounded ${provider.color}`}
                >
                  {provider.short}
                </div>
                <span className="font-medium text-gray-800">
                  {provider.name} Connected
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="p-6 overflow-x-auto bg-white shadow-sm rounded-xl">
          <h2 className="mb-2 text-xl font-semibold">Collaborate together</h2>
          <p className="mb-6 text-gray-600">
            Work with your team in real time to track changes, leave comments,
            and enrich data together.
          </p>

          {/* Table */}
          <table className="w-full text-sm text-left border-collapse min-w-[500px]">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 border">#</th>
                <th className="px-3 py-2 border">Name</th>
                <th className="px-3 py-2 border">Company</th>
                <th className="px-3 py-2 border">LinkedIn</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 1, name: "Maya Trent", company: "Notion" },
                { id: 2, name: "Sasha (editing)", highlight: true },
                { id: 3, name: "Evan Delgado", company: "The Browser Company" },
                { id: 4, name: "Priya Anand", company: "Notion" },
                { id: 5, name: "Toby Chen", editor: "Michael", highlight: true },
                { id: 6, name: "Alyssa Crane" },
                { id: 7, name: "Marcus Yeung" },
              ].map((row) => (
                <tr
                  key={row.id}
                  className={row.highlight ? "bg-indigo-50" : ""}
                >
                  <td className="px-3 py-2 border">{row.id}</td>
                  <td className="px-3 py-2 border">{row.name}</td>
                  <td className="px-3 py-2 border">
                    {row.company && (
                      <span className="px-2 py-1 text-xs bg-gray-100 rounded">
                        {row.company}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 border">
                    {row.editor && (
                      <span className="px-2 py-1 text-xs text-white bg-gray-800 rounded">
                        {row.editor}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}