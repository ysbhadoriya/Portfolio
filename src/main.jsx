import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import Layout from "./App.jsx";
import { ThemeProvider } from "./Context/ThemeContext.jsx";
import Home from "./pages/Home/Home.jsx";
import ProjectDetail from "./pages/ProjectDetail/ProjectDetail.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route
        path="gym-management"
        element={<ProjectDetail projectId="fitzone" />}
      />
      <Route
        path="doc-appointment"
        element={<ProjectDetail projectId="doctor-appointment" />}
      />
      <Route
        path="forever"
        element={<ProjectDetail projectId="forever-mart" />}
      />
      <Route
        path="spotify"
        element={<ProjectDetail projectId="spotify-clone" />}
      />
      <Route
        path="gitfinder"
        element={<ProjectDetail projectId="github-finder" />}
      />
      <Route
        path="gearswap"
        element={<ProjectDetail projectId="gearswap" />}
      />
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>
);
