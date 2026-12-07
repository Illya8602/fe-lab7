import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";
import "./App.css";

const createProductSvg = (bgColor, accentColor, label) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="170" viewBox="0 0 240 170">
      <rect width="240" height="170" rx="12" fill="${bgColor}"/>
      <circle cx="120" cy="72" r="36" fill="${accentColor}" opacity="0.22"/>
      <rect x="88" y="48" width="64" height="48" rx="8" fill="${accentColor}"/>
      <text x="120" y="138" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1f2937" text-anchor="middle">${label}</text>
    </svg>`,
  )}`;

const GOODS_LIST = [
  {
    id: 1,
    name: "Ноутбук Lenovo IdeaPad Gaming 3",
    price: 32500,
    image: createProductSvg("#dbeafe", "#2563eb", "Laptop"),
  },
  {
    id: 2,
    name: "Механічна клавіатура Keychron K2",
    price: 4200,
    image: createProductSvg("#e0e7ff", "#4f46e5", "Keyboard"),
  },
  {
    id: 3,
    name: "Бездротова миша Logitech G305",
    price: 2150,
    image: createProductSvg("#dcfce7", "#16a34a", "Mouse"),
  },
  {
    id: 4,
    name: "Монітор Dell 24 Full HD IPS",
    price: 6800,
    image: createProductSvg("#fef3c7", "#d97706", "Monitor"),
  },
  {
    id: 5,
    name: "Навушники Sony WH-CH720N",
    price: 4900,
    image: createProductSvg("#fce7f3", "#db2777", "Headphones"),
  },
  {
    id: 6,
    name: "Зовнішній SSD Samsung T7 1TB",
    price: 4600,
    image: createProductSvg("#f3e8ff", "#7c3aed", "SSD 1TB"),
  },
];

function App() {
  return (
    <div className="app-container">
      <section className="task-section">
        <Header />
        <Content />
        <Image />
      </section>

      <hr className="section-divider" />

      <section className="task-section">
        <h2 className="gallery-heading">Завдання 2. Галерея товарів</h2>
        <div className="goods-grid">
          {GOODS_LIST.map((item) => (
            <GoodsCard
              key={item.id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
