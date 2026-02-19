import { useRoute, Link } from "wouter";
import { productCategories } from "@/data/products";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function Lineup() {
  const [match, params] = useRoute("/lineup/:categoryId");
  const categoryId = params?.categoryId;
  const category = productCategories.find((c) => c.id === categoryId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Category Not Found</h1>
          <Link href="/">
            <Button>Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <a className="text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </a>
            </Link>
            <h1 className="text-xl font-bold tracking-tight">{category.name} Lineup</h1>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-20 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            {category.englishName} Series
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {category.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {category.models.map((model) => (
            <Link key={model.id} href={`/product/${model.id}`}>
              <a className="group block bg-card hover:bg-accent/5 transition-all duration-300 rounded-3xl overflow-hidden border border-border/40 hover:border-secondary/50 hover:shadow-lg hover:shadow-secondary/10">
                <div className="p-8 text-center">
                  <p className="text-secondary font-semibold mb-2 text-sm tracking-wider uppercase">New</p>
                  <h3 className="text-3xl font-bold mb-2 group-hover:text-secondary transition-colors">
                    {model.name}
                  </h3>
                  <p className="text-muted-foreground mb-6">{model.tagline}</p>
                  <div className="aspect-square relative mb-8 flex items-center justify-center bg-gradient-to-b from-transparent to-black/5 rounded-2xl overflow-hidden">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm font-medium text-primary group-hover:text-secondary transition-colors">
                    더 알아보기 <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
