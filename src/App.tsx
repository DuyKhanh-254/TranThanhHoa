/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Reflection from "./pages/Reflection";
import About from "./pages/About";
import Assignment from "./pages/Assignment";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reflection" element={<Reflection />} />
          <Route path="/about" element={<About />} />
          <Route path="/assignments/:slug" element={<Assignment />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
