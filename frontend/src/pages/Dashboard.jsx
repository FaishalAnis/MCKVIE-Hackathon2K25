import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user, token } = useContext(AuthContext);
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newGrievance, setNewGrievance] = useState({
    title: "",
    description: "",
    category: "Academic",
  });
  const [file, setFile] = useState(null);

  const fetchGrievances = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/grievances/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGrievances(res.data);
    } catch (error) {
      alert("Failed to load your grievances");
    }
    setLoading(false);
  };

  const submitNewGrievance = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", newGrievance.title);
    formData.append("description", newGrievance.description);
    formData.append("category", newGrievance.category);
    if (file) {
      formData.append("attachments", file);
    }

    try {
      await axios.post("http://localhost:5000/api/grievances", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Grievance added successfully!");
      setNewGrievance({ title: "", description: "", category: "Academic" });
      setFile(null);
      fetchGrievances();
    } catch (error) {
      alert("Error adding grievance");
    }
  };

  useEffect(() => {
    if (token) {
      fetchGrievances();
    }
  }, [token]);

  return (
    <div className="container mx-auto p-5">
      <h2 className="text-2xl font-bold mb-4">Welcome, {user?.name || "User"}</h2>

      <form
        onSubmit={submitNewGrievance}
        className="mb-6 flex flex-col gap-3 max-w-md"
        encType="multipart/form-data"
      >
        <h3 className="text-xl font-semibold">Add a New Grievance</h3>

        <select
          value={newGrievance.category}
          onChange={(e) =>
            setNewGrievance({ ...newGrievance, category: e.target.value })
          }
          className="border p-2 rounded"
          required
        >
          <option value="Academic">Academic</option>
          <option value="Hostel">Hostel</option>
          <option value="Facilities">Facilities</option>
          <option value="Administration">Administration</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          placeholder="Title"
          required
          value={newGrievance.title}
          onChange={(e) =>
            setNewGrievance({ ...newGrievance, title: e.target.value })
          }
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Description"
          required
          value={newGrievance.description}
          onChange={(e) =>
            setNewGrievance({ ...newGrievance, description: e.target.value })
          }
          className="border p-2 rounded resize-none"
          rows={4}
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 rounded"
          accept="image/*,application/pdf"
        />

        <button
          type="submit"
          className="bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Submit Grievance
        </button>
      </form>

      <h3 className="text-xl mb-3">Your Grievances</h3>

      {loading ? (
        <p>Loading...</p>
      ) : grievances.length === 0 ? (
        <p>No grievances found.</p>
      ) : (
        <ul>
          {grievances.map((g) => (
            <li key={g._id} className="border p-3 mb-2 rounded">
              <strong>{g.title}</strong> - <em>{g.category}</em> - {g.status}
              <p>{g.description}</p>
              <small>Submitted: {new Date(g.createdAt).toLocaleDateString()}</small>
              {g.attachments && g.attachments.length > 0 && (
                <div>
                  <strong>Attachments:</strong>
                  <ul>
                    {g.attachments.map((file, idx) => (
                      <li key={idx}>
                        <a
                          href={`http://localhost:5000/${file}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline"
                        >
                          {file.split("/").pop()}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
