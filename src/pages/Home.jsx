import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; 

export default function Home() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

    const token = localStorage.getItem("token");

    axios
      .get(`${API_BASE_URL}/events`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      })
      .then((res) => {
        const rawEvents = res.data.results || res.data;
        const sorted = [...rawEvents].sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );
        setEvents(sorted);
      })
      .catch((err) => console.error("Fehler beim Empfang von Veranstaltungen:", err));
  }, []);

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">Kommende Veranstaltungen</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map(event => (
          <div
            key={event.id}
            className="bg-amber-50 border border-amber-200 rounded-xl p-5 shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300 ease-in-out"
            onClick={() => navigate(`/events/${event.id}`)}
          >
            <h3 className="text-xl font-semibold text-amber-800 mb-2">{event.title}</h3>
            <p className="text-amber-700 mb-1"><strong>Ort:</strong> {event.location}</p>
            <p className="text-amber-700 mb-1"><strong>Datum:</strong> {formatDate(event.date)}</p>
            <p className="text-amber-900">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
