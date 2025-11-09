import { Link } from "react-router-dom";
import Header from "../components/Header";

const LandingPage = () => {
  return (
    <div
      className="landing-page"
      style={{ backgroundImage: "url(/images/background.jpg)" }}
    >
      <Header className="header-home" />{" "}
      {/* Pass a class for home page header */}
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <p>Discover a variety of beautiful houseplants to enhance your home.</p>
        <Link to="/products">
          <button className="btn-get-started">Get Started</button>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
