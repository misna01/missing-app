import { useEffect, useState } from "react";
import axios from "axios";
import { MapPin, Calendar, User, Search } from "lucide-react";
import { Link } from "react-router-dom";

const Cases = () => {

  const [cases, setCases] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  useEffect(() => {

    const fetchCases = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/missing?limit=100"
        );

        console.log(res.data);

        setCases(res.data.data || []);

      } catch (error) {

        console.error(error);

      }

    };

    fetchCases();

  }, []);

  /* FILTER + SEARCH */

  const filteredCases = cases
    .filter((person) => {

      const matchesSearch =
        person.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.lastSeenLocation?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || person.status === statusFilter;

      return matchesSearch && matchesStatus;

    })

    .sort((a, b) => {

      if (sortBy === "recent") {
        return new Date(b.lastSeenDate) - new Date(a.lastSeenDate);
      }

      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      return 0;

    });

  return (

    <div className="min-h-screen bg-gray-100 py-12">

      <div className="max-w-6xl mx-auto px-4">

        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold mb-2">
            Missing Person Cases
          </h1>

          <p className="text-gray-500">
            Browse all reported missing person cases
          </p>

        </div>

        {/* SEARCH + FILTER */}

        <div className="bg-white rounded-lg p-6 mb-8 shadow">

          <div className="grid md:grid-cols-3 gap-4">

            {/* SEARCH */}

            <div className="md:col-span-2 relative">

              <Search className="absolute left-3 top-3 text-gray-400" size={18} />

              <input
                type="text"
                placeholder="Search by name or location..."
                className="w-full border rounded-md pl-10 pr-4 py-2"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

            </div>

            {/* FILTERS */}

            <div className="flex gap-2">

              <select
                className="border rounded-md px-3 py-2 w-full"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >

                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="missing">Missing</option>
                <option value="found">Found</option>
                <option value="rejected">Rejected</option>

              </select>

              <select
                className="border rounded-md px-3 py-2 w-full"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >

                <option value="recent">Most Recent</option>
                <option value="name">Name A-Z</option>

              </select>

            </div>

          </div>

        </div>

        {/* RESULT COUNT */}

        <p className="mb-6 text-gray-600">
          Showing {filteredCases.length} cases
        </p>

        {/* CASE CARDS */}

        {filteredCases.length === 0 ? (

          <div className="text-center py-16 bg-white rounded-lg">

            <Search size={60} className="mx-auto text-gray-400 mb-4" />

            <h3 className="text-xl font-semibold mb-2">
              No cases found
            </h3>

            <p className="text-gray-500">
              Try adjusting your search
            </p>

          </div>

        ) : (

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

            {filteredCases.map((person) => (

              <Link key={person._id} to={`/cases/${person._id}`}>

                <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">

                 

                  <div className="h-52 bg-gray-200 overflow-hidden">

                    <img
                      src={person.photo || "https://via.placeholder.com/400"}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />

                  </div>

                 

                  <div className="p-4">

                    <div className="flex justify-between items-start mb-2">

                      <div>

                        <h3 className="text-lg font-semibold">
                          {person.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          Case ID: {person._id.slice(-6)}
                        </p>

                      </div>

                      <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-600">
                        {person.status}
                      </span>

                    </div>

                    <div className="space-y-2 text-sm text-gray-600">

                      <div className="flex items-center gap-2">
                        <User size={16} />
                        {person.age} years old, {person.gender}
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        {person.lastSeenLocation}
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        {new Date(person.lastSeenDate).toLocaleDateString()}
                      </div>

                    </div>

                  </div>

                </div>

              </Link>

            ))}

          </div>

        )}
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

export default Cases;