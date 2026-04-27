import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/AdminLayout";
import { Users, AlertTriangle, CheckCircle } from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#ef4444", "#22c55e"];

const Analytics = () => {
  const [reports, setReports] = useState([]);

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
  const missingCount = reports.filter((r) => r.status === "missing").length;
  const foundCount = reports.filter((r) => r.status === "found").length;

  const stats = [
    {
      title: "Total Reports",
      value: totalReports,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Still Missing",
      value: missingCount,
      icon: AlertTriangle,
      color: "bg-red-500",
    },
    {
      title: "Found Safe",
      value: foundCount,
      icon: CheckCircle,
      color: "bg-green-500",
    },
  ];

 

  const statusData = [
    { name: "Missing", value: missingCount },
    { name: "Found", value: foundCount },
  ];



  const locationCounts = {};

  reports.forEach((report) => {
    const location = report.lastSeenLocation || "Unknown";

    if (!locationCounts[location]) {
      locationCounts[location] = 0;
    }

    locationCounts[location]++;
  });

  const locationData = Object.keys(locationCounts).map((location) => ({
    location,
    cases: locationCounts[location],
  }));

  
  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  const monthCounts = new Array(12).fill(0);

  reports.forEach((report) => {
    if (report.lastSeenDate) {
      const date = new Date(report.lastSeenDate);
      const month = date.getMonth();
      monthCounts[month]++;
    }
  });

  const monthlyData = months.map((month, index) => ({
    month,
    cases: monthCounts[index],
  }));

  return (
    <AdminLayout>
      <div className="p-6">

       
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Analytics Dashboard
        </h1>

        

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

        {/* -------------------
        Charts Section
        ------------------- */}

        <div className="grid md:grid-cols-2 gap-8 mb-10">

          {/* Pie Chart */}

          <div className="bg-white p-6 rounded-xl shadow-md">

            <h2 className="text-xl font-semibold mb-4">
              Missing vs Found
            </h2>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>

                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={110}
                  label
                >
                  {statusData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />

              </PieChart>
            </ResponsiveContainer>

          </div>

          {/* Location Bar Chart */}

          <div className="bg-white p-6 rounded-xl shadow-md">

            <h2 className="text-xl font-semibold mb-4">
              Cases by Location
            </h2>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={locationData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="location" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="cases"
                  fill="#3b82f6"
                  radius={[5,5,0,0]}
                />

              </BarChart>
            </ResponsiveContainer>

          </div>

        </div>

       

        <div className="bg-white p-6 rounded-xl shadow-md">

          <h2 className="text-xl font-semibold mb-4">
            Missing Cases Trend (Monthly)
          </h2>

          <ResponsiveContainer width="100%" height={350}>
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

      </div>
    </AdminLayout>
  );
};

export default Analytics;