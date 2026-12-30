import AboutPage from "./components/aboutPage";
import ContactPage from "./components/contactPage";
import CustomOrderPage from "./components/customOrders";
import Footer from "./components/footer";
import Header from "./components/header";
import HomePage from "./components/homePage";
import { AuthModal, Toaster,CartDrawer, QuickView } from "./components/overlays";
import ShopPage from "./components/shopPage";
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
        {path === "/shop" ? <ShopPage /> : null}
        {path === "/custom" ? <CustomOrderPage /> : null}
        {path === "/studio" ? <AboutPage /> : null}
        {path === "/contact" ? <ContactPage /> : null}
      </main>

      <Footer />

      <CartDrawer />
      <QuickView />
      <AuthModal />
      <Toaster />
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
