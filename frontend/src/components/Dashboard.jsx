import { useEffect, useState } from "react";
import { fetchUserGrievances } from "../services/api";
import GrievanceForm from "./GrievanceForm";

const Dashboard = () => {
  const [grievances, setGrievances] = useState([]);

  const loadData = async () => {
    const res = await fetchUserGrievances();
    setGrievances(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="flex flex-col items-center gap-5 mt-10">
      <GrievanceForm onSubmitSuccess={loadData} />
      <h3 className="text-lg font-bold">My Grievances</h3>
      <table className="border">
        <thead>
          <tr>
            <th>Category</th>
            <th>Title</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {grievances.map((g) => (
            <tr key={g._id}>
              <td>{g.category}</td>
              <td>{g.title}</td>
              <td>{g.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
