import React, { useState, useEffect } from "react";
import "./Hero.css";
import MultiSearchTable from "./MultiSearchTable";
import CONFIG from "../Config";

const BASE_URL = CONFIG.BASE_URL;

function Hero() {
  const [activeOption, setActiveOption] = useState("multisearch");
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [taskResults, setTaskResults] = useState([]);
  const [taskTotal, setTaskTotal] = useState(0);
  const [taskPage, setTaskPage] = useState(1);
  const taskLimit = 5;

  const [states] = useState([
    "AUS",
    "ACT",
    "NSW",
    "NT",
    "QLD",
    "SA",
    "TAS",
    "VIC",
    "WA",
  ]);
  const [activeState, setActiveState] = useState("AUS");
  const [stateTable, setStateTable] = useState([]);
  const [stateVisas, setStateVisas] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  // ✅ Redirect to login immediately if user not logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      window.location.href = "/auth";
    }
  }, []);

  // === Handle input typing ===
  const handleInputChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (activeOption === "multisearch" && value.trim().length > 1) {
      try {
        const res = await fetch(
          `${BASE_URL}/api/occupations/search?q=${encodeURIComponent(value)}`
        );
        const data = await res.json();
        setSuggestions(data);
      } catch (err) {
        console.error(err);
      }
    } else if (activeOption === "task" && value.trim().length > 1) {
      try {
        const res = await fetch(
          `${BASE_URL}/api/task/search?q=${encodeURIComponent(
            value
          )}&limit=5&page=1`
        );
        const data = await res.json();
        setSuggestions(data.results || []);
      } catch (err) {
        console.error(err);
      }
    } else {
      setSuggestions([]);
    }
  };

  // === Task Search ===
  const handleTaskSearch = async (pageNum = 1) => {
    try {
      const qParam = query.trim()
        ? `?q=${encodeURIComponent(query)}`
        : "?q=";
      const res = await fetch(
        `${BASE_URL}/api/task/search${qParam}&page=${pageNum}&limit=${taskLimit}`
      );
      const data = await res.json();
      setTaskResults(data.results || []);
      setTaskTotal(data.total || 0);
      setTaskPage(data.page || 1);
      setSuggestions([]);
    } catch (err) {
      console.error("Task search failed:", err);
    }
  };

  // === Multisearch ===
  const handleSelect = (item) => {
    if (!selectedItems.some((i) => i.anzsco_code === item.anzsco_code)) {
      setSelectedItems([...selectedItems, item]);
    }
    setQuery("");
    setSuggestions([]);
  };

  const removeItem = (code) =>
    setSelectedItems(selectedItems.filter((i) => i.anzsco_code !== code));

  const clearAll = () => {
    setSelectedItems([]);
    setTableData([]);
  };

  const handleSearchClick = async () => {
    if (activeOption === "task") {
      await handleTaskSearch(1);
      return;
    }

    const selectedCodes = selectedItems.map((i) => i.anzsco_code);
    if (!selectedCodes.length) return;

    try {
      const res = await fetch(`${BASE_URL}/api/multisearch`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ occupations: selectedCodes }),
      });
      const data = await res.json();
      setTableData(data);
    } catch (err) {
      console.error(err);
    }
  };

  // === State Search ===
  const fetchStateData = async () => {
    try {
      let url = `${BASE_URL}/api/state/${activeState}?page=${page}&limit=${limit}`;
      if (query.trim()) {
        url += `&q=${encodeURIComponent(query)}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      const rows = data.rows || [];
      const allVisasFromBackend = (data.visas || []).map((v) => v.visa_code);

      let visaSet = new Set();
      rows.forEach((row) => {
        Object.keys(row).forEach((key) => {
          if (key.startsWith("Subclass ")) {
            visaSet.add(key.replace("Subclass ", ""));
          }
        });
      });

      const visaList =
        query.trim().length === 0
          ? allVisasFromBackend
          : Array.from(visaSet).sort((a, b) => a.localeCompare(b));

      setStateVisas(visaList.map((v) => ({ visa_code: v })));
      setStateTable(rows);
      setTotal(data.total || 0);
    } catch (err) {
      console.error("State search failed:", err);
    }
  };

  useEffect(() => {
    if (activeOption === "state") fetchStateData();
  }, [activeOption, activeState, query, page]);

  const searchOptions = [
    { id: "multisearch", label: "Multisearch", icon: "bi-search" },
    { id: "state", label: "Search by State", icon: "bi-geo-alt" },
    { id: "task", label: "Search by Task", icon: "bi-list-task" },
    { id: "vac", label: "VAC Search", icon: "bi-cash-stack" },
    { id: "dama", label: "DAMA", icon: "bi-briefcase" },
  ];

  return (
    <>
      <section className="hero">
        <div className="overlay">
          <h1>Explore Visa Options For Australia</h1>
          <p className="tagline">
            Search, Compare, and Explore Career Pathways
          </p>

          {/* === Mode Selector Buttons === */}
          <div className="search-options">
            {searchOptions.map((opt) => (
              <div
                key={opt.id}
                className={`search-option ${
                  activeOption === opt.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveOption(opt.id);
                  setSuggestions([]);
                  setQuery("");
                  setSelectedItems([]);
                  setTableData([]);
                  setTaskResults([]);
                  setTaskTotal(0);
                  if (opt.id === "state") fetchStateData();
                }}
              >
                <div className="icon-wrapper">
                  <i className={`bi ${opt.icon}`}></i>
                </div>
                <p className="option-label">{opt.label}</p>
              </div>
            ))}
          </div>

          {/* === SEARCH SECTIONS === */}
          {activeOption === "task" ? (
            <>
              <div className="search-container">
                <div className="search-bar-wrapper">
                  <i className="bi bi-search search-icon-left"></i>
                  <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    placeholder="Search by task, keyword, or leave empty for all..."
                    className="search-input-modern"
                  />
                  <button
                    className="search-btn-tunnel"
                    onClick={() => handleTaskSearch(1)}
                  >
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>

                {suggestions.length > 0 && (
                  <div className="suggestion-dropdown">
                    {suggestions.map((item, i) => (
                      <div
                        key={i}
                        className="suggestion-item"
                        onClick={() => {
                          setQuery(item.title);
                          handleTaskSearch(1);
                        }}
                      >
                        <span className="suggestion-code">
                          {item.anzsco_code}
                        </span>
                        <span className="suggestion-title">{item.title}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="task-details">
                  {taskResults.map((item, i) => (
                    <div key={i} className="task-card">
                      <h3>
                        {item.title} ({item.anzsco_code})
                      </h3>
                      <p>{item.description}</p>
                      <p>
                        <strong>Assessment Authorities:</strong>{" "}
                        {item.assessment_authorities?.join(", ")}
                      </p>
                      <p>
                        <strong>Unit Group:</strong> {item.unit_group?.title}
                      </p>
                      <p>
                        <strong>Major Group:</strong> {item.major_group?.title}
                      </p>
                      <p>
                        <strong>Visas:</strong> {item.visas?.join(", ")}
                      </p>
                      <p>
                        <strong>Regions:</strong> {item.regions?.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : activeOption === "state" ? (
            <>
              <div className="state-tabs">
                {states.map((s) => (
                  <button
                    key={s}
                    className={`state-btn ${
                      activeState === s ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveState(s);
                      setPage(1);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>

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

              <div className="state-table-wrapper">
                <table className="state-table">
                  <thead>
                    <tr>
                      <th>ANZSCO</th>
                      <th>Occupation Name</th>
                      {stateVisas.map((v) => (
                        <th key={v.visa_code}>Subclass {v.visa_code}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {stateTable.map((row, i) => (
                      <tr key={i}>
                        <td>{row.anzsco_code}</td>
                        <td>{row.name}</td>
                        {stateVisas.map((v) => (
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
              </div>
            </>
          ) : (
            <>
              {/* === MULTISEARCH === */}
              {selectedItems.length > 0 && (
                <div className="selected-items-container">
                  {selectedItems.map((item) => (
                    <span key={item.anzsco_code} className="selected-item">
                      {item.anzsco_code}: {item.title}
                      <i
                        className="bi bi-x-circle-fill remove-icon"
                        onClick={() => removeItem(item.anzsco_code)}
                      ></i>
                    </span>
                  ))}
                  <button className="clear-all-btn" onClick={clearAll}>
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>
              )}

              <div className="search-container">
                <div className="search-bar-wrapper">
                  <i className="bi bi-search search-icon-left"></i>
                  <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    placeholder="Search by Occupation or ANZSCO Code..."
                    className="search-input-modern"
                  />
                  <button
                    className="search-btn-tunnel"
                    onClick={handleSearchClick}
                  >
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>

                {suggestions.length > 0 && (
                  <div className="suggestion-dropdown">
                    {suggestions.map((item, index) => (
                      <div
                        key={index}
                        className="suggestion-item"
                        onClick={() => handleSelect(item)}
                      >
                        <span className="suggestion-code">
                          {item.anzsco_code}
                        </span>
                        <span className="suggestion-title">{item.title}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      {/* === Multisearch Table Section === */}
      {activeOption === "multisearch" && (
        <section id="results-section" className="results-section">
          <MultiSearchTable
            results={tableData}
            selectedOccupations={selectedItems}
          />
        </section>
      )}
    </>
  );
}

export default Hero;
