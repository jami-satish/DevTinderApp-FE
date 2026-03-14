import { StrictMode } from "react";
import ReactDOM, { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router/dom";
import {
  BrowserRouter,
  createBrowserRouter,
  Routes,
  Route,
} from "react-router";

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

// const appRouter = createBrowserRouter([
//   {
//     path: "/",
//     element: <App></App>,
//   },
// ]);
// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(
//   <StrictMode>
//     <RouterProvider router={appRouter}></RouterProvider>
//   </StrictMode>
// );

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App></App>
  </StrictMode>
);
