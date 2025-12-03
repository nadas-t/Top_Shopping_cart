import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import { useState } from "react";

export default function RootLayout() {
  const [cartItens, setCartItens] = useState(new Map());
  return (
    <>
      <NavBar cartItens={cartItens} />
      <main>
        <Outlet context={[cartItens, setCartItens]} />
      </main>
    </>
  );
}
