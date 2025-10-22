import { useState } from "react";
import api from "../api";

export default function AddEmployeeForm({ onAdded }) {
  const [form, setForm] = useState({ name: "", email: "", position: "", base_salary: "", bonus: "", deductions: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    api.post("employees/add.php", form).then(res => {
      if (res.data.success) {
        alert("Employee added successfully!");
        setForm({ name: "", email: "", position: "", base_salary: "", bonus: "", deductions: "" });
        onAdded();
      } else {
        alert("Error: " + (res.data.message || "Unknown"));
      }
    }).catch(err => {
      console.error(err);
      alert("Request failed. Is the backend running?");
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow mb-6">
      <h3 className="text-lg font-semibold mb-4">Add New Employee</h3>
      <div className="grid grid-cols-2 gap-4">
        {["name","email","position","base_salary","bonus","deductions"].map(field => (
          <input
            key={field}
            type={field.includes("salary") || field==="bonus" || field==="deductions" ? "number" : "text"}
            name={field}
            value={form[field]}
            onChange={handleChange}
            placeholder={field.replace("_", " ").toUpperCase()}
            className="border p-2 rounded"
          />
        ))}
      </div>
      <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Add Employee</button>
    </form>
  );
}
