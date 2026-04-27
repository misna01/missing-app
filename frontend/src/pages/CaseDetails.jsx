import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { jsPDF } from "jspdf";

import {
  ArrowLeft,
  MapPin,
  Calendar,
  User,
  Phone,
  Mail,
  AlertCircle,
  Share2,
  Printer,
  Download
} from "lucide-react";

const CaseDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [person, setPerson] = useState(null);

  useEffect(() => {

    const fetchCase = async () => {

      try {

        const res = await axios.get(
          `http://localhost:5000/api/missing/${id}`
        );

        setPerson(res.data.data);

      } catch (error) {

        console.error(error);

      }

    };

    fetchCase();

  }, [id]);


  // ✅ WHATSAPP SHARE
  const shareOnWhatsApp = () => {

    if (!person) return;

    const message = `
🚨 Missing Person Alert 🚨

Name: ${person.name}
Age: ${person.age}
Gender: ${person.gender}

Last Seen Location: ${person.lastSeenLocation}
Last Seen Date: ${new Date(person.lastSeenDate).toLocaleDateString()}

Contact:
Phone: ${person.phone || "Not available"}

More Details:
${window.location.href}
`;

    const whatsappURL =
      "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

  };


  // ✅ PRINT FLYER
  const printFlyer = () => {
    window.print();
  };


  // ✅ DOWNLOAD PDF REPORT
  const downloadCase = () => {

    if (!person) return;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Missing Person Report", 20, 20);

    doc.setFontSize(12);

    doc.text(`Name: ${person.name}`, 20, 40);
    doc.text(`Age: ${person.age}`, 20, 50);
    doc.text(`Gender: ${person.gender}`, 20, 60);

    doc.text(`Last Seen Location: ${person.lastSeenLocation}`, 20, 80);

    doc.text(
      `Last Seen Date: ${new Date(person.lastSeenDate).toLocaleDateString()}`,
      20,
      90
    );

    doc.text(`Height: ${person.height || "N/A"}`, 20, 110);
    doc.text(`Weight: ${person.weight || "N/A"}`, 20, 120);
    doc.text(`Hair Color: ${person.hairColor || "N/A"}`, 20, 130);
    doc.text(`Eye Color: ${person.eyeColor || "N/A"}`, 20, 140);

    doc.text(`Phone: ${person.phone || "N/A"}`, 20, 160);
    doc.text(`Email: ${person.email || "N/A"}`, 20, 170);

    doc.save(`${person.name}_missing_report.pdf`);

  };


  if (!person) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading case...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-6xl mx-auto px-4">

        <button
          onClick={() => navigate("/cases")}
          className="flex items-center gap-2 mb-6 text-gray-600 hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to Cases
        </button>


        {person.status === "missing" && (

          <div className="bg-red-500 text-white p-5 rounded-lg mb-6 flex gap-4">

            <AlertCircle />

            <div>
              <h3 className="font-semibold text-lg">
                This Person is Still Missing
              </h3>

              <p className="text-sm">
                If you have information about {person.name}, please contact authorities immediately.
              </p>
            </div>

          </div>

        )}


        <div className="grid lg:grid-cols-3 gap-6">


          {/* LEFT SIDE */}

          <div className="bg-white rounded-lg shadow overflow-hidden">

            <img
              src={person.photo || "https://via.placeholder.com/400"}
              alt={person.name}
              className="w-full h-96 object-cover"
            />

            <div className="p-6">

              <span className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded">
                {person.status}
              </span>

              <h2 className="text-2xl font-bold mt-3">
                {person.name}
              </h2>

              <p className="text-gray-500 mb-4">
                Case ID: {person._id.slice(-6)}
              </p>

              <div className="space-y-3 text-sm text-gray-600">

                <div className="flex gap-2">
                  <User size={16} />
                  {person.age} years old, {person.gender}
                </div>

                <div className="flex gap-2">
                  <Calendar size={16} />
                  Reported: {new Date(person.createdAt).toLocaleDateString()}
                </div>

              </div>


              {/* ACTION BUTTONS */}

              <div className="mt-6 space-y-2">

                <button
                  onClick={shareOnWhatsApp}
                  className="w-full border p-2 rounded flex items-center justify-center gap-2"
                >
                  <Share2 size={16} /> Share
                </button>

                <button
                  onClick={printFlyer}
                  className="w-full border p-2 rounded flex items-center justify-center gap-2"
                >
                  <Printer size={16} /> Print Flyer
                </button>

                <button
                  onClick={downloadCase}
                  className="w-full border p-2 rounded flex items-center justify-center gap-2"
                >
                  <Download size={16} /> Download PDF
                </button>

              </div>

            </div>

          </div>


          {/* RIGHT SIDE */}

          <div className="lg:col-span-2 space-y-6">


            {/* LAST SEEN */}

            <div className="bg-white p-6 rounded-lg shadow">

              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <MapPin size={18} className="text-red-500" />
                Last Seen Information
              </h3>

              <p className="mb-2">
                <strong>Date:</strong>{" "}
                {new Date(person.lastSeenDate).toLocaleDateString()}
              </p>

              <p className="mb-2">
                <strong>Location:</strong> {person.lastSeenLocation}
              </p>

              {person.clothingDescription && (
                <p>
                  <strong>Clothing:</strong> {person.clothingDescription}
                </p>
              )}

            </div>


            {/* PHYSICAL DESCRIPTION */}

            <div className="bg-white p-6 rounded-lg shadow">

              <h3 className="text-xl font-semibold mb-4">
                Physical Description
              </h3>

              <div className="grid grid-cols-2 gap-4 text-sm">

                {person.height && (
                  <p>
                    <strong>Height:</strong> {person.height}
                  </p>
                )}

                {person.weight && (
                  <p>
                    <strong>Weight:</strong> {person.weight}
                  </p>
                )}

                {person.hairColor && (
                  <p>
                    <strong>Hair Color:</strong> {person.hairColor}
                  </p>
                )}

                {person.eyeColor && (
                  <p>
                    <strong>Eye Color:</strong> {person.eyeColor}
                  </p>
                )}

              </div>

            </div>


            {/* DISTINGUISHING FEATURES */}

            {person.distinguishingFeatures && (

              <div className="bg-white p-6 rounded-lg shadow">

                <h3 className="text-xl font-semibold mb-4">
                  Distinguishing Features
                </h3>

                <p className="text-gray-600">
                  {person.distinguishingFeatures}
                </p>

              </div>

            )}


            {/* ADDITIONAL INFO */}

            {person.additionalInfo && (

              <div className="bg-white p-6 rounded-lg shadow">

                <h3 className="text-xl font-semibold mb-4">
                  Additional Information
                </h3>

                <p className="text-gray-600">
                  {person.additionalInfo}
                </p>

              </div>

            )}


            {/* CONTACT */}

            <div className="bg-blue-600 text-white p-6 rounded-lg">

              <h3 className="text-xl font-semibold mb-3">
                Have Information?
              </h3>

              <p className="mb-4">
                If you have any information about this case please contact:
              </p>

              {person.phone && (
                <div className="flex items-center gap-3 mb-2">
                  <Phone size={18} />
                  <a href={`tel:${person.phone}`} className="underline">
                    {person.phone}
                  </a>
                </div>
              )}

              {person.email && (
                <div className="flex items-center gap-3">
                  <Mail size={18} />
                  <a href={`mailto:${person.email}`} className="underline">
                    {person.email}
                  </a>
                </div>
              )}

            </div>

          </div>

        </div>


        <div className="text-center mt-10">

          <p className="text-gray-600 mb-3">
            Know someone who is missing?
          </p>

          <Link to="/report">

            <button className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600">
              Report a Missing Person
            </button>

          </Link>

        </div>

      </div>

    </div>
  );
};

export default CaseDetails;