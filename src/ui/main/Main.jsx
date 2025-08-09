import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Products from "../product/Products";
import Users from "../user/Users";
import AddProduct from "../product/AddProduct";
import ProductDetails from "../product/ProductDetails";
import UserDetails from "../user/UserDetails";
import AddUser from "../user/AddUser";
import UpdateProduct from "../product/UpdateProduct";
import { Toaster } from "react-hot-toast";
import UpdateUser from "../user/UpdateUser";
//




//use version 6
const Main = () => {
  return (
    <>
      {/* Your routes/components */}
      <Toaster position="top-center" reverseOrder={false} />
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Products */}
            <Route index element={<Products />} />
            <Route path="products/new" element={<AddProduct />} />
            <Route path="products/:id" element={<ProductDetails />} />
            <Route path="/products/update/:id" element={<UpdateProduct />} />

            {/* Users */}
            <Route path="users" element={<Users />} />
            <Route path="users/new" element={<AddUser />} />
            <Route path="users/:id" element={<UserDetails />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/update/:id" element={<UpdateUser />} />
          </Route>
        </Routes>
      </Router>

    </>
  );
};

export default Main;
