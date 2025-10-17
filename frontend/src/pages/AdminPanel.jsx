import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const departments = ["Academic", "Hostel", "Facilities", "Administration", "Other"];
const statuses = ["Pending", "In Progress", "Resolved", "Dismissed"];

const AdminPanel = () => {
  const { token } = useContext(AuthContext);
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    status: "",
    assignedDepartment: "",
    resolutionNote: "",
  });

  const fetchAllGrievances = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/grievances", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGrievances(res.data);
    } catch (error) {
      alert("Failed to load grievances");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (token) {
      fetchAllGrievances();
    }
  }, [token]);

  const startEdit = (grievance) => {
    setEditingId(grievance._id);
    setEditData({
      status: grievance.status || "",
      assignedDepartment: grievance.assignedDepartment || "",
      resolutionNote: grievance.resolutionNote || "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({ status: "", assignedDepartment: "", resolutionNote: "" });
  };

  const saveEdit = async () => {
    try {
      await axios.patch(
        `http://localhost:5000/api/grievances/${editingId}`,
        editData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Grievance updated successfully");
      cancelEdit();
      fetchAllGrievances();
    } catch (error) {
      alert("Failed to update grievance");
    }
  };

  return (
    <div className="container mx-auto p-5">
      <h2 className="text-2xl font-bold mb-4">Admin Panel - Manage Grievances</h2>
      {loading ? (
        <p>Loading grievances...</p>
      ) : grievances.length === 0 ? (
        <p>No grievances found.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2">ID</th>
              <th className="border border-gray-300 p-2">User</th>
              <th className="border border-gray-300 p-2">Category</th>
              <th className="border border-gray-300 p-2">Title</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Status</th>
              <th className="border border-gray-300 p-2">Assigned Dept</th>
              <th className="border border-gray-300 p-2">Resolution Note</th>
              <th className="border border-gray-300 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {grievances.map((g) => (
              <tr key={g._id} className="border border-gray-300">
                <td className="border p-2">{g.grievanceId || g._id}</td>
                <td className="border p-2">{g.user?.email || "N/A"}</td>
                <td className="border p-2">{g.category}</td>
                <td className="border p-2">{g.title}</td>
                <td className="border p-2">{g.description}</td>

                <td className="border p-2">
                  {editingId === g._id ? (
                    <select
                      value={editData.status}
                      onChange={(e) =>
                        setEditData({ ...editData, status: e.target.value })
                      }
                    >
                      <option value="">Select Status</option>
                      {statuses.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  ) : (
                    g.status
                  )}
                </td>

                <td className="border p-2">
                  {editingId === g._id ? (
                    <select
                      value={editData.assignedDepartment}
                      onChange={(e) =>
                        setEditData({ ...editData, assignedDepartment: e.target.value })
                      }
                    >
                      <option value="">Select Department</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  ) : (
                    g.assignedDepartment || "Unassigned"
                  )}
                </td>

                <td className="border p-2">
                  {editingId === g._id ? (
                    <textarea
                      value={editData.resolutionNote}
                      onChange={(e) =>
                        setEditData({ ...editData, resolutionNote: e.target.value })
                      }
                      rows={2}
                      className="border p-1 rounded w-full"
                    />
                  ) : (
                    g.resolutionNote || "-"
                  )}
                </td>

                <td className="border p-2 space-x-2">
                  {editingId === g._id ? (
                    <>
                      <button
                        onClick={saveEdit}
                        className="bg-green-600 text-white px-3 py-1 rounded"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-400 text-white px-3 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => startEdit(g)}
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminPanel;
