import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../auth/AuthContext";
import { useNavigate } from "react-router-dom"; // ✅ ADDED


const AdminReportDetails = () => {
  const navigate = useNavigate(); // ✅ ADDED

  const { id } = useParams();
  const { token } = useContext(AuthContext);

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/missing/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setData(res.data.data);

    } catch (error) {
      console.error(error);
    }
  };

  if (!data) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-lg mt-6">
      <button 
  onClick={() => navigate("/admin/reports")}
  className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1.5 rounded flex items-center gap-2 transition-colors"
>
  <span>&larr;</span> Back
</button>

      <h2 className="text-2xl font-bold mb-4">{data.name}</h2>

      <div className="grid grid-cols-2 gap-4">

        <p><strong>Age:</strong> {data.age}</p>
        <p><strong>Gender:</strong> {data.gender}</p>
        <p><strong>Height:</strong> {data.height}</p>
        <p><strong>Weight:</strong> {data.weight}</p>
        <p><strong>Hair Color:</strong> {data.hairColor}</p>
        <p><strong>Eye Color:</strong> {data.eyeColor}</p>
        <p><strong>Last Seen:</strong> {data.lastSeenLocation}</p>
        <p><strong>Date:</strong> {new Date(data.lastSeenDate).toLocaleDateString()}</p>

        <p><strong>Clothes:</strong> {data.clothingDescription}</p>
        <p><strong>Features:</strong> {data.distinguishingFeatures}</p>

        <p><strong>Phone:</strong> {data.phone}</p>
        <p><strong>Email:</strong> {data.email}</p>

        <p><strong>Status:</strong> {data.status}</p>

      </div>

      {data.photo && (
        <img
              src={data.photo || "https://via.placeholder.com/400"}
              alt={data.name}
              className="w-40 h-40 object-cover rounded"
            />
      )}

    </div>
  );
};

export default AdminReportDetails;