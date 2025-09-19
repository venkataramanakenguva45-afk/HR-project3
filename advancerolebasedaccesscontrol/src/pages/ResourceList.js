import React, { useEffect, useState } from "react";
import API from "../api";

export default function ResourceList() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const fetchResources = async () => {
      const token = localStorage.getItem("token");
      const res = await API.get("/resources", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResources(res.data);
    };
    fetchResources();
  }, []);

  return (
    <div>
      <h2>Resources List</h2>
      <ul>
        {resources.map((res) => (
          <li key={res.id}>
            {res.name} - {res.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
