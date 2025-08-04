import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:3001/api/events/${id}`)
      .then(res => {
        setEvent(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  function formatDate(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  if (loading) return <p className="text-center mt-10"> Lade Event-Daten...</p>;
  if (!event) return <p className="text-center mt-10 text-red-600"> Event nicht gefunden.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 mt-8 bg-amber-50 border border-amber-200 rounded shadow">
      <h2 className="text-3xl font-bold text-amber-900 mb-6">{event.title}</h2>

      <div className="grid gap-4 mb-6">
        <div><strong className="text-amber-800"> ID:</strong> {event.id}</div>
        <div><strong className="text-amber-800"> Ort:</strong> {event.location}</div>
        <div><strong className="text-amber-800"> Datum:</strong> {formatDate(event.date)}</div>
        <div><strong className="text-amber-800"> Beschreibung:</strong> {event.description}</div>
        <div><strong className="text-amber-800"> Latitude:</strong> {event.latitude}</div>
        <div><strong className="text-amber-800"> Longitude:</strong> {event.longitude}</div>
        <div><strong className="text-amber-800"> Organizer ID:</strong> {event.organizerId}</div>
        <div><strong className="text-amber-800"> Erstellt am:</strong> {formatDate(event.createdAt)}</div>
        <div><strong className="text-amber-800"> Zuletzt aktualisiert:</strong> {formatDate(event.updatedAt)}</div>
      </div>

      <button
        onClick={() => navigate("/")}
        className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-2 rounded transition"
      >
        Zurück zur Startseite
      </button>
    </div>  
  );
}
