import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, RotateCcw, CheckCircle } from "lucide-react";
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

const MyBooks = () => {
  const [showReturnDialog, setShowReturnDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any>(null);

  // Mock borrowed books data
  const borrowedBooks = [
    {
      id: "1",
      title: "Operating Systems",
      author: "Abraham Silberschatz",
      borrowDate: "2024-12-10",
      dueDate: "2024-12-25",
      daysLeft: 5,
      canRenew: true,
    },
    {
      id: "2",
      title: "Data Structures Using C",
      author: "Reema Thareja",
      borrowDate: "2024-12-08",
      dueDate: "2024-12-28",
      daysLeft: 8,
      canRenew: true,
    },
    {
      id: "3",
      title: "Database Management Systems",
      author: "Raghu Ramakrishnan",
      borrowDate: "2024-11-25",
      dueDate: "2024-12-18",
      daysLeft: -2, // Overdue
      canRenew: false,
    },
  ];

  const handleReturn = (book: any) => {
    setSelectedBook(book);
    setShowReturnDialog(true);
  };

  const confirmReturn = () => {
    console.log("Returning book:", selectedBook.id);
    setShowReturnDialog(false);
    setSelectedBook(null);
  };

  const handleRenew = (bookId: string) => {
    console.log("Renewing book:", bookId);
  };

  const calculateFine = (daysOverdue: number) => {
    return daysOverdue > 0 ? 0 : Math.abs(daysOverdue) * 5;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 space-y-8">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">My Borrowed Books</h1>
            <p className="text-muted-foreground text-lg">
              Manage your borrowed books and due dates
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-3xl font-bold text-primary">{borrowedBooks.length}</p>
                <p className="text-sm text-muted-foreground">Total Borrowed</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-3xl font-bold text-warning">
                  {borrowedBooks.filter(b => b.daysLeft <= 5 && b.daysLeft >= 0).length}
                </p>
                <p className="text-sm text-muted-foreground">Due Soon</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-3xl font-bold text-destructive">
                  {borrowedBooks.filter(b => b.daysLeft < 0).length}
                </p>
                <p className="text-sm text-muted-foreground">Overdue</p>
              </CardContent>
            </Card>
          </div>

          {/* Books List */}
          <div className="space-y-4 animate-slide-up">
            {borrowedBooks.map((book) => {
              const isOverdue = book.daysLeft < 0;
              const fine = calculateFine(book.daysLeft);

              return (
                <Card key={book.id} className={`${isOverdue ? 'border-destructive' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Book Info */}
                      <div className="flex-1 space-y-3">
                        <div>
                          <h3 className="text-xl font-semibold">{book.title}</h3>
                          <p className="text-muted-foreground">by {book.author}</p>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Borrowed:</span>
                            <span className="font-medium">{book.borrowDate}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Due:</span>
                            <span className={`font-medium ${isOverdue ? 'text-destructive' : ''}`}>
                              {book.dueDate}
                            </span>
                          </div>
                        </div>

                        {isOverdue && fine > 0 && (
                          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                            <p className="text-sm text-destructive font-medium">
                              Late Fine: ₹{fine} ({Math.abs(book.daysLeft)} days overdue)
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Status & Actions */}
                      <div className="flex flex-col items-end justify-between gap-4">
                        <div className="text-right">
                          <Badge 
                            variant={isOverdue ? "destructive" : book.daysLeft <= 5 ? "outline" : "default"}
                            className="mb-2"
                          >
                            {isOverdue 
                              ? `${Math.abs(book.daysLeft)} days overdue` 
                              : `${book.daysLeft} days left`
                            }
                          </Badge>
                          <p className="text-2xl font-bold">
                            {isOverdue ? (
                              <span className="text-destructive">{Math.abs(book.daysLeft)}</span>
                            ) : (
                              <span className={book.daysLeft <= 5 ? 'text-warning' : 'text-success'}>
                                {book.daysLeft}
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {isOverdue ? 'Days Overdue' : 'Days Left'}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            onClick={() => handleReturn(book)}
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Return
                          </Button>
                          {book.canRenew && !isOverdue && (
                            <Button
                              variant="secondary"
                              onClick={() => handleRenew(book.id)}
                            >
                              <RotateCcw className="mr-2 h-4 w-4" />
                              Renew
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>

      {/* Return Confirmation Dialog */}
      <Dialog open={showReturnDialog} onOpenChange={setShowReturnDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Return Book</DialogTitle>
            <DialogDescription>
              Are you sure you want to return this book?
            </DialogDescription>
          </DialogHeader>

          {selectedBook && (
            <div className="space-y-4 py-4">
              <div>
                <p className="font-semibold">{selectedBook.title}</p>
                <p className="text-sm text-muted-foreground">by {selectedBook.author}</p>
              </div>

              {selectedBook.daysLeft < 0 && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                  <p className="text-sm text-destructive font-medium">
                    Late Fine: ₹{calculateFine(selectedBook.daysLeft)}
                  </p>
                  <p className="text-xs text-destructive/80 mt-1">
                    Please pay the fine at the library counter
                  </p>
                </div>
              )}

              <div className="bg-success/10 border border-success/20 rounded-lg p-3">
                <p className="text-sm text-success-foreground">
                  Return this book at the library counter during working hours
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReturnDialog(false)}>
              Cancel
            </Button>
            <Button className="btn-primary" onClick={confirmReturn}>
              Confirm Return
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default MyBooks;
