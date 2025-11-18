import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, User, Building, Calendar, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const BookDetail = () => {
  const { id } = useParams();
  const [showBorrowDialog, setShowBorrowDialog] = useState(false);

  // Mock book data
  const book = {
    id: id || "1",
    title: "Operating Systems Concepts",
    author: "Abraham Silberschatz, Peter B. Galvin, Greg Gagne",
    edition: "10th Edition",
    isbn: "978-1-119-32091-3",
    publisher: "Wiley",
    category: "Computer Science",
    department: "B.Sc CS / BCA",
    year: "Year 2",
    coverImage: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600",
    available: true,
    totalCopies: 5,
    availableCopies: 3,
    summary: "Operating System Concepts, now in its tenth edition, has been revised to keep it fresh and up-to-date with contemporary examples of how operating systems function. The book provides a solid theoretical foundation for understanding operating systems.",
  };

  const borrowDate = new Date().toLocaleDateString();
  const returnDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString();

  const handleBorrow = () => {
    setShowBorrowDialog(true);
  };

  const confirmBorrow = () => {
    console.log("Book borrowed:", book.id);
    setShowBorrowDialog(false);
    // Show success toast or redirect
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Book Cover */}
            <div className="lg:col-span-1 animate-fade-in">
              <Card className="overflow-hidden">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-auto object-cover"
                />
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Availability</span>
                    <Badge variant={book.available ? "default" : "destructive"}>
                      {book.available ? "Available" : "Not Available"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Copies Available</span>
                    <span className="font-medium">{book.availableCopies} / {book.totalCopies}</span>
                  </div>
                  {book.available && (
                    <Button 
                      className="w-full btn-primary" 
                      size="lg"
                      onClick={handleBorrow}
                    >
                      <BookOpen className="mr-2 h-5 w-5" />
                      Borrow Book
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Book Details */}
            <div className="lg:col-span-2 space-y-6 animate-slide-up">
              <div>
                <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
                <p className="text-xl text-muted-foreground flex items-center gap-2">
                  <User className="h-5 w-5" />
                  {book.author}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-sm px-3 py-1">
                  {book.category}
                </Badge>
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  {book.department}
                </Badge>
                <Badge variant="outline" className="text-sm px-3 py-1">
                  {book.year}
                </Badge>
              </div>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-xl font-semibold">Book Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Edition</p>
                      <p className="font-medium">{book.edition}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">ISBN</p>
                      <p className="font-medium">{book.isbn}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Publisher</p>
                      <p className="font-medium flex items-center gap-1">
                        <Building className="h-4 w-4" />
                        {book.publisher}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium">{book.category}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-3">
                  <h2 className="text-xl font-semibold">Summary</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {book.summary}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-secondary">
                <CardContent className="p-6 space-y-3">
                  <h2 className="text-xl font-semibold">Suitable For</h2>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="text-sm px-3 py-1">{book.department}</Badge>
                    <Badge className="text-sm px-3 py-1">{book.year}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    This book is recommended for students in the mentioned departments and year.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Borrow Confirmation Dialog */}
      <Dialog open={showBorrowDialog} onOpenChange={setShowBorrowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Book Borrowing</DialogTitle>
            <DialogDescription>
              Please review the borrowing details before confirming
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Book Title</span>
              <span className="text-sm text-muted-foreground">{book.title}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Borrow Date
              </span>
              <span className="text-sm text-muted-foreground">{borrowDate}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Return Date
              </span>
              <span className="text-sm font-medium text-primary">{returnDate}</span>
            </div>
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
              <p className="text-xs text-warning-foreground">
                <strong>Late Fine:</strong> ₹5 per day will be charged for late returns
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBorrowDialog(false)}>
              Cancel
            </Button>
            <Button className="btn-primary" onClick={confirmBorrow}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Confirm Borrow
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default BookDetail;
