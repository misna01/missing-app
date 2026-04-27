import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/AdminLayout";
import { Users, AlertTriangle, CheckCircle, FileText } from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const Dashboard = () => {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/missing");
      setReports(res.data.data || res.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  

  const totalReports = reports.length;
  const missingReports = reports.filter((r) => r.status === "missing").length;
  const foundReports = reports.filter((r) => r.status === "found").length;

  const stats = [
    {
      title: "Total Reports",
      value: totalReports,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Still Missing",
      value: missingReports,
      icon: AlertTriangle,
      color: "bg-red-500",
    },
    {
      title: "Found Safe",
      value: foundReports,
      icon: CheckCircle,
      color: "bg-green-500",
    },
  ];



  const getMonthlyStats = () => {
    const months = [
      "Jan","Feb","Mar","Apr","May","Jun",
      "Jul","Aug","Sep","Oct","Nov","Dec"
    ];

    const counts = new Array(12).fill(0);

    reports.forEach((report) => {
      if (report.lastSeenDate) {
        const date = new Date(report.lastSeenDate);
        const month = date.getMonth();
        counts[month]++;
      }
    });

    return months.map((month, index) => ({
      month,
      cases: counts[index],
    }));
  };

  const monthlyData = getMonthlyStats();


  const exportReports = () => {
    const header = "Name,Age,Location,Status\n";

    const rows = reports.map((r) =>
      `${r.name},${r.age},${r.lastSeenLocation},${r.status}`
    );

    const csvContent = header + rows.join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "missing_reports.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

 

  const openAnalytics = () => {
    navigate("/admin/analytics");
  };

  return (
    <AdminLayout>
      <div className="p-6">

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Admin Dashboard
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 flex items-center justify-between"
            >
              <div>
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <p className="text-4xl font-bold text-gray-800">
                  {stat.value}
                </p>
              </div>

              <div className={`${stat.color} p-3 rounded-full`}>
                <stat.icon className="text-white w-6 h-6" />
              </div>
            </div>
          ))}
        </div>

        {/* Monthly Analytics Chart */}
        <div className="bg-white shadow-md rounded-xl p-6 mb-10">
          <h2 className="text-xl font-semibold mb-4">
            Missing Cases by Month
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="cases"
                stroke="#ef4444"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Reports */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FileText size={20} /> Recent Missing Reports
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">

              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Name</th>
                  <th className="text-left py-3">Age</th>
                  <th className="text-left py-3">Last Seen</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {reports
                  .slice()
                  .reverse()
                  .slice(0, 5)
                  .map((report) => (
                    <tr
                      key={report._id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="py-3">{report.name}</td>
                      <td className="py-3">{report.age}</td>
                      <td className="py-3">{report.lastSeenLocation}</td>

                      <td className="py-3">
                        <span
                          className={`px-3 py-1 text-sm rounded-full ${
                            report.status === "missing"
                              ? "bg-red-100 text-red-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {report.status}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>

            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 flex gap-4">

          <button
            onClick={exportReports}
            className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800"
          >
            Export Report
          </button>

          <button
            onClick={openAnalytics}
            className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-100"
          >
            View Analytics
          </button>

        </div>

      </div>
    </AdminLayout>
  );
};

export default Dashboard;