import React from "react";
import LeafletMap from "./LeafletMap";
import { useTheme } from "@/components/theme-provider";

const ReportDetailsModal = ({ report, onClose }) => {
  const { theme } = useTheme();

  if (!report) return null;

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-opacity-50 ${
        theme === "dark" ? "bg-black" : "bg-gray-800"
      }`}
    >
      <div
        className={`p-6 rounded-md shadow-md w-11/12 md:w-2/3 lg:w-1/2 relative ${
          theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-black"
        }`}
      >
        <button
          onClick={onClose}
          className={`absolute top-2 right-2 text-sm px-3 py-1 hover:underline ${
            theme === "dark" ? "text-red-400" : "text-red-500"
          }`}
        >
          Close
        </button>
        <h2 className="text-xl font-bold mb-4">Report Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm mb-2 font-medium">Description:</p>
            <p className="text-sm mb-4">{report.description}</p>

            <p className="text-sm mb-2 font-medium">Type:</p>
            <p className="text-sm mb-4">{report.report_type}</p>

            {report.image && (
              <div className="h-64 w-full mb-4">
                <p className="text-sm mb-2 font-medium">Image:</p>
                <img
                  src={report.image}
                  alt="Report"
                  className="w-full h-full object-cover rounded-md shadow-sm"
                />
              </div>
            )}
          </div>
          <div>
            <p className="text-sm mb-2 font-medium">Status:</p>
            <p className="text-sm mb-4">{report.status}</p>

            <p className="text-sm mb-2 font-medium">Created At:</p>
            <p className="text-sm mb-4">{report.created_at}</p>

            <p className="text-sm mb-2 font-medium">Location:</p>
            <div className="h-64 w-full mb-4">
              <LeafletMap location={report.location} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailsModal;
