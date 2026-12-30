// import AboutPage from "./components/AboutPage";
// import ContactPage from "./components/ContactPage";
// import CustomOrderPage from "./components/CustomOrderPage";
// import Footer from "./components/Footer";
import Header from "./components/header";
import HomePage from "./components/homePage";
// import { AuthModal, CartDrawer, QuickView, Toaster } from "./components/Overlays";
// import ShopPage from "./components/ShopPage";
import { AppProvider, useApp } from "./configs/store";
import "./index.css";


function Shell() {
  const { path } = useApp();

  return (
    <div className="site">
      <button
        type="button"
        className="skip-link"
        onClick={() => document.getElementById("main")?.focus()}
      >
        Skip to content
      </button>

      <Header />

      <main id="main" className="site__main" tabIndex={-1}>
        {path === "/" ? <HomePage /> : null}
        {/* {path === "/shop" ? <ShopPage /> : null}
        {path === "/custom" ? <CustomOrderPage /> : null}
        {path === "/studio" ? <AboutPage /> : null}
        {path === "/contact" ? <ContactPage /> : null} */}
      </main>

      {/* <Footer />

      <CartDrawer />
      <QuickView />
      <AuthModal />
      <Toaster /> */}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
