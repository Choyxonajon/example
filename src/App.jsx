import React from "react";
import "./App.css";
import rasm1 from "./assets/rasm1.png";
import rasm2 from "./assets/rasm2.png";
import rasm3 from "./assets/rasm3.png";
import rasm4 from "./assets/rasm4.png";
import rasm5 from "./assets/rasm5.png";
import ortadigi from "./assets/ortadigi.png";
import odam1 from "./assets/odam1.png";
import odam2 from "./assets/odam2.png";
import odam3 from "./assets/odam3.png";
import odam4 from "./assets/odam4.png";
import kepkalar1 from "./assets/kepkalar1.png";
import kepkalar2 from "./assets/kepkalar2.png";
import kepkalar3 from "./assets/kepkalar3.png";
import kepkalar4 from "./assets/kepkalar4.png";

const App = () => {
  let category = [
    { name: "T-shirt",  img: rasm1 },
    { name: "Long-sleeves", img: rasm2 },
    { name: "Sweater", img: rasm3 },
    { name: "Hoodies", img: rasm4 },
    { name: "Tanktop", img: rasm5 },
  ];
  let odamlar = [
    { name: "Zone Sweatshirt", price: "$19.95  $159.95", img: odam1 },
    { name: "Zoo Men's t-shirt", price: "$14.95  $119.95", img: odam2 },
    { name: "Toddler T-shirt", price: "$26.00", img: odam3 },
    { name: "Fine Jersey Tee", price2: "$28.00", price1:"$31.00", img: odam4 },
  ];
  let kepkalar = [
    { name: "Adult Quantity Tee", price: "$26.00  $29.00", img: kepkalar1 },
    { name: "All-Over-Print Hoodie", price: "$26.00  $29.00", img: kepkalar2,},
    { name: "AOP Cut & Sew Tee", price: "$26.00  $29.00", img: kepkalar3 },
    {name: "Fine Jersey Tee", price2: "$28.00", price1: "$31.00", img: kepkalar4,},
  ];
  return (
    <div>
      <div className="ota1">
        {category.map((kiyim, index) => (
          <div key={index}>
            <img src={kiyim.img} alt="" />
            <h1 className="h1">{kiyim.name}</h1>
          </div>
        ))}
      </div>
      <img src={ortadigi} alt="" className="ortadigi" />

      <div className="ota">
        {odamlar.map((odam, index) => (
          <div key={index}>
            <img src={odam.img} alt="" />
            <h1 className="h1">{odam.name}</h1>
            <h1 className="h1">{odam.price}</h1>
            <div className="billa">
              <h1 className="h3">{odam.price2}</h1>
              <h1 className="h2">{odam.price1}</h1>
            </div>
          </div>
        ))}
      </div>
      <div className="ota2">
        {kepkalar.map((kepka, index) => (
          <div key={index}>
            <img src={kepka.img} alt="" />
            <h1 className="h1">{kepka.name}</h1>
            <h1 className="h1">{kepka.price}</h1>
            <div className="billa">
              <h1 className="h3">{kepka.price2}</h1>
              <h1 className="h2">{kepka.price1}</h1>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
