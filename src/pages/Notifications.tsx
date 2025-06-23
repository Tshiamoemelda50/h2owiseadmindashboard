import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { useTheme } from "@/components/theme-provider";
import Layout from "@/components/Layout";
import { API_ENDPOINTS, API_BASE_URL } from "@/lib/utils";
import { format } from "date-fns";
import ReportDetailsModal from "@/components/notifications/ReportDetailsModal";
import LeafletMap from "@/components/notifications/LeafletMap";

const Notifications = () => {
  const { theme } = useTheme();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const response = await axios.get(API_ENDPOINTS.GET_ALL_REPORTS);
        setReports(response.data.reports || []);
      } catch (error) {
        console.error("Error fetching reports:", error);
        setError("Failed to fetch reports. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const handleViewReport = (report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedReport(null);
    setIsModalOpen(false);
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8">
        {/* Notifications Table */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <Card className="shadow-md border border-border">
            <h2 className="text-xl font-bold px-6 pt-6">Recent Notifications</h2>
            <Table className="px-6 pb-6">
              <thead>
                <tr className="text-left text-sm font-medium text-muted-foreground">
                  <th className="py-2">Title</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="py-2">System Update</td>
                  <td className="py-2">June 20, 2025</td>
                  <td className="py-2 text-success">Completed</td>
                </tr>
                <tr className="border-t">
                  <td className="py-2">Maintenance Alert</td>
                  <td className="py-2">June 18, 2025</td>
                  <td className="py-2 text-warning">Pending</td>
                </tr>
              </tbody>
            </Table>
          </Card>
        </div>
        {/* Reports Section */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Card className="shadow-md border border-border">
            <h2 className="text-xl font-bold px-6 pt-6">Reports</h2>
            {loading ? (
              <p className="text-sm px-6 pb-6 text-muted-foreground">
                Loading reports...
              </p>
            ) : error ? (
              <p className="text-sm px-6 pb-6 text-red-500">{error}</p>
            ) : reports.length > 0 ? (
              <ul className="px-6 pb-6 space-y-4">
                {reports.map((report) => (
                  <li
                    key={report.id}
                    className="border-b pb-4 flex justify-between items-center"
                  >
                    <div>
                      <p className="text-sm font-medium">{report.description}</p>
                      <p className="text-xs text-muted-foreground">
                        Type: {report.report_type}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Status: {report.status}
                      </p>
                    </div>
                    <button
                      onClick={() => handleViewReport(report)}
                      className="text-sm text-blue-500 hover:underline"
                    >
                      View
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm px-6 pb-6 text-muted-foreground">
                No reports available at the moment.
              </p>
            )}
          </Card>
        </div>
      </div>
      {isModalOpen && selectedReport && (
        <ReportDetailsModal report={selectedReport} onClose={closeModal} />
      )}
    </Layout>
  );
};

export default Notifications;
