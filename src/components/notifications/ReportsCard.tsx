import React from "react";
import { Card } from "@/components/ui/card";

const ReportsCard = ({ reports, loading, error, onViewReport }) => {
  return (
    <Card className="shadow-md border border-border">
      <div className="flex flex-row items-center justify-between px-6 pt-6">
        <div>
          <h2 className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
            Reports
          </h2>
          <p className="text-muted-foreground text-sm">Overview of system reports</p>
        </div>
      </div>
      <div className="px-6 pb-6">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading reports...</p>
        ) : error ? (
          <p className="text-sm text-red-500">{error}</p>
        ) : reports.length > 0 ? (
          <ul className="space-y-4">
            {reports.map((report) => (
              <li
                key={report.id}
                className="border-b pb-4 flex justify-between items-center"
              >
                <div>
                  <p className="text-sm font-medium">{report.description}</p>
                  <p className="text-xs text-muted-foreground">Type: {report.report_type}</p>
                  <p className="text-xs text-muted-foreground">Status: {report.status}</p>
                </div>
                <button
                  onClick={() => onViewReport(report)}
                  className="text-sm text-blue-500 hover:underline"
                >
                  View
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No reports available at the moment.</p>
        )}
      </div>
    </Card>
  );
};

export default ReportsCard;
