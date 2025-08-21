import { assets } from "../assets/assets.js";
import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";

const Header = () => {
    const { userData } = useContext(AppContext);

    return (
        <div
            className="d-flex flex-column flex-md-row align-items-center justify-content-between px-4 py-5"
            style={{
                minHeight: "90vh",
                background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
                borderRadius: "20px",
                margin: "20px"
            }}
        >
            {/* Left Content */}
            <div className="text-center text-md-start mb-5 mb-md-0" style={{ maxWidth: "600px" }}>
                <h5 className="fw-semibold mb-2">
                    Hey {userData ? userData.name : 'Developer'} <span role="img" aria-label="wave">👋</span>
                </h5>
                <h1 className="fw-bold display-5 mb-3">
                    Welcome to our product
                </h1>
                <p className="text-muted fs-5 mb-4">
                    Let's start with a quick product tour and you can set up the authentication in no time!
                </p>
                <button
                    className="btn btn-dark rounded-pill px-5 py-3 shadow"
                    style={{ transition: "0.3s", fontWeight: 600 }}
                    onMouseOver={(e) => e.target.style.backgroundColor = "#333"}
                    onMouseOut={(e) => e.target.style.backgroundColor = "#000"}
                >
                    Get Started
                </button>
            </div>

            {/* Right Image */}
            <div className="d-flex justify-content-center align-items-center">
                <img
                    src={assets.header}
                    alt="header"
                    style={{
                        width: "500px", // increased from 220px
                        borderRadius: "15px",
                     
                    }}
                />
            </div>

        </div>
    );
};

export default Header;
