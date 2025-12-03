import RootLayout from "./pages/RootLayout";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import Cart from "./pages/Cart"; // add any other page imports
import ShopPage from "./pages/ShopPage";

const routes = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "cart", element: <Cart /> },
      { path: "shop", element: <ShopPage /> },
      // add other child routes here
    ],
  },
];

export default routes;
