import React from "react";
import { useNavigate } from "react-router-dom";
import "./ItemCatalog.css";
import { ROUTES } from "../../rout/router";

export default function ItemCatalog({ data }) 
{
  const navigate = useNavigate();

  if (!data) return <div>Loading...</div>;

  return (
    <div className="item-card">
      {data.imageUrl && <img src={data.imageUrl} alt={data.title} />}
      <div className="item-info">
        <h3>{data.title}</h3>
        <p className="author">{data.author}</p>
        <p className="price">{data.priceEth} ETH</p>
        <div className="buttons">
          <button onClick={() => navigate(`${ROUTES.CATALOG}/${data.id}`)}>Подробнее</button>
        </div>
      </div>
    </div>
  );
}