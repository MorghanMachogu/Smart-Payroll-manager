import api from "../api";

export default function EmployeeTable({ employees, onChange }) {
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this employee?")) {
      api.delete(`employees/delete.php?id=${id}`).then(() => onChange()).catch(err => {
        console.error(err);
        alert("Delete failed. Is the backend running?");
      });
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="text-lg font-semibold mb-4">Employee List</h3>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-indigo-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Position</th>
            <th className="border p-2">Net Salary (Ksh)</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => {
            const net = (parseFloat(emp.base_salary) + parseFloat(emp.bonus)) - parseFloat(emp.deductions);
            return (
              <tr key={emp.id} className="text-center border-t">
                <td className="p-2">{emp.name}</td>
                <td className="p-2">{emp.email}</td>
                <td className="p-2">{emp.position}</td>
                <td className="p-2">{net.toLocaleString()}</td>
                <td className="p-2">
                  <button onClick={() => handleDelete(emp.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
