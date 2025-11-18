import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, LogIn, User, LogOut, LayoutDashboard } from "lucide-react";
import collegeLogo from "@/assets/college-logo.png";

interface NavbarProps {
  isLoggedIn?: boolean;
  userType?: "student" | "admin";
}

const Navbar = ({ isLoggedIn = false, userType = "student" }: NavbarProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Logout logic here
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <Link to="/" className="flex items-center gap-3 group">
            <img src={collegeLogo} alt="BMC Logo" className="h-12 w-12 transition-transform group-hover:scale-110" />
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-primary leading-tight">
                Bhakthavatsalam Memorial College
              </h1>
              <p className="text-xs text-muted-foreground">Digital Library Portal</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-3">
            <Link to="/browse">
              <Button variant="ghost" className="hidden md:flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Browse Books
              </Button>
            </Link>

            {isLoggedIn ? (
              <>
                <Link to={userType === "admin" ? "/admin" : "/dashboard"}>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <LayoutDashboard className="h-4 w-4" />
                    <span className="hidden md:inline">Dashboard</span>
                  </Button>
                </Link>
                <Link to="/profile">
                  <Button variant="ghost" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="hidden md:inline">Profile</span>
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  onClick={handleLogout}
                  className="flex items-center gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden md:inline">Logout</span>
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" className="flex items-center gap-2">
                    <LogIn className="h-4 w-4" />
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button className="btn-primary flex items-center gap-2">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
