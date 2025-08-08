import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [counts, setCounts] = useState({
    users: 0,
    categories: 0,
    products: 0,
    stocks: 0,
  });

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5000/api/users").then(res => res.json()),
      fetch("http://localhost:5000/api/categories").then(res => res.json()),
      fetch("http://localhost:5000/api/products").then(res => res.json()),
      fetch("http://localhost:5000/api/stocks").then(res => res.json()),
    ])
      .then(([users, categories, products, stocks]) => {
        setCounts({
          users: users.length,
          categories: categories.length,
          products: products.length,
          stocks: stocks.length,
        });
      })
      .catch(err => console.error(err));
  }, []);

  const cards = [
    { title: "Total User", value: counts.users, color: "bg-blue-500" },
    { title: "Total Kategori", value: counts.categories, color: "bg-green-500" },
    { title: "Total Produk", value: counts.products, color: "bg-purple-500" },
    { title: "Total Stok", value: counts.stocks, color: "bg-red-500" },
  ];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
      {cards.map((card, i) => (
        <div
          key={i}
          className={`${card.color} text-white p-6 rounded-xl shadow-lg hover:scale-105 transform transition`}
        >
          <p className="text-lg">{card.title}</p>
          <h2 className="text-4xl font-bold">{card.value}</h2>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
