import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 max-w-4xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-4 animate-fade-in">
            <h1 className="text-4xl font-bold">Contact Librarian</h1>
            <p className="text-muted-foreground text-lg">
              Get in touch with our library staff for any assistance
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up">
            <Card className="card-hover">
              <CardContent className="p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Email</h3>
                  <a 
                    href="mailto:library@bmc.edu.in" 
                    className="text-primary hover:underline"
                  >
                    library@bmc.edu.in
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center">
                  <Phone className="h-8 w-8 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Phone</h3>
                  <a 
                    href="tel:+919876543210" 
                    className="text-primary hover:underline"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Library Information */}
          <Card className="animate-slide-up">
            <CardContent className="p-8 space-y-6">
              <h2 className="text-2xl font-bold text-center mb-6">Library Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Library Timings</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>Monday - Friday: 8:30 AM - 5:00 PM</p>
                      <p>Saturday: 9:00 AM - 1:00 PM</p>
                      <p>Sunday & Holidays: Closed</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Location</h3>
                    <p className="text-sm text-muted-foreground">
                      Central Library Building<br />
                      Bhakthavatsalam Memorial College Campus<br />
                      College Main Road, Tamil Nadu
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Librarian Staff */}
          <Card className="animate-slide-up">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-center mb-6">Library Staff</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-center p-6 bg-secondary rounded-lg">
                  <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-primary">SK</span>
                  </div>
                  <h3 className="font-semibold text-lg">Dr. Suresh Kumar</h3>
                  <p className="text-sm text-muted-foreground mb-2">Chief Librarian</p>
                  <p className="text-xs text-muted-foreground">
                    Available: Mon - Fri, 9:00 AM - 4:00 PM
                  </p>
                </div>

                <div className="text-center p-6 bg-secondary rounded-lg">
                  <div className="mx-auto w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-gold">PR</span>
                  </div>
                  <h3 className="font-semibold text-lg">Ms. Priya Rajan</h3>
                  <p className="text-sm text-muted-foreground mb-2">Assistant Librarian</p>
                  <p className="text-xs text-muted-foreground">
                    Available: Mon - Sat, 8:30 AM - 5:00 PM
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="animate-slide-up">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-center mb-6">Common Questions</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-1">How many books can I borrow?</h3>
                  <p className="text-sm text-muted-foreground">
                    Students can borrow up to 3 books at a time for a period of 14 days.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-1">What is the late fine?</h3>
                  <p className="text-sm text-muted-foreground">
                    A fine of ₹5 per day is charged for late returns.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-1">Can I renew books?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes, you can renew books once if no one else has requested them.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-1">How do I request a book?</h3>
                  <p className="text-sm text-muted-foreground">
                    Contact the library staff via email or phone to request books not in our collection.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
