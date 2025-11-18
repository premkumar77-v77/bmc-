import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import BookCard from "@/components/BookCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Browse = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: "All Books" },
    { id: "cs", name: "Computer Science" },
    { id: "commerce", name: "Commerce" },
    { id: "bba", name: "Business Administration" },
    { id: "math", name: "Mathematics" },
    { id: "science", name: "Physics & Chemistry" },
    { id: "competitive", name: "Competitive Exams" },
    { id: "novels", name: "Novels & Literature" },
  ];

  // Mock books data
  const books = [
    {
      id: "1",
      title: "Operating Systems",
      author: "Abraham Silberschatz",
      category: "Computer Science",
      department: "B.Sc CS",
      available: true,
    },
    {
      id: "2",
      title: "Data Structures Using C",
      author: "Reema Thareja",
      category: "Computer Science",
      department: "B.Sc CS / BCA",
      available: true,
    },
    {
      id: "3",
      title: "Financial Accounting",
      author: "T.S. Grewal",
      category: "Commerce",
      department: "B.Com",
      available: false,
    },
    {
      id: "4",
      title: "Principles of Management",
      author: "P.C. Tripathi",
      category: "Business Administration",
      department: "BBA",
      available: true,
    },
    {
      id: "5",
      title: "Linear Algebra",
      author: "Gilbert Strang",
      category: "Mathematics",
      department: "B.Sc Maths",
      available: true,
    },
    {
      id: "6",
      title: "Concepts of Physics",
      author: "H.C. Verma",
      category: "Physics",
      department: "B.Sc Physics",
      available: true,
    },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log("Searching for:", query);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isLoggedIn />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 space-y-8">
          {/* Header */}
          <div className="text-center space-y-4 animate-fade-in">
            <h1 className="text-4xl font-bold">Browse Books</h1>
            <p className="text-muted-foreground text-lg">
              Explore our extensive collection across all departments
            </p>
          </div>

          {/* Search Bar */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <SearchBar onSearch={handleSearch} />
          </div>

          {/* Categories Tabs */}
          <div className="animate-slide-up">
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="flex flex-wrap h-auto gap-2 bg-secondary p-2">
                {categories.map((category) => (
                  <TabsTrigger 
                    key={category.id} 
                    value={category.id}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {categories.map((category) => (
                <TabsContent key={category.id} value={category.id} className="mt-6">
                  <div className="mb-4">
                    <h2 className="text-2xl font-semibold">{category.name}</h2>
                    <p className="text-muted-foreground">{books.length} books available</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {books.map((book) => (
                      <BookCard key={book.id} {...book} />
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Browse;
