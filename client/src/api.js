import axios from "axios";

export default axios.create({
  baseURL: "http://localhost/smart-payroll-manager/server/api/",
  headers: { "Content-Type": "application/json" },
});
