import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";

import MainLayout from "./components/layout/MainLayout.jsx";

import Dashboard from "./pages/dashboard/Dashboard.jsx";
import Proyectos from "./pages/proyectos/Proyectos.jsx";
import Tickets from "./pages/tickets/Tickets.jsx";
import Equipo from "./pages/equipo/Equipo.jsx";
import Repos from "./pages/repos/Repos.jsx";
import Kpis from "./pages/kpis/Kpis.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "proyectos", element: <Proyectos /> },
      { path: "tickets", element: <Tickets /> },
      { path: "equipo", element: <Equipo /> },
      { path: "repos", element: <Repos /> },
      { path: "kpis", element: <Kpis /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
);
