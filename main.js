import React from "react";
import ReactDOM from "react-dom/client";

const Header = () => {
  return (
    <div className="Header">
      <div className="logo">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBEEgJZxO0Ucy_j5D_XCjqjj2cpMKhx0QQDNGxvxZjxg&s=10" alt="Logo" />
      </div>
      <nav className="nav">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Cart</li>
          <li>Login</li>
        </ul>
      </nav>
    </div>
  );
};

const Body = () => {
  return (
    <div className="Body">
      <div className="search">
        <input type="search" placeholder="Search food..." />
      </div>
      <RestaurantCard />
    </div>
  );
};

const RestaurantCard = () => {
  const foods = [
    {
      id: 2,
      name: "BBQ Burger",
      desc: "Smoky sauce, crispy onions, and melted cheese.",
      price: "$14",
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Caesar Salad",
      desc: "Romaine, parmesan, croutons, and creamy dressing.",
      price: "$10",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="products">
      {foods.map((food) => (
        <article className="product-card" key={food.id}>
          <img src={food.img} alt={food.name} />
          <div className="product-info">
            <h3>{food.name}</h3>
            <p>{food.desc}</p>
            <span className="price">{food.price}</span>
          </div>
        </article>
      ))}
    </div>
  );
};

const App = () => {
  return (
    <main className="App">
      <Header />
      <Body />

        <div >Footer</div>
    </main>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
