import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import About from "./Pages/About/About";
import { MotionConfig } from "motion/react";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Contact from "./Pages/Contact/Contact";

const PagePreview = ({ title }) => {
  return (
    <section
      style={{
        minHeight: "65vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px 24px",
        textAlign: "center",
      }}
    >
      <span
        style={{
          color: "#8b713e",
          fontSize: "10px",
          letterSpacing: "5px",
          textTransform: "uppercase",
          marginBottom: "18px",
        }}
      >
        The Art Of Gokila
      </span>

      <h1
        style={{
          fontSize: "clamp(48px, 8vw, 100px)",
          color: "var(--color-burgundy)",
          lineHeight: 1.1,
        }}
      >
        {title}
      </h1>

      <p
        style={{
          marginTop: "20px",
          color: "var(--color-muted)",
          fontSize: "14px",
        }}
      >
        Fine Artist & Art Educator
      </p>
    </section>
  );
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Navbar />

        <main>
          <Routes>
            <Route
              path="/"
              element={<PagePreview title="Art Beyond Words" />}
            />

           <Route path="/about" element={<About />} />

            <Route
              path="/artworks"
              element={<PagePreview title="The Art Collection" />}
            />

            <Route
              path="/art-journey"
              element={<PagePreview title="Art Journey" />}
            />

            <Route
              path="/academy"
              element={<PagePreview title="G-Art Academy" />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="*"
              element={<PagePreview title="Page Not Found" />}
            />
          </Routes>
        </main>

        <Footer />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;