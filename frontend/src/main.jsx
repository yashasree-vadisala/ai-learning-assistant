import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App";

import QuizPage from "./pages/QuizPage";

import ResultPage from "./pages/ResultPage";

import KeyPage from "./pages/KeyPage";

import "./index.css";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<App />}
        />

        <Route
          path="/quiz"
          element={<QuizPage />}
        />

        <Route
          path="/result"
          element={<ResultPage />}
        />

        <Route
          path="/key"
          element={<KeyPage />}
        />

      </Routes>

    </BrowserRouter>

  </React.StrictMode>

);