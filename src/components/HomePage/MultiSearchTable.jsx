import React from "react";
import "./MultiSearchTable.css";

function MultiSearchTable({ results, selectedOccupations }) {
  if (!results || results.length === 0) return null;

  return (
    <div className="table-wrapper">
      <div className="table-container">
        <table className="modern-table">
          <thead>
            <tr>
              <th className="sticky-col">Visa Type</th>
              {selectedOccupations.map((occ) => (
                <th key={occ.anzsco_code}>
                  <div className="occ-header">
                    <span className="occ-code">{occ.anzsco_code}</span>
                    <span className="occ-title">{occ.title}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {results.map((row) => (
              <tr key={row.visa_code}>
                {/* === Visa Info Column === */}
                <td className="sticky-col">
                  <div className="visa-info">
                    <span className="visa-code">{row.visa_code}</span>
                    <span className="visa-name">{row.visa_name}</span>
                    <span className="visa-law">
                      {row.legislative_instrument || "-"}
                    </span>
                  </div>
                </td>

                {/* === Eligibility Columns === */}
                {selectedOccupations.map((occ) => {
                  let eligible = false;

                  // ✅ supports both array and object schemas
                  if (Array.isArray(row.eligible_occupations)) {
                    eligible = row.eligible_occupations.includes(occ.anzsco_code);
                  } else if (
                    row.eligibility &&
                    typeof row.eligibility === "object" &&
                    occ.anzsco_code in row.eligibility
                  ) {
                    eligible = !!row.eligibility[occ.anzsco_code];
                  }

                  return (
                    <td key={occ.anzsco_code}>
                      {eligible ? (
                        <i className="bi bi-check-circle-fill yes"></i>
                      ) : (
                        <i className="bi bi-x-circle-fill no"></i>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MultiSearchTable;
