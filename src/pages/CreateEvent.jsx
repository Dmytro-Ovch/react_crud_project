import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateEvent() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:3001/api/events",
        { title, location, date, description },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Event erfolgreich erstellt!");
      navigate("/");
    } catch (err) {
      alert("Fehler beim Erstellen des Events.");
      console.error(err);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-12 p-8 bg-amber-50 border border-amber-300 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">Neues Event erstellen</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Titel"
          className="w-full p-3 border border-amber-300 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Ort"
          className="w-full p-3 border border-amber-300 rounded"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <input
          type="datetime-local"
          className="w-full p-3 border border-amber-300 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <textarea
          placeholder="Beschreibung"
          className="w-full p-3 border border-amber-300 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
        />
        <button
          type="submit"
          className="w-full bg-amber-700 hover:bg-amber-800 text-white py-3 rounded font-semibold transition"
        >
          Erstellen
        </button>
      </form>
    </div>
  );
}
