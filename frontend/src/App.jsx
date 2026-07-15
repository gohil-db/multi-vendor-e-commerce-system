import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProductList from "./pages/products/ProductList";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ProductList />} />
                <Route path="/products" element={<ProductList />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;