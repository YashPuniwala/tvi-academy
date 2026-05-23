import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Home from "../../pages/Home";
import About from "../../pages/About";
import ProgramsPage from "../../pages/Programs";
import ProgramDetail from "../../pages/Programs/ProgramDetail";
import Contact from "../../pages/Contact";
import Login from "../../pages/auth/Login";
import Signup from "../../pages/auth/Signup";
import ScrollToTop from "../ui/scrollToTop"

export default function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
        transition={{ duration: 0.25 }}
      >
        <ScrollToTop />

        <Routes location={location}>
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Home />
                <Footer />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <Navbar />
                <About />
                <Footer />
              </>
            }
          />
          <Route
            path="/programs"
            element={
              <>
                <Navbar />
                <ProgramsPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/programs/:id"
            element={
              <>
                <Navbar />
                <ProgramDetail />
                <Footer />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Navbar />
                <Contact />
                <Footer />
              </>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="*"
            element={
              <>
                <Navbar />
                <Home />
                <Footer />
              </>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
