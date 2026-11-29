import { Outlet } from "react-router";
import ScrollToTop from "../components/ScrollToTop";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand"
      >
        Skip to Content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main" className="flex-1 pb-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}