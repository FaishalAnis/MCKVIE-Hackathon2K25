import { useState } from "react";
import { createGrievance } from "../services/api";
import "./grievanceform.css";

const GrievanceForm = ({ onSubmitSuccess }) => {
  const [form, setForm] = useState({ category: "", title: "", description: "" });
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([key, val]) => data.append(key, val));
    if (file) data.append("attachments", file);
    await createGrievance(data);
    onSubmitSuccess();
  };

  return (
    <div className="grievance-form-wrapper">
      <div className="grievance-card">
        <h2>Submit a Grievance</h2>
        <form onSubmit={handleSubmit} className="grievance-form">
          <select
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          >
            <option value="">Select Category</option>
            <option>Academic</option>
            <option>Hostel</option>
            <option>Facilities</option>
            <option>Administration</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            placeholder="Title"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />

          <textarea
            placeholder="Description"
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            required
          />

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button type="submit">Submit Grievance</button>
        </form>
      </div>
    </div>
  );
};

export default GrievanceForm;
