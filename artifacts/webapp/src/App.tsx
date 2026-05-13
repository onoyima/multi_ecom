import { useState } from "react";
import { ShoppingBag, Search, Menu, X, ChevronDown, LogOut, Settings, Package, Wallet as WalletIcon, Heart, MessageCircle, Gift, Tag, HelpCircle, Bell, User, Store, BarChart3, TrendingUp } from "lucide-react";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { CartProvider, useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Toaster } from "@/components/ui/sonner";
import { Landing } from "@/pages/Landing";
import { Login } from "@/pages/Login";
import { Marketplace } from "@/pages/Marketplace";
import { ProductDetail } from "@/pages/ProductDetail";
import { Cart } from "@/pages/Cart";
import { VendorDashboard } from "@/pages/VendorDashboard";
import { AdminDashboard } from "@/pages/AdminDashboard";
import { Wallet } from "@/pages/Wallet";
import { Orders } from "@/pages/Orders";
import { AiChat } from "@/pages/AiChat";
import { Dropshipping } from "@/pages/Dropshipping";
import { AddProduct } from "@/pages/AddProduct";
import { SellerEarnings } from "@/pages/SellerEarnings";
import { FraudDetection } from "@/pages/FraudDetection";
import { CommissionManagement } from "@/pages/CommissionManagement";
import { Escrow } from "@/pages/Escrow";
import { Payouts } from "@/pages/Payouts";
import { VendorOrders } from "@/pages/VendorOrders";
import { Notifications } from "@/pages/Notifications";
import { Help } from "@/pages/Help";
import { Coupons } from "@/pages/Coupons";
import { Wishlist } from "@/pages/Wishlist";

type Page =
  | { name: "landing" } | { name: "login" } | { name: "register" }
  | { name: "marketplace" } | { name: "product"; id: string }
  | { name: "cart" } | { name: "vendor" } | { name: "admin" }
  | { name: "wallet" } | { name: "orders" }
  | { name: "ai-chat" } | { name: "notifications" } | { name: "help" }
  | { name: "coupons" } | { name: "wishlist" }
  | { name: "dropshipping" } | { name: "add-product" }
  | { name: "earnings" } | { name: "fraud" }
  | { name: "commissions" } | { name: "escrow" }
  | { name: "payouts" } | { name: "vendor-orders" };

function AppContent() {
  const [page, setPage] = useState<Page>(() => {
    try {
      const stored = localStorage.getItem("auth_user");
      if (stored) {
        const u = JSON.parse(stored);
        if (u.role === "admin") return { name: "admin" };
        if (u.role === "vendor") return { name: "vendor" };
      }
    } catch {}
    return { name: "marketplace" };
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  const navigate = (path: string) => {
    if (path === "/login" || path === "/register") {
      const currentPath = page.name === "product" ? `/product/${page.id}` : `/${page.name}`;
      sessionStorage.setItem("login_return_to", currentPath);
    }
    setMobileMenuOpen(false); setUserMenuOpen(false);
    if (path === "/" || path === "/marketplace") setPage({ name: "marketplace" });
    else if (path === "/landing") setPage({ name: "landing" });
    else if (path === "/login") setPage({ name: "login" });
    else if (path === "/register") setPage({ name: "register" });
    else if (path === "/cart") setPage({ name: "cart" });
    else if (path === "/vendor") setPage({ name: "vendor" });
    else if (path === "/admin") setPage({ name: "admin" });
    else if (path === "/wallet") setPage({ name: "wallet" });
    else if (path === "/orders") setPage({ name: "orders" });
    else if (path === "/ai-chat") setPage({ name: "ai-chat" });
    else if (path === "/notifications") setPage({ name: "notifications" });
    else if (path === "/help") setPage({ name: "help" });
    else if (path === "/coupons") setPage({ name: "coupons" });
    else if (path === "/wishlist") setPage({ name: "wishlist" });
    else if (path === "/dropshipping") setPage({ name: "dropshipping" });
    else if (path === "/add-product") setPage({ name: "add-product" });
    else if (path === "/earnings") setPage({ name: "earnings" });
    else if (path === "/fraud") setPage({ name: "fraud" });
    else if (path === "/commissions") setPage({ name: "commissions" });
    else if (path === "/escrow") setPage({ name: "escrow" });
    else if (path === "/payouts") setPage({ name: "payouts" });
    else if (path === "/vendor-orders") setPage({ name: "vendor-orders" });
    else if (path.startsWith("/product/")) setPage({ name: "product", id: path.replace("/product/", "") });
  };

  const renderPage = () => {
    switch (page.name) {
      case "landing": return <Landing onNavigate={navigate} />;
      case "login": return <Login onNavigate={navigate} isRegister={false} />;
      case "register": return <Login onNavigate={navigate} isRegister={true} />;
      case "marketplace": return <Marketplace onNavigate={navigate} searchQuery={searchQuery} onSearchChange={setSearchQuery} />;
      case "product": return <ProductDetail id={page.id} onNavigate={navigate} />;
      case "cart": return <Cart onNavigate={navigate} />;
      case "vendor": return <VendorDashboard onNavigate={navigate} />;
      case "admin": return <AdminDashboard onNavigate={navigate} />;
      case "wallet": return <Wallet onNavigate={navigate} />;
      case "orders": return <Orders onNavigate={navigate} />;
      case "ai-chat": return <AiChat onNavigate={navigate} />;
      case "notifications": return <Notifications onNavigate={navigate} />;
      case "help": return <Help onNavigate={navigate} />;
      case "coupons": return <Coupons onNavigate={navigate} />;
      case "wishlist": return <Wishlist onNavigate={navigate} />;
      case "dropshipping": return <Dropshipping onNavigate={navigate} />;
      case "add-product": return <AddProduct onNavigate={navigate} />;
      case "earnings": return <SellerEarnings onNavigate={navigate} />;
      case "fraud": return <FraudDetection onNavigate={navigate} />;
      case "commissions": return <CommissionManagement onNavigate={navigate} />;
      case "escrow": return <Escrow onNavigate={navigate} />;
      case "payouts": return <Payouts onNavigate={navigate} />;
      case "vendor-orders": return <VendorOrders onNavigate={navigate} />;
    }
  };

  const isActive = (name: string) => page.name === name;

  const allNav = [
    { label: "Marketplace", icon: ShoppingBag, path: "/marketplace", key: "marketplace" },
    { label: "AI Chat", icon: MessageCircle, path: "/ai-chat", key: "ai-chat" },
    { label: "Orders", icon: Package, path: "/orders", key: "orders" },
    { label: "Wallet", icon: WalletIcon, path: "/wallet", key: "wallet" },
    { label: "Wishlist", icon: Heart, path: "/wishlist", key: "wishlist" },
    { label: "Coupons", icon: Tag, path: "/coupons", key: "coupons" },
  ];

  const vendorNav = [
    { label: "Vendor Dashboard", icon: Store, path: "/vendor", key: "vendor" },
  ];

  const adminNav = [
    { label: "Admin Dashboard", icon: BarChart3, path: "/admin", key: "admin" },
  ];

  const isDashboard = page.name === "admin" || page.name === "vendor";

  return (
    <div className="min-h-screen bg-background">
      {!isDashboard && (
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            <div className="flex items-center gap-3">
              <button className="lg:hidden p-2 rounded-md hover:bg-muted" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <div className="flex items-center gap-2 cursor-pointer flex-shrink-0" onClick={() => navigate("/marketplace")}>
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] flex items-center justify-center shadow-sm">
                  <ShoppingBag size={16} className="text-white" />
                </div>
                <span className="font-bold text-xl">ShopDrop</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
              {allNav.map((item) => (
                <button key={item.key} onClick={() => navigate(item.path)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive(item.key) ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}>
                  <span className="hidden xl:inline">{item.label}</span>
                  <span className="xl:hidden">{item.icon && <item.icon size={16} />}</span>
                </button>
              ))}
              {isAuthenticated && user?.role === "vendor" && vendorNav.map((item) => (
                <button key={item.key} onClick={() => navigate(item.path)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.key) ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}>
                  {item.label}
                </button>
              ))}
              {isAuthenticated && user?.role === "admin" && adminNav.map((item) => (
                <button key={item.key} onClick={() => navigate(item.path)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.key) ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}>
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <div className="relative hidden md:block max-w-[200px] xl:max-w-xs">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  className="pl-9 h-9 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && navigate("/marketplace")}
                />
              </div>

              <button onClick={() => navigate("/notifications")} className="relative p-2 rounded-md hover:bg-muted">
                <Bell size={18} className="text-muted-foreground" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
              </button>

              <button onClick={() => navigate("/cart")} className="relative p-2 rounded-md hover:bg-muted">
                <ShoppingBag size={18} className="text-muted-foreground" />
                {totalItems > 0 && <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs">{totalItems}</Badge>}
              </button>

              {!isAuthenticated ? (
                <div className="hidden sm:flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>Sign In</Button>
                  <Button size="sm" onClick={() => navigate("/register")} className="bg-accent hover:bg-accent/90 text-white">Get Started</Button>
                </div>
              ) : (
                <div className="relative">
                  <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
                        {user.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <ChevronDown size={14} className="text-muted-foreground hidden lg:block" />
                  </button>
                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                      <div className="absolute right-0 top-full mt-1 w-56 bg-card border border-border rounded-xl shadow-lg z-50 py-1">
                        <div className="px-3 py-2 border-b border-border">
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                        </div>
                        <button onClick={() => navigate("/orders")} className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted"><Package size={16} /> My Orders</button>
                        <button onClick={() => navigate("/wishlist")} className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted"><Heart size={16} /> Wishlist</button>
                        <button onClick={() => navigate("/wallet")} className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted"><WalletIcon size={16} /> Wallet</button>
                        <button onClick={() => navigate("/coupons")} className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted"><Tag size={16} /> Coupons</button>
                        {user.role === "vendor" && <button onClick={() => navigate("/vendor")} className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted"><Store size={16} /> Vendor Dashboard</button>}
                        {user.role === "admin" && <button onClick={() => navigate("/admin")} className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted"><BarChart3 size={16} /> Admin Dashboard</button>}
                        <div className="border-t border-border mt-1 pt-1">
                          <button onClick={() => navigate("/help")} className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted"><HelpCircle size={16} /> Help Center</button>
                          <button onClick={() => { logout(); navigate("/marketplace"); }} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-destructive hover:bg-muted"><LogOut size={16} /> Sign Out</button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-border py-3 space-y-1 max-h-[80vh] overflow-y-auto">
              {allNav.map((item) => (
                <button key={item.key} onClick={() => navigate(item.path)}
                  className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive(item.key) ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted"
                  }`}>
                  <item.icon size={16} />
                  {item.label}
                </button>
              ))}
              {isAuthenticated && user?.role === "vendor" && vendorNav.map((item) => (
                <button key={item.key} onClick={() => navigate(item.path)}
                  className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-muted">
                  <item.icon size={16} /> {item.label}
                </button>
              ))}
              {isAuthenticated && user?.role === "admin" && adminNav.map((item) => (
                <button key={item.key} onClick={() => navigate(item.path)}
                  className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-muted">
                  <item.icon size={16} /> {item.label}
                </button>
              ))}
              {!isAuthenticated && (
                <div className="flex gap-2 px-3 pt-2 border-t border-border mt-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate("/login")}>Sign In</Button>
                  <Button size="sm" className="flex-1 bg-accent text-white" onClick={() => navigate("/register")}>Get Started</Button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>
      )}

      <main>{renderPage()}</main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
        <Toaster />
      </CartProvider>
    </AuthProvider>
  );
}
