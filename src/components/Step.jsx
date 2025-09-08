import React, { useState } from "react";

const companies = [
  { Sl: "1", name: "Mintlify", stage: "Series A", status: "blue" },
  { Sl: "2", name: "Etched", stage: "Series A", status: "blue" },
  { Sl: "3", name: "Ramp", stage: "Series E+", status: "blue" },
  { Sl: "4", name: "The Browser Company", stage: "Series B", status: "blue" },
  { Sl: "5", name: "Langchain", stage: "Series B", status: "blue" },
  { Sl: "6", name: "Mixpanel", stage: "Series C", status: "yellow" },
  { Sl: "7", name: "Astranis", stage: "Series D", status: "blue" },
  { Sl: "8", name: "Cresta", stage: "Series D", status: "yellow" },
  { Sl: "9", name: "Octolane AI", stage: "Seed", status: "blue" },
  { Sl: "10", name: "Anysphere", stage: "Series C", status: "blue" },
  { Sl: "11", name: "Cognition AI", stage: "Series B", status: "blue" },
];

const providers = [
  {
    name: "Medical City Healthcare",
    care: ["Emergency", "Surgery"],
    cost: 200,
    website: "http://medicalcity...",
  },
  {
    name: "Omega Medical Hospital",
    care: ["Emergency", "Surgery"],
    cost: 150,
    website: "http://omegamed...",
  },
  {
    name: "HCA Healthcare",
    care: ["Pediatrics", "Emergency"],
    cost: 300,
    website: "http://hcahealthcare...",
  },
  {
    name: "Medical Healthcare Inter...",
    care: ["Emergency"],
    cost: 250,
    website: "http://medicalci...",
  },
  {
    name: "Sunrise Health Center",
    care: ["General Practitioner"],
    cost: 180,
    website: "http://sunrise...",
  },
  {
    name: "Valley Medical Institute",
    care: ["Pediatrics", "Cardiology"],
    cost: 220,
    website: "http://valley...",
  },
  {
    name: "Metro Health Partners",
    care: ["Maternity", "Surgery"],
    cost: 275,
    website: "http://metro...",
  },
  {
    name: "Coastal Medical Group",
    care: ["Emergency", "ENT"],
    cost: 160,
    website: "http://coastal...",
  },
  {
    name: "Pioneer Healthcare",
    care: ["Pediatrics", "Maternity"],
    cost: 310,
    website: "http://pioneer...",
  },
];

const statusColors = {
  blue: "bg-blue-500",
  yellow: "bg-yellow-500",
};

const careTypeColors = {
  Emergency: "bg-blue-100 text-blue-700",
  Surgery: "bg-purple-100 text-purple-700",
  Pediatrics: "bg-yellow-100 text-yellow-700",
  "General Practitioner": "bg-pink-100 text-pink-700",
  Cardiology: "bg-green-100 text-green-700",
  Maternity: "bg-teal-100 text-teal-700",
  ENT: "bg-red-100 text-red-700",
};

const Step = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="flex flex-col items-center p-4 bg-gray-50 sm:p-6">
      <div className="w-full max-w-6xl">
        {/* Step Navigation */}
        <div className="flex flex-col items-center justify-between gap-3 mb-6 sm:flex-row">
          {["Step 1", "Step 2", "Step 3"].map((label, idx) => {
            const current = idx + 1;
            return (
              <button
                key={idx}
                onClick={() => setStep(current)}
                className={`w-full sm:w-auto px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  step === current
                    ? "bg-blue-600 text-white shadow-md"
                    : "border border-gray-400 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Upload */}
          <section className="p-6 bg-white border rounded-lg shadow-sm">
            <h2 className="mb-3 text-lg font-semibold sm:text-xl">Upload</h2>
            <p className="mb-6 text-sm text-gray-600">
              Import raw data from spreadsheets, CRMs, or APIs. Or start fresh by asking chat for the data you need.
            </p>
            <div className="flex flex-col items-center justify-center p-6 transition border border-gray-400 border-dashed rounded-md bg-gray-50 hover:bg-gray-100">
              <div className="flex items-center justify-center bg-blue-600 rounded-full w-14 h-14">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 9.293a1 1 0 00-1.414 0L11 13.586V3a1 1 0 10-2 0v10.586L4.707 9.293a1 1 0 00-1.414 1.414l6 6a1 1 0 001.414 0l6-6a1 1 0 000-1.414z" clipRule="evenodd"/>
                </svg>
              </div>
              <p className="mt-2 font-medium text-gray-700">Uploaded</p>
            </div>
          </section>

          {/* Enrich */}
          <section className="p-6 bg-white border rounded-lg shadow-sm">
            <h2 className="mb-3 text-lg font-semibold sm:text-xl">Enrich</h2>
            <p className="mb-6 text-sm text-gray-600">
              Enhance your data with relevant info by adding columns and prompts. Paradigm pulls from trusted sources quickly.
            </p>
            <div className="overflow-x-auto border rounded-md">
              <table className="min-w-[240px] w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 text-left">Emails</th>
                    <th className="p-2 text-left">Role</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-2">ryan@nexora.com</td>
                    <td className="p-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded">
                        Software
                      </span>
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-2">michelle.lee@gmail.com</td>
                    <td className="p-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded">
                        Marketing
                      </span>
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-2">sarah@replit.com</td>
                    <td className="p-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded">
                        Design
                      </span>
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-2">elad@guild.xyz</td>
                    <td className="p-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded">
                        AI
                      </span>
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-2">josh@linear.app</td>
                    <td className="p-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded">
                        Software
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Take Action */}
          <section className="p-6 bg-white border rounded-lg shadow-sm">
            <h2 className="mb-3 text-lg font-semibold sm:text-xl">Take Action</h2>
            <p className="mb-6 text-sm text-gray-600">
              Collaborate or edit the generated data and then take action. Paradigm suggests actions based on the enriched data.
            </p>
            <div className="overflow-x-auto border rounded-md">
              <table className="min-w-[240px] w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 text-left">Emails</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    "ryan@nexora.com",
                    "sarah@replit.com",
                    "elad@guild.xyz",
                    "josh@linear.app",
                  ].map((email) => (
                    <tr key={email} className="border-t">
                      <td className="p-2">{email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Tables Section */}
        <div className="grid gap-6 px-4 py-6 lg:grid-cols-2 lg:px-16">
          {/* Companies Table */}
          <div className="p-4 overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-[320px] w-full border-collapse">
              <thead>
                <tr className="text-left bg-gray-100">
                  <th className="p-2">Sl</th>
                  <th className="p-2">Company</th>
                  <th className="p-2">Funding Stage</th>
                </tr>
              </thead>
              <tbody>
                {companies.map(({ Sl, name, stage, status }) => (
                  <tr
                    key={Sl}
                    className="transition duration-200 border-b hover:bg-gray-50"
                  >
                    <td className="p-2">{Sl}</td>
                    <td className="p-2">{name}</td>
                    <td className="flex items-center p-2 space-x-2">
                      <span
                        className={`h-3 w-3 rounded-full ${statusColors[status]}`}
                      />
                      <span>{stage}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Healthcare Providers Table */}
          <div className="p-4 overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-[320px] w-full border-collapse text-sm">
              <thead>
                <tr className="text-left bg-gray-100">
                  <th className="p-2">Healthcare Provider</th>
                  <th className="p-2">Care Types</th>
                  <th className="p-2">Cost</th>
                  <th className="p-2">Website</th>
                </tr>
              </thead>
              <tbody>
                {providers.map(({ name, care, cost, website }, i) => (
                  <tr
                    key={i}
                    className="transition duration-200 border-b hover:bg-gray-50"
                  >
                    <td className="p-2">{name}</td>
                    <td className="flex flex-wrap gap-1 p-2">
                      {care.map((c, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-1 rounded text-xs font-medium ${careTypeColors[c]}`}
                        >
                          {c}
                        </span>
                      ))}
                    </td>
                    <td className="p-2">{cost}</td>
                    <td className="p-2 max-w-[140px] truncate text-blue-500 underline">
                      <a href={website} target="_blank" rel="noreferrer">
                        {website}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="px-4 py-2 mt-3 text-sm text-blue-600 transition border border-blue-300 rounded hover:bg-blue-50">
              + Add row
            </button>
          </div>
        </div>

     
  <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2">
  {/* Left Column */}
  <div className="flex flex-col justify-center">
    <h1 className="mb-2 text-2xl font-bold">Organize with Custom Columns</h1>
    <p className="text-gray-600">
      Define custom columns using AI and fetch specific data on demand. Detail the data type and format, prompt for information, and sort to your needs.
    </p>
  </div>

  {/* Right Column */}
  <div className="flex flex-col justify-center">
    <h1 className="mb-2 text-2xl font-bold">Ask Chatbot for Data</h1>
    <p className="text-gray-600">
      Use our contextually aware engine to query your spreadsheet like a conversation.
    </p>
  </div>
</div>

      </div>
    </div>
  );
};

export default Step;