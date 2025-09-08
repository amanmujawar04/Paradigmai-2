import React, { useState } from "react";

function HeroSection() {
  const companies = [
    {
      num: "1",
      company: "Tesla",
      website: "https://www.tesla.com",
      category: "Hardware",
      revenue: "$53.8B",
      competitors: "Ford, General Motors, BMW",
      description: "Tesla, Inc. is an American...",
    },
    {
      num: "2",
      company: "Meta",
      website: "https://www.meta.com",
      category: "Software",
      revenue: "$114.9B",
      competitors: "Google, Apple, Amazon",
      description: "Meta Platforms, Inc. is a le...",
    },
    {
      num: "3",
      company: "Zoom",
      website: "https://www.zoom.com",
      category: "Software",
      revenue: "$4.5B",
      competitors: "Microsoft Teams, Google Meet",
      description: "Zoom Communications, Inc....",
    },
    {
      num: "4",
      company: "AMD",
      website: "https://www.amd.com",
      category: "Hardware",
      revenue: "$23.6B",
      competitors: "Intel, Nvidia, Qualcomm",
      description: "AMD (Advanced Micro Devices)...",
    },
    {
      num: "5",
      company: "NVIDIA",
      website: "https://www.nvidia.com",
      category: "AI",
      revenue: "$130.8B",
      competitors: "AMD, Intel, Apple",
      description: "NVIDIA Corporation is a le...",
    },
    {
      num: "6",
      company: "Apple",
      website: "https://www.apple.com/",
      category: "Hardware",
      revenue: "$391.0B",
      competitors: "Samsung, Xiaomi, Huawei",
      description: "Apple Inc. is an American...",
    },
    {
      num: "7",
      company: "Microsoft",
      website: "https://www.microsoft.com/en-in/",
      category: "Software",
      revenue: "$245.1B",
      competitors: "Apple, Google (Alphabet)",
      description: "Microsoft Corporation is a...",
    },
    {
      num: "8",
      company: "Google",
      website: "https://www.google.com/",
      category: "Software",
      revenue: "$307.4B",
      competitors: "Adobe, Amazon, Apple",
      description: "Google is a public software...",
    },
    {
      num: "9",
      company: "Amazon",
      website: "https://www.amazon.in/",
      category: "Retail",
      revenue: "$638.0B",
      competitors: "Walmart, eBay, Alibaba",
      description: "Amazon is a multinational...",
    },
    {
      num: "10",
      company: "Intel",
      website: "https://www.intel.in/content/www/in/en/homepage.html",
      category: "Hardware",
      revenue: "$53.1B",
      competitors: "AMD, Nvidia, Taiwan",
      description: "Intel Corporation designs...",
    },
    {
      num: "11",
      company: "Adobe",
      website: "https://www.adobe.com/",
      category: "Software",
      revenue: "$21.5B",
      competitors: "Autodesk, Corel, Canva",
      description: "Adobe Inc. is a global tech...",
    },
  ];

  const [showData, setShowData] = useState(true);

  return (
    <div>
      <section className="flex flex-col items-center justify-start px-4 py-8 text-center bg-black md:px-6 md:py-10">
        {/* Title */}
        <h1 className="pl-4 mb-4 text-3xl text-white md:text-6xl font-manrope md:pl-20">
          The Spreadsheet to automate<br />
          manual data collection
        </h1>
        {/* Subtitle */}
        <h2 className="max-w-xl pl-4 mb-8 text-base text-gray-200 md:text-lg md:max-w-4xl md:pl-20">
          A workspace to gather, structure, and take action<br />on data with human-level precision.
        </h2>
        {/* Buttons */}
        <div className="flex flex-col gap-4 pl-4 md:pl-20 sm:flex-row">
          <button className="px-6 py-3 font-medium text-black transition bg-white rounded-md hover:bg-gray-200">
            Try it now
          </button>
          <button className="flex items-center justify-center gap-2 px-6 py-3 font-medium text-white transition bg-black border border-white rounded-md hover:bg-gray-700">
            Request a Demo →
          </button>
        </div>
      </section>

      {/*  H1 and Button */}
      <section className="flex flex-col items-center justify-between max-w-6xl px-4 mx-auto mt-10 md:flex-row md:px-6 md:mt-12">
        <h1 className="mb-4 text-2xl font-semibold text-gray-800 md:text-2xl md:mb-0">
          ❒ Company List
        </h1>
        <button
          onClick={() => setShowData((prev) => !prev)}
          className="px-5 py-2 font-medium text-white transition bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Enrich
        </button>
      </section>

      {/* Responsive Table */}
      {showData && (
        <div className="max-w-full p-2 mx-auto mt-6 overflow-x-auto bg-white shadow-lg md:p-4 md:max-w-6xl">
          <table className="min-w-[600px] w-full text-black border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-2 py-2 text-left border md:px-4">Sl</th>
                <th className="px-2 py-2 text-left border md:px-4">Company</th>
                <th className="px-2 py-2 text-left border md:px-4">Company Website</th>
                <th className="px-2 py-2 text-left border md:px-4">Category</th>
                <th className="px-2 py-2 text-left border md:px-4">Revenue</th>
                <th className="px-2 py-2 text-left border md:px-4">Competitors</th>
                <th className="px-2 py-2 text-left border md:px-4">Description</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company) => (
                <tr
                  key={company.num}
                  className="transition-colors duration-200 hover:bg-gray-100"
                >
                  <td className="px-2 py-2 border md:px-4">{company.num}</td>
                  <td className="px-2 py-2 border md:px-4">{company.company}</td>
                  <td className="px-2 py-2 border md:px-4 max-w-[160px] overflow-hidden whitespace-nowrap text-ellipsis">
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {company.website}
                    </a>
                  </td>
                  <td className="px-2 py-2 border md:px-4">{company.category}</td>
                  <td className="px-2 py-2 border md:px-4">{company.revenue}</td>
                  <td className="px-2 py-2 border md:px-4">{company.competitors}</td>
                  <td className="px-2 py-2 border md:px-4">{company.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default HeroSection;