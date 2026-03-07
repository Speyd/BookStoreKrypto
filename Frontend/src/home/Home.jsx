import React from "react";
import { useNavigate } from "react-router";
import { ROUTES } from "../../rout/router";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1>Welcome to Our Book Store!</h1>
      <p>Explore our catalog and find your favorite books with ease.</p>
      <button className="btn" onClick={() => navigate(ROUTES.CATALOG)}>
        Browse Catalog
      </button>
    </div>
  );
}