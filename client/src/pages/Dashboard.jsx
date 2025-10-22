import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState({ totalEmployees: 0, totalPayroll: 0 });

  useEffect(() => {
    api.get("employees/get.php").then(res => {
      if (res.data.success) {
        const employees = res.data.data;
        const totalEmployees = employees.length;
        const totalPayroll = employees.reduce((sum, emp) => {
          const net = (parseFloat(emp.base_salary) + parseFloat(emp.bonus)) - parseFloat(emp.deductions);
          return sum + net;
        }, 0);
        setStats({ totalEmployees, totalPayroll });
      }
    }).catch(err => {
      console.error(err);
    });
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Total Employees</h3>
          <p className="text-3xl font-bold">{stats.totalEmployees}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Total Payroll</h3>
          <p className="text-3xl font-bold">Ksh {stats.totalPayroll.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
