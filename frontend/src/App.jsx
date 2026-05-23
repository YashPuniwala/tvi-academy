import { BrowserRouter } from "react-router-dom";
import EnrollmentProvider from "./enrollment/EnrollmentProvider";
import Splash from "./components/animations/Splash";
import AnimatedRoutes from "./components/layout/AnimatedRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <EnrollmentProvider>
        <Splash />
        <AnimatedRoutes />
      </EnrollmentProvider>
    </BrowserRouter>
  );
}
