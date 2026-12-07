import { useState } from "react";
import "./App.css";
import { useParams, Outlet, Route, Routes, Link } from "react-router";
import NotFoundPage from "./components/NotFoundPage";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

const products = [
  {
    id: 1,
    title: "Mobile",
  },
  {
    id: 2,
    title: "Laptop",
  },
  {
    id: 3,
    title: "TV",
  },
];

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <div>
        {products.map((p) => (
          <section>
            <Link to={`/product-page/${p.id}`}>{p.title}</Link>
          </section>
        ))}
      </div>
    </div>
  );
}

function ProductPage() {
  const { id } = useParams();

  const data = products.find((p) => p.id === Number(id));

  return (
    <div>
      <h1>Product Page</h1>
      {data ? <p>{data.title}</p> : "No product found"}
    </div>
  );
}

function AboutUs() {
  return <h1>About Us</h1>;
}

function Navbar() {
  return (
    <>
      <ul>
        <Link to={"/"}>Home</Link>
        <br />
        <Link to={"/product-page"}>Product Page</Link>
        <br />
        <Link to={"/about-us"}>About Us</Link> <br />
        <Link to={"/dashboard"}>Dashboard</Link> <br />
        <Link to={"/login"}>Login</Link>
      </ul>
      <Outlet />
    </>
  );
}

function App() {
  const [page, setPage] = useState("home");

  return (
    // <Routes>
    //   <ul>
    //     <li onClick={() => setPage("home")}>Home</li>
    //     <li onClick={() => setPage("productPage")}>Product Page</li>
    //     <li onClick={() => setPage("aboutUs")}>About Us</li>
    //   </ul>
    //   {page == "home" && <Home />}
    //   {page == "productPage" && <ProductPage />}
    //   {page == "aboutUs" && <AboutUs />}
    // </Routes>

    <Routes>
      <Route path="/" element={<Navbar />}>
        <Route path="/" element={<Home />} />
        <Route path="/product-page/:id" element={<ProductPage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
      <Route path="/contact-us" element={<h1>Contact us page</h1>} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
