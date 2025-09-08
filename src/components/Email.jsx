import React from "react";
import {
  Mail,
  BarChart3,
  Slack,
  FileSpreadsheet,
  Settings,
} from "lucide-react";

export default function Email() {
  return (
    <div className="flex items-center justify-center p-6 bg-white">
      <div className="grid w-full max-w-6xl grid-cols-1 overflow-hidden border rounded-lg shadow-sm md:grid-cols-2">
        
        {/* Left Section */}
        <div className="p-6 border-r">
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left border">Email</th>
                  <th className="p-2 text-left border">Role</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2 border">emilyaug@cs.stanford.edu</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs text-blue-700 bg-blue-100 rounded">
                      Software
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border">jaxnr@mit.edu</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs text-red-700 bg-red-100 rounded">
                      Hardware
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border">amanda.li@jive.edu</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs text-purple-700 bg-purple-100 rounded">
                      AI
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border">danielcho@berkeley.edu</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs text-pink-700 bg-pink-100 rounded">
                      Marketing
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border">jkim28@ucla.edu</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs text-blue-700 bg-blue-100 rounded">
                      Software
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border">mhuang@princeton.edu</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs text-red-700 bg-red-100 rounded">
                      Hardware
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border">jmliker@college.harvard.edu</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs text-pink-700 bg-pink-100 rounded">
                      Marketing
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-2 border">nkapoor@uchicago.edu</td>
                  <td className="p-2 border">
                    <span className="px-2 py-1 text-xs text-purple-700 bg-purple-100 rounded">
                      AI
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Button */}
          <div className="flex items-center justify-center mt-4">
            <button className="flex items-center px-4 py-2 text-sm text-white bg-black rounded-md">
              <Mail className="w-4 h-4 mr-2" />
              Email Sent
            </button>
          </div>

          {/* Text */}
          <div className="mt-6 text-center">
            <h3 className="text-lg font-semibold">Send personalized emails</h3>
            <p className="mt-1 text-sm text-gray-600">
              Write and send emails at scale, pulling customized variables
              directly from your spreadsheet.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <div className="relative flex items-center justify-center w-64 h-64">
            {/* Center Icon */}
            <div className="flex items-center justify-center w-16 h-16 text-white bg-blue-600 rounded-lg shadow-lg">
              <Settings className="w-8 h-8" />
            </div>

            {/* Connected Icons */}
            <div className="absolute top-0 flex items-center justify-center w-12 h-12 -translate-x-1/2 bg-white border rounded-lg shadow left-1/2">
              <Mail className="w-6 h-6 text-red-500" />
            </div>
            <div className="absolute bottom-0 flex items-center justify-center w-12 h-12 -translate-x-1/2 bg-white border rounded-lg shadow left-1/2">
              <FileSpreadsheet className="w-6 h-6 text-purple-600" />
            </div>
            <div className="absolute left-0 flex items-center justify-center w-12 h-12 -translate-y-1/2 bg-white border rounded-lg shadow top-1/2">
              <BarChart3 className="w-6 h-6 text-green-500" />
            </div>
            <div className="absolute right-0 flex items-center justify-center w-12 h-12 -translate-y-1/2 bg-white border rounded-lg shadow top-1/2">
              <Slack className="w-6 h-6 text-pink-500" />
            </div>
          </div>

          {/* Text */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold">
              Automate your data&apos;s next steps
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Create automations for dataflow into and out of your tools in
              real-time from your favorite third-party tools.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}