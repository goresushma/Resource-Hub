import { useEffect, useState } from "react";
import API from "../service/api";

function PaperList() {
  const [papers, setPapers] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const res = await API.get("/papers", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setPapers(res.data || []);
      } catch (err) {
        console.error(err);
        alert("Unable to fetch papers");
      }
    };
    fetchPapers();
  }, []);

  const downloadPaper = async (id, name) => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get(`/papers/download/${id}`, {
        responseType: "blob",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", name);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err);
      alert("Download failed");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Available Papers</h2>
      <ul className="list-group mt-3">
        {papers.map((p) => (
          <li
            key={p.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>{p.original_name}</span>
            <button
              className="btn btn-sm btn-primary"
              onClick={() => downloadPaper(p.id, p.original_name)}
            >
              Download
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default PaperList;
