// import React from "react";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import { Route, Routes } from "react-router-dom";
// import Footer from "./components/Footer";
// import Lshape from "./pages/Lshape";
// import Sofabed from "./pages/Sofabed";
// import Sofaset from "./pages/Sofaset";
// import Seater3 from "./pages/Seater3";
// import { useState } from "react";
// import Popup from "./components/Popup";
// import Recliner from "./pages/Recliner";
// import Bed from "./pages/Bed";

// const App = () => {
//   const [showPopup, setShowPopup] = useState(true);

//   return (
//     <>
//       {/* <Navbar /> */}

//       {showPopup && <Popup onClose={() => setShowPopup(false)} />}

//       <div className="min-h-[0h]">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/collections/l-shape" element={<Lshape />} />
//           <Route path="/collections/sofabed" element={<Sofabed />} />
//           <Route path="/collections/sofaset" element={<Sofaset />} />
//           <Route path="/collections/3seater" element={<Seater3 />} />
//           <Route path="/collections/recliner" element={<Recliner /> } />
//           <Route path="/collections/bed" element={<Bed /> } />

//         </Routes>
//       </div>

//       <Footer />
//     </>
//   );
// };

// export default App;


import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Lshape from "./pages/Lshape";
import Sofabed from "./pages/Sofabed";
import Sofaset from "./pages/Sofaset";
import Seater3 from "./pages/Seater3";
import Popup from "./components/Popup";
import Recliner from "./pages/Recliner";
import Bed from "./pages/Bed";
import Loading from "./components/Loading";   // ✅ Import Loader

const App = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fake loading time (2 seconds)
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading />;   // ✅ Show loader first
  }

  return (
    <>
      {/* <Navbar /> */}

      {showPopup && <Popup onClose={() => setShowPopup(false)} />}

      <div className="min-h-[0h]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections/l-shape" element={<Lshape />} />
          <Route path="/collections/sofabed" element={<Sofabed />} />
          <Route path="/collections/sofaset" element={<Sofaset />} />
          <Route path="/collections/3seater" element={<Seater3 />} />
          <Route path="/collections/recliner" element={<Recliner />} />
          <Route path="/collections/bed" element={<Bed />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;
