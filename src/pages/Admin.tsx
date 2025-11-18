import { BookOpen, Users, AlertCircle, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatsCard from "@/components/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Admin = () => {
  // Mock data
  const recentBorrows = [
    { id: 1, student: "Rajesh Kumar", book: "Operating Systems", date: "2024-12-20", status: "approved" },
    { id: 2, student: "Priya Sharma", book: "Data Structures", date: "2024-12-20", status: "pending" },
    { id: 3, student: "Arun Vijay", book: "Database Systems", date: "2024-12-19", status: "approved" },
  ];

  const overdueBooks = [
    { id: 1, student: "Kavya Menon", book: "Computer Networks", daysOverdue: 3, fine: 15 },
    { id: 2, student: "Vikram Reddy", book: "Web Technologies", daysOverdue: 5, fine: 25 },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn userType="admin" />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 space-y-8">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage library books and student activities</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-slide-up">
            <StatsCard
              title="Total Books"
              value="2,547"
              icon={BookOpen}
              gradient
            />
            <StatsCard
              title="Books Borrowed Today"
              value="12"
              icon={TrendingUp}
            />
            <StatsCard
              title="Overdue Books"
              value={overdueBooks.length}
              icon={AlertCircle}
            />
            <StatsCard
              title="Active Students"
              value="856"
              icon={Users}
            />
          </div>

          {/* Recent Borrow Requests */}
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle>Recent Borrow Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentBorrows.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 bg-secondary rounded-lg"
                  >
                    <div>
                      <p className="font-semibold">{request.student}</p>
                      <p className="text-sm text-muted-foreground">{request.book}</p>
                      <p className="text-xs text-muted-foreground">{request.date}</p>
                    </div>
                    <Badge variant={request.status === "approved" ? "default" : "outline"}>
                      {request.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Overdue Books */}
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive" />
                Overdue Books
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {overdueBooks.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg bg-destructive/5"
                  >
                    <div>
                      <p className="font-semibold">{item.student}</p>
                      <p className="text-sm text-muted-foreground">{item.book}</p>
                      <p className="text-xs text-destructive font-medium">
                        {item.daysOverdue} days overdue
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Fine</p>
                      <p className="text-lg font-bold text-destructive">₹{item.fine}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Admin;
