import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { AlertCircle, Users, Search, Phone, MessageCircle, X } from "lucide-react";

export default function Home() {

  const [recentCases, setRecentCases] = useState([]);
  const [stats, setStats] = useState({
    active: 0,
    found: 0,
    total: 0
  });

  
  const [openChat, setOpenChat] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello 👋 How can I help you?" }
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {

    const fetchData = async () => {
      try {

        const res = await axios.get("http://localhost:5000/api/missing?limit=100");

        const cases = res.data.data || [];

        setRecentCases(cases.slice(0, 3));

        const activeCases = cases.filter(c => c.status === "missing").length;
        const foundCases = cases.filter(c => c.status === "found").length;

        setStats({
          active: activeCases,
          found: foundCases,
          total: cases.length
        });

      } catch (error) {
        console.error(error);
      }
    };

    fetchData();

  }, []);

 
  const sendMessage = async () => {

    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };

    setMessages(prev => [...prev, userMessage]);
    setInput("");

    try {

      const res = await axios.post("http://localhost:5000/api/chat", {
        message: input
      });

      const botReply = res.data.reply || "Sorry, I couldn't understand.";

      setMessages(prev => [...prev, { sender: "bot", text: botReply }]);

    } catch (error) {

      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "Server error. Try again later." }
      ]);

    }
  };

  return (

    <div className="min-h-screen bg-gray-50">

      {/* HERO */}
      <section className="bg-blue-900 text-white py-20 text-center">

        <AlertCircle className="mx-auto mb-4" size={60} />

        <h1 className="text-4xl font-bold mb-4">
          Help Us Find Missing Persons
        </h1>

        <p className="text-lg mb-6">
          Report missing persons and help families reconnect.
        </p>

        <div className="flex justify-center gap-4">

          <Link to="/report">
            <button className="bg-red-600 px-6 py-3 rounded flex gap-2">
              <AlertCircle size={20} />
              Report Missing
            </button>
          </Link>

          <Link to="/cases">
            <button className="border px-6 py-3 rounded flex gap-2">
              <Search size={18} />
              Browse Cases
            </button>
          </Link>

        </div>

      </section>

      
      <section className="py-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 text-center">

          <div className="bg-white shadow p-6 rounded">
            <Users className="mx-auto mb-2 text-red-600" size={40} />
            <h2 className="text-3xl font-bold">{stats.active}</h2>
            <p>Active Cases</p>
          </div>

          <div className="bg-white shadow p-6 rounded">
            <Search className="mx-auto mb-2 text-green-600" size={40} />
            <h2 className="text-3xl font-bold">{stats.found}</h2>
            <p>Found Safely</p>
          </div>

          <div className="bg-white shadow p-6 rounded">
            <AlertCircle className="mx-auto mb-2 text-blue-600" size={40} />
            <h2 className="text-3xl font-bold">{stats.total}</h2>
            <p>Total Reports</p>
          </div>

        </div>
      </section>

     
      <section className="py-16 bg-white">

        <h2 className="text-3xl text-center mb-10">Recent Missing Cases</h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">

          {recentCases.map((person) => (

            <div key={person._id} className="border p-4 rounded shadow">

              <img
                src={person.photo || "https://via.placeholder.com/300"}
                alt={person.name}
                className="w-full h-56 object-cover rounded mb-3"
              />

              <h3 className="text-xl font-semibold">{person.name}</h3>
              <p>Age: {person.age}</p>
              <p className="mb-3">{person.lastSeenLocation}</p>

              <Link to={`/cases/${person._id}`}>
                <button className="bg-red-600 text-white px-4 py-2 rounded">
                  View Details
                </button>
              </Link>

            </div>

          ))}

        </div>

      </section>

      
      {/* 🔥 CHATBOT BUTTON */}
<button
  onClick={() => setOpenChat(true)}
  className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce"
>
  <MessageCircle />
</button>

{/* 🔥 CHAT WINDOW */}
{openChat && (
  <div className="fixed bottom-20 right-6 w-80 bg-white shadow-2xl rounded-2xl flex flex-col overflow-hidden animate-[fadeIn_0.3s_ease-in-out]">

    {/* Header */}
    <div className="bg-blue-600 text-white p-3 flex justify-between items-center">
      <span className="font-semibold">Chat Assistant</span>
      <X
        onClick={() => setOpenChat(false)}
        className="cursor-pointer hover:rotate-90 transition-transform duration-300"
      />
    </div>

    {/* Messages */}
    <div className="p-3 h-64 overflow-y-auto space-y-2 bg-gray-50">

      {messages.map((msg, i) => (
        <div
          key={i}
          className={`flex ${
            msg.sender === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <span
            className={`px-3 py-2 rounded-2xl text-sm max-w-[75%] break-words shadow transition-all duration-300 ${
              msg.sender === "user"
                ? "bg-blue-600 text-white rounded-br-none animate-[slideInRight_0.3s]"
                : "bg-gray-200 text-gray-800 rounded-bl-none animate-[slideInLeft_0.3s]"
            }`}
          >
            {msg.text}
          </span>
        </div>
      ))}

    </div>

    {/* Input */}
    <div className="flex border-t items-center p-2 gap-2">

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 px-3 py-2 rounded-full border outline-none focus:ring-2 focus:ring-blue-400 text-sm"
        placeholder="Type a message..."
      />

      <button
        onClick={sendMessage}
        className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition"
      >
        Send
      </button>

    </div>

  </div>
)}

    </div>
  );
}