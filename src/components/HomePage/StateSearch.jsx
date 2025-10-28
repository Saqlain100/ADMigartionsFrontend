import React, { useState, useEffect } from "react";
import "./StateSearch.css";
import CONFIG from "../Config";
const BASE_URL = CONFIG.BASE_URL;

function StateSearch() {
  const states = ["ACT", "NSW", "NT", "QLD", "SA", "TAS", "VIC", "WA"];
  const [activeState, setActiveState] = useState("ACT");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [tableData, setTableData] = useState([]);
  const [visas, setVisas] = useState([]);
  const [total, setTotal] = useState(0);
  const limit = 50;

  const fetchData = async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/api/state/${activeState}?q=${encodeURIComponent(
          query
        )}&page=${page}&limit=${limit}`
      );
      const data = await res.json();
      setVisas(data.visas || []);
      setTableData(data.rows || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error("Error fetching state data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeState, query, page]);

  const totalPages = Math.ceil(total / limit);

  const getFullStateName = (abbr) => {
    switch (abbr) {
      case "ACT":
        return "Australian Capital Territory";
      case "NSW":
        return "New South Wales";
      case "VIC":
        return "Victoria";
      case "QLD":
        return "Queensland";
      case "SA":
        return "South Australia";
      case "WA":
        return "Western Australia";
      case "TAS":
        return "Tasmania";
      case "NT":
        return "Northern Territory";
      default:
        return abbr;
    }
  };

  return (
    <section className="state-section">
      <h1 className="state-title">Search By State / Territory</h1>

      {/* === State Tabs === */}
      <div className="state-tabs">
        {states.map((s) => (
          <button
            key={s}
            className={`state-btn ${activeState === s ? "active" : ""}`}
            onClick={() => {
              setActiveState(s);
              setPage(1);
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* === State Title === */}
      <h2 className="state-name">{getFullStateName(activeState)}</h2>

      {/* === Search Bar === */}
      <div className="search-bar-state">
        <input
          type="text"
          placeholder="Search by ANZSCO or Occupation Name..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* === Table === */}
      <table className="state-table">
        <thead>
          <tr>
            <th>ANZSCO</th>
            <th>Name</th>
            {visas.map((v) => (
              <th key={v.visa_code}>Subclass {v.visa_code}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, i) => (
            <tr key={i}>
              <td>{row.anzsco_code}</td>
              <td>{row.name}</td>
              {visas.map((v) => (
                <td key={v.visa_code}>
                  {row[`Subclass ${v.visa_code}`] ? (
                    <span className="check">✔</span>
                  ) : (
                    <span className="cross">✖</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* === Pagination === */}
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          ◀ Prev
        </button>
        <span>
          Page {page} of {totalPages || 1}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next ▶
        </button>
      </div>
    </section>
  );
}

export default StateSearch;
