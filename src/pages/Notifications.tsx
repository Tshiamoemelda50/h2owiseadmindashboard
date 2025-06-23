import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTheme } from "@/components/theme-provider";
import Layout from "@/components/Layout";
import { API_ENDPOINTS } from "@/lib/utils";
import ReportDetailsModal from "@/components/notifications/ReportDetailsModal";
import RecentNotificationsCard from "@/components/notifications/RecentNotificationsCard";
import ReportsCard from "@/components/notifications/ReportsCard";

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
          <RecentNotificationsCard />
        </div>
        {/* Reports Section */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <ReportsCard
            reports={reports}
            loading={loading}
            error={error}
            onViewReport={handleViewReport}
          />
        </div>
      </div>
      {isModalOpen && selectedReport && (
        <ReportDetailsModal report={selectedReport} onClose={closeModal} />
      )}
    </Layout>
  );
};

export default Notifications;
