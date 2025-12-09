import { useEffect, useState } from "react";
import API from "../service/api";

function Admin() {
  const [file, setFile] = useState(null);
  const [subject, setSubject] = useState("");
  const [year, setYear] = useState("");
  const [papers, setPapers] = useState([]);

  const token = localStorage.getItem("token");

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
      alert("Cannot fetch papers. Make sure you're authenticated.");
    }
  };

  useEffect(() => {
    fetchPapers();
  }, []);

  const uploadPaper = async (e) => {
    e.preventDefault();
    if (!file) return alert("Select a file");
    const fd = new FormData();
    fd.append("paper", file);
    fd.append("subject", subject);
    fd.append("year", year);
    try {
      await API.post("/papers/upload", fd, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Uploaded");
      setFile(null);
      setSubject("");
      setYear("");
      fetchPapers();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  const deletePaper = async (id) => {
    if (!window.confirm("Delete this paper?")) return;
    try {
      await API.delete(`/papers/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Deleted");
      fetchPapers();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      <form onSubmit={uploadPaper} className="mb-4">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />
        <input
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />
        <button className="btn btn-primary mt-2">Upload</button>
      </form>

      <h4>Papers</h4>
      {papers.map((p) => (
        <div
          key={p.id}
          className="d-flex justify-content-between border p-2 mb-2"
        >
          <span>{p.original_name}</span>
          <div>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => deletePaper(p.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Admin;
