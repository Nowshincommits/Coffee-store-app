import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./components/Home.jsx";
import AddCoffee from "./components/AddCoffee.jsx";
import UpdateCoffee from "./components/UpdateCoffee.jsx";
import CoffeeDetails from "./components/CoffeeDetails.jsx";
import AuthProvider from "./Contexts/AuthProvider.jsx";
import SignUp from "./components/SignUp.jsx";
import Users from "./components/Users.jsx";
import SignIn from "./components/SignIn.jsx";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import Users2 from "./components/Users2.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        loader: () => fetch("http://localhost:3000/coffees"),
        // loader: () => fetch("https://coffee-store-server-zeta-six.vercel.aapp/coffees"),
        Component: Home,
      },
      {
        path: "addCoffee",
        Component: AddCoffee,
      },
      {
        path: "coffee/:id",
        Component: CoffeeDetails,
      },
      {
        path: "updateCoffee/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/coffees/${params.id}`),
        // fetch(`https://coffee-store-server-zeta-six.vercel.aapp/coffees/${params.id}`),
        Component: UpdateCoffee,
      },
      {
        path: "signup",
        Component: SignUp,
      },
      {
        path: "signin",
        Component: SignIn,
      },
      {
        path: "users",
        loader: () => fetch("http://localhost:3000/users"),
        // loader: ()=>fetch("https://coffee-store-server-zeta-six.vercel.aapp/users"),
        Component: Users,
      },
      {
        path: '/users2',
        Component: Users2
      }
    ],
  },
]);
// 57-5-2
const queryClient = new QueryClient()

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* 57-5-2 */}
    <QueryClientProvider client={queryClient}>
      {/* 56-5-2 */}
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
);
