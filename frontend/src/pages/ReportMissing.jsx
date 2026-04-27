import { useState } from "react";
import axios from "axios";
import { AlertCircle, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ReportMissingPage() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",

    height: "",
    weight: "",
    hairColor: "",
    eyeColor: "",

    lastSeenDate: "",
    lastSeenLocation: "",
    clothingDescription: "",

    distinguishingFeatures: "",
    additionalInfo: "",

    phone: "",
    email: ""
  });

  const [photo, setPhoto] = useState(null);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    if (photo) {
      data.append("photo", photo);
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/missing",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Report Submitted Successfully");

      navigate("/cases");

    } catch (error) {

      console.log(error);
      alert("Error submitting report");

    }
  };

  return (

    <div className="min-h-screen bg-gray-100 py-12">

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow">


        <div className="bg-red-600 text-white p-6 rounded mb-8 flex gap-4">

          <AlertCircle size={24} />

          <div>
            <h2 className="font-semibold text-lg mb-2">
              Emergency Notice
            </h2>

         <p className="text-red-100">
  If there is an urgent situation, please contact local authorities or dial{" "}
  <span className="text-white font-bold text-lg">112</span>{" "}
  for immediate assistance.
  This platform is here to help you report missing persons and support efforts to locate them as quickly as possible.
</p>
          </div>

        </div>

        <h1 className="text-3xl font-bold mb-8">
          Report Missing Person
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">

         

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Personal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Age *
                </label>
                <input
                  type="number"
                  name="age"
                  required
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">
                  Gender *
                </label>
                <select
                  name="gender"
                  required
                  onChange={handleChange}
                  className="w-full border p-2 rounded"
                >
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

            </div>

          </div>


         

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Physical Description
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                type="text"
                name="height"
                placeholder="Height (ex: 5'8)"
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <input
                type="text"
                name="weight"
                placeholder="Weight (ex: 70kg)"
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <input
                type="text"
                name="hairColor"
                placeholder="Hair Color"
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <input
                type="text"
                name="eyeColor"
                placeholder="Eye Color"
                onChange={handleChange}
                className="border p-2 rounded"
              />

            </div>

          </div>


         

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Last Seen Information
            </h2>

            <div className="space-y-4">

              <input
                type="date"
                name="lastSeenDate"
                required
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                type="text"
                name="lastSeenLocation"
                required
                placeholder="Location last seen"
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <textarea
                name="clothingDescription"
                placeholder="Clothing Description"
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

            </div>

          </div>


         

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Additional Details
            </h2>

            <textarea
              name="distinguishingFeatures"
              placeholder="Scars, tattoos, birthmarks, or other identifying features"
              rows="3"
              onChange={handleChange}
              className="w-full border p-2 rounded mb-4"
            />

            <textarea
              name="additionalInfo"
              placeholder="Medical condition, behavioral traits, or other relevant information"
              rows="3"
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />

          </div>


   

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Photo Upload
            </h2>

            <div className="border-2 border-dashed p-6 text-center rounded">

              <Upload className="mx-auto mb-3 text-gray-400" />

              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
              />

            </div>

          </div>


         

          <div>

            <h2 className="text-xl font-semibold mb-4">
              Contact Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                onChange={handleChange}
                className="border p-2 rounded"
              />

            </div>

          </div>


         

          <button
            type="submit"
            className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700 flex items-center gap-2"
          >
            <AlertCircle size={18} />
            Submit Report
          </button>

        </form>

      </div>

    </div>
  );
}