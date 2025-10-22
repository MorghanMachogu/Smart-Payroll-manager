import { useEffect, useState } from "react";
import api from "../api";
import EmployeeTable from "../components/EmployeeTable";
import AddEmployeeForm from "../components/AddEmployeeForm";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    api.get("employees/get.php").then(res => {
      if (res.data.success) setEmployees(res.data.data);
    }).catch(err => console.error(err));
  }, [refresh]);

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-6">Manage Employees</h2>
      <AddEmployeeForm onAdded={() => setRefresh(!refresh)} />
      <EmployeeTable employees={employees} onChange={() => setRefresh(!refresh)} />
    </div>
  );
}
