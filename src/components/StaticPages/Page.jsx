import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Page.css";

// ✅ Centralized backend URL (use the same across the app)
import CONFIG from "../Config"
const BASE_URL = CONFIG.BASE_URL;
export default function Page() {
  const { subclass } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/visas/${subclass}`);
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.error("Fetch error:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [subclass]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner" />
        <p>Loading content…</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="not-found">
        <h2>Page not found</h2>
        <p>Check the URL or try again later.</p>
      </div>
    );
  }

  return (
    <div className="visa-page">
      {/* === Centered Hero Section === */}
      <header className="hero-centered">
        <div className="hero-inner">
          <div
            className="hero-title scrub-foreign"
            // Safely render HTML from backend (title_html)
            dangerouslySetInnerHTML={{ __html: data.title_html }}
          />
          {data.category && (
            <p className="hero-subtitle">{data.category}</p>
          )}
        </div>
      </header>

      {/* === Visa Content === */}
      <main className="content-wrap">
        <article
          className="content-card"
          dangerouslySetInnerHTML={{ __html: data.description_html }}
        />
      </main>
    </div>
  );
}
