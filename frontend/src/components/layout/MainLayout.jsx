import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function MainLayout({
  brandTitle = "PORTAL PMB",
  navLinks = [],
  maxWidth = "max-w-7xl",
}) {
  return (
    <div className="min-h-screen flex flex-col bg-surface-muted text-gray-900">
      <Navbar brandTitle={brandTitle} navLinks={navLinks} />

      <main className={`flex-1 w-full ${maxWidth} mx-auto p-4 sm:p-6 lg:p-8 flex flex-col`}>
        <Outlet />
      </main>

      <Footer brandTitle={brandTitle} />
    </div>
  );
}
