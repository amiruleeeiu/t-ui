
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastProvider } from "../contexts/ToastContext";
import { Layout } from "./components/Layout";
import { ComponentPage } from "./pages/ComponentPage";
import { HomePage } from "./pages/HomePage";

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="components/:componentId" element={<ComponentPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
