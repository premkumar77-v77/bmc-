import { BookOpen, Calendar, AlertCircle, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatsCard from "@/components/StatsCard";
import BookCard from "@/components/BookCard";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Dashboard = () => {
  // Mock data
  const borrowedBooks = [
    {
      id: "1",
      title: "Operating Systems",
      author: "Abraham Silberschatz",
      dueDate: "2024-12-25",
      daysLeft: 5,
    },
    {
      id: "2",
      title: "Data Structures Using C",
      author: "Reema Thareja",
      dueDate: "2024-12-28",
      daysLeft: 8,
    },
  ];

  const recommendedBooks = [
    {
      id: "3",
      title: "Database Management Systems",
      author: "Raghu Ramakrishnan",
      category: "Computer Science",
      department: "B.Sc CS",
      available: true,
    },
    {
      id: "4",
      title: "Computer Networks",
      author: "Andrew S. Tanenbaum",
      category: "Computer Science",
      department: "B.Sc CS",
      available: true,
    },
    {
      id: "5",
      title: "Software Engineering",
      author: "Ian Sommerville",
      category: "Computer Science",
      department: "B.Sc CS",
      available: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn userType="student" />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 space-y-8">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold">Welcome back, Student!</h1>
            <p className="text-muted-foreground">B.Sc Computer Science - Year 2, Section A</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
            <StatsCard
              title="Books Borrowed"
              value={borrowedBooks.length}
              icon={BookOpen}
              description="Currently in possession"
              gradient
            />
            <StatsCard
              title="Due Soon"
              value="1"
              icon={Calendar}
              description="Return within 5 days"
            />
            <StatsCard
              title="Total Read"
              value="12"
              icon={Star}
              description="This semester"
            />
          </div>

          {/* Alerts */}
          {borrowedBooks.some(book => book.daysLeft <= 7) && (
            <Alert className="border-warning bg-warning/10 animate-fade-in">
              <AlertCircle className="h-4 w-4 text-warning" />
              <AlertDescription className="text-warning-foreground">
                You have books due within 7 days. Please return them on time to avoid late fees (₹5/day).
              </AlertDescription>
            </Alert>
          )}

          {/* Borrowed Books */}
          <section className="space-y-4 animate-slide-up">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Borrowed Books</h2>
              <a href="/my-books" className="text-primary hover:underline">
                View All
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {borrowedBooks.map((book) => (
                <div
                  key={book.id}
                  className="bg-card p-6 rounded-lg border border-border flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{book.title}</h3>
                    <p className="text-sm text-muted-foreground">by {book.author}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Due Date</p>
                      <p className="font-medium">{book.dueDate}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Days Left</p>
                      <p className={`font-bold text-lg ${book.daysLeft <= 5 ? 'text-destructive' : 'text-success'}`}>
                        {book.daysLeft}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recommended Books */}
          <section className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Recommended for You</h2>
                <p className="text-sm text-muted-foreground">Based on your department: B.Sc Computer Science</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedBooks.map((book) => (
                <BookCard key={book.id} {...book} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
