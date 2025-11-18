import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, LogIn, Users, Phone, Search, BookMarked } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import AnnouncementBar from "@/components/AnnouncementBar";
import heroImage from "@/assets/hero-library.jpg";

const Index = () => {
  const handleSearch = (query: string) => {
    console.log("Searching for:", query);
    // Search logic here
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <AnnouncementBar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="Library" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/70" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Bhakthavatsalam Memorial College
            </h1>
            <p className="text-2xl md:text-3xl font-light">
              Digital Library Portal
            </p>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto">
              Access, borrow, and manage books anytime, anywhere
            </p>
            
            <div className="mt-12">
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Quick Access</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <Link to="/browse">
                <div className="card-hover bg-card p-8 rounded-xl text-center space-y-4 group cursor-pointer">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Browse Books</h3>
                  <p className="text-sm text-muted-foreground">
                    Explore our vast collection
                  </p>
                </div>
              </Link>

              <Link to="/login">
                <div className="card-hover bg-card p-8 rounded-xl text-center space-y-4 group cursor-pointer">
                  <div className="mx-auto w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <LogIn className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="text-xl font-semibold">Login</h3>
                  <p className="text-sm text-muted-foreground">
                    Access your account
                  </p>
                </div>
              </Link>

              <Link to="/dashboard">
                <div className="card-hover bg-card p-8 rounded-xl text-center space-y-4 group cursor-pointer">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Student Portal</h3>
                  <p className="text-sm text-muted-foreground">
                    Manage your books
                  </p>
                </div>
              </Link>

              <Link to="/contact">
                <div className="card-hover bg-card p-8 rounded-xl text-center space-y-4 group cursor-pointer">
                  <div className="mx-auto w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Phone className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="text-xl font-semibold">Contact Librarian</h3>
                  <p className="text-sm text-muted-foreground">
                    Get help & support
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Digital Library?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center space-y-4 animate-slide-up">
                <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                  <Search className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Easy Search</h3>
                <p className="text-muted-foreground">
                  Find books instantly by title, author, ISBN, or category
                </p>
              </div>

              <div className="text-center space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <div className="mx-auto w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center">
                  <BookMarked className="h-10 w-10 text-gold" />
                </div>
                <h3 className="text-xl font-semibold">24/7 Access</h3>
                <p className="text-muted-foreground">
                  Browse and reserve books anytime from anywhere
                </p>
              </div>

              <div className="text-center space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Student Focused</h3>
                <p className="text-muted-foreground">
                  Personalized recommendations based on your department
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 gradient-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Join thousands of students already using our digital library
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="btn-gold text-lg px-8">
                  Create Account
                </Button>
              </Link>
              <Link to="/browse">
                <Button size="lg" variant="outline" className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                  Browse Books
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
