import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../auth/AuthContext";
import AdminLayout from "../../components/AdminLayout";
import { useNavigate } from "react-router-dom";

const ManageReports = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate(); 

  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const limit = 3;

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/missing", {
        params: { search, city, page, limit },
        headers: { Authorization: `Bearer ${token}` }
      });

      setReports(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchReports();
  }, [search, city, page, token]);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/missing/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchReports();
    } catch (error) {
      console.error(error);
      alert("Error updating status");
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "missing": return "bg-red-100 text-red-600";
      case "found": return "bg-green-100 text-green-600";
      case "rejected": return "bg-gray-200 text-gray-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-slate-900 mb-4">Manage Reports</h1>

      
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => { setPage(1); setSearch(e.target.value); }}
          className="border rounded-lg px-4 py-2 w-64 shadow-sm"
        />
        <input
          type="text"
          placeholder="Filter by city..."
          value={city}
          onChange={(e) => { setPage(1); setCity(e.target.value); }}
          className="border rounded-lg px-4 py-2 w-64 shadow-sm"
        />
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Age</th>
              <th className="p-4">Location</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan="5" className="text-center py-10">Loading...</td></tr>
            ) : reports.length === 0 ? (
              <tr><td colSpan="5" className="text-center py-10">No reports found.</td></tr>
            ) : reports.map((report) => (
              <tr key={report._id} className="hover:bg-blue-50">
                <td className="p-4 font-medium text-slate-800">{report.name}</td>
                <td className="p-4 text-gray-600">{report.age}</td>
                <td className="p-4 text-gray-600">{report.lastSeenLocation}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusStyle(report.status)}`}>
                    {report.status}
                  </span>
                </td>

                
                <td className="p-4 text-right space-x-2">

                 
                  <button
                    onClick={() => navigate(`/admin/report/${report._id}`)}
                    className="bg-gray-800 text-white px-3 py-1 rounded"
                  >
                    View
                  </button>

                  {report.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(report._id, "missing")}
                        className="bg-green-600 text-white px-3 py-1 rounded"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateStatus(report._id, "rejected")}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {report.status === "missing" && (
                    <button
                      onClick={() => updateStatus(report._id, "found")}
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Mark Found
                    </button>
                  )}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

     
      <div className="flex justify-center items-center gap-2 mt-4">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
          className="px-3 py-1 rounded border hover:bg-gray-100"
        >
          Prev
        </button>

        <span>Page {page} of {totalPages}</span>

        <button
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
          className="px-3 py-1 rounded border hover:bg-gray-100"
        >
          Next
        </button>
      </div>
    </AdminLayout>
  );
};

export default ManageReports;