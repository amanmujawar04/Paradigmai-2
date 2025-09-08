import React from "react";

export default function Transparent() {
  return (
    <div className="flex items-center justify-center p-6 bg-gray-50">
      <div className="grid w-full max-w-6xl grid-cols-1 overflow-hidden shadow-sm md:grid-cols-2 rounded-xl">
        
        {/* Left Section */}
        <div className="flex flex-col justify-center p-8 bg-gray-50">
          <h2 className="mb-4 text-3xl font-bold">
            Observable <br /> & transparent
          </h2>
          <p className="text-lg text-gray-600">
            View agent reasoning process and verified citations for every data point captured.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-center p-8 bg-gradient-to-b from-blue-900 to-blue-600">
          <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
            <p className="mb-2 font-medium text-gray-900">
              Found the acquisition date in press release to be November 17, 2020
            </p>
            <p className="mb-4 text-sm text-gray-600">
              “Gainsight was acquired by Vista Equity Partners on Nov 17, 2020”
            </p>

            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-blue-700 rounded-full">
                W
              </span>
              <span className="text-sm font-medium text-gray-700">Sources</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}