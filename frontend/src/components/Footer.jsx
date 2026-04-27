import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white shadow">
      <div className="max-w-6xl mx-auto px-4">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* ABOUT */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-lg">
              About Us
            </h4>

            <p className="text-sm text-gray-400">
              Dedicated to helping families reunite with their missing loved
              ones through community awareness and support.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-lg">
              Quick Links
            </h4>

            <ul className="space-y-2 text-sm">

              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/cases" className="hover:text-white transition">
                  Browse Cases
                </Link>
              </li>

              <li>
                <Link to="/report" className="hover:text-white transition">
                  Report Missing
                </Link>
              </li>

            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-lg">
              Emergency Contact
            </h4>

            <p className="text-sm text-gray-400 mb-2">
              24/7 Hotline: <span className="font-medium">1-800-MISSING</span>
            </p>

            <p className="text-sm text-gray-400">
              Email: help@missingperson.org
            </p>
          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-sm text-gray-400">
          © 2026 Missing Person Alert System. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;