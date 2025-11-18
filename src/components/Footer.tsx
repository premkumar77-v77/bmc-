import { Link } from "react-router-dom";
import { Mail, Phone, Clock } from "lucide-react";
import collegeLogo from "@/assets/college-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={collegeLogo} alt="BMC Logo" className="h-10 w-10" />
              <div>
                <h3 className="font-bold text-lg">BMC Digital Library</h3>
                <p className="text-sm text-primary-foreground/80">Knowledge at Your Fingertips</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Bhakthavatsalam Memorial College's modern digital library system for seamless book management and access.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/browse" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Browse Books
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact Librarian
                </Link>
              </li>
              <li>
                <Link to="/rules" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Library Rules
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Student Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Contact Information</h3>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Mon - Sat: 8:30 AM - 5:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:library@bmc.edu.in" className="hover:text-primary-foreground transition-colors">
                  library@bmc.edu.in
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+919876543210" className="hover:text-primary-foreground transition-colors">
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} Bhakthavatsalam Memorial College. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
