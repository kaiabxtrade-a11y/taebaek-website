import { useRoute, Link } from "wouter";
import { productCategories, ProductModel } from "@/data/products";
import { ArrowLeft, Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:modelId");
  const modelId = params?.modelId;
  
  // Find model across all categories
  let model: ProductModel | undefined;
  let categoryName = "";
  
  for (const cat of productCategories) {
    const found = cat.models.find(m => m.id === modelId);
    if (found) {
      model = found;
      categoryName = cat.name;
      break;
    }
  }

  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleOption = (optId: string) => {
    setSelectedOptions(prev => 
      prev.includes(optId) ? prev.filter(id => id !== optId) : [...prev, optId]
    );
  };

  const calculateTotal = () => {
    if (!model) return 0;
    let total = model.basePrice;
    model.options.forEach(opt => {
      if (selectedOptions.includes(opt.id)) {
        total += opt.price;
      }
    });
    return total;
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("견적 요청이 접수되었습니다. 담당자가 곧 연락드리겠습니다.");
    setIsQuoteOpen(false);
  };

  if (!model) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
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
      <header className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 hover:bg-white/90 hover:backdrop-blur-md group">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href={`/lineup/${productCategories.find(c => c.models.some(m => m.id === model.id))?.id}`}>
              <a className="text-white group-hover:text-slate-900 transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </a>
            </Link>
            <h1 className="text-xl font-bold tracking-tight text-white group-hover:text-slate-900 transition-colors">{model.name}</h1>
          </div>
          <Button onClick={() => setIsQuoteOpen(true)} className="bg-white/20 hover:bg-slate-900 text-white backdrop-blur-sm rounded-full px-6 transition-all">
            견적 내기
          </Button>
        </div>
      </header>

      <main className="relative">
        {/* Full Screen Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/jsECvWYrUhWgEidg.jpg" 
              alt="Industrial Background" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>
          </div>

          <div className="relative z-10 h-full flex flex-col justify-between py-32 container mx-auto px-6">
            <div className="text-center text-white animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">{model.name}</h1>
              <p className="text-xl md:text-2xl font-medium opacity-90">{model.tagline}</p>
            </div>

            <div className="flex flex-col md:flex-row items-end justify-between gap-8 text-white">
              <div className="grid grid-cols-3 gap-8 md:gap-16 text-center w-full md:w-auto">
                {model.features.slice(0, 3).map((feature, idx) => (
                  <div key={idx} className="flex flex-col gap-1 animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                    <span className="text-2xl md:text-3xl font-bold">{feature.split(' ')[0]}</span>
                    <span className="text-xs md:text-sm opacity-80">{feature.split(' ').slice(1).join(' ')}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto animate-fade-in-up delay-300">
                <Button 
                  onClick={() => setIsQuoteOpen(true)} 
                  className="w-full md:w-auto bg-white text-slate-900 hover:bg-gray-100 font-bold px-12 py-6 h-auto rounded-full text-lg min-w-[200px]"
                >
                  견적 내기
                </Button>
                <Button 
                  variant="outline"
                  className="w-full md:w-auto bg-transparent border-white text-white hover:bg-white/10 font-bold px-12 py-6 h-auto rounded-full text-lg min-w-[200px]"
                >
                  상세 스펙
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Product Description */}
        <section className="py-32 bg-white text-slate-900">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">혁신적인 성능</h2>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-16">
                {model.description}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="bg-slate-50 rounded-3xl p-12 flex flex-col justify-center min-h-[400px]">
                <h3 className="text-2xl font-bold mb-4">주요 특징</h3>
                <ul className="space-y-4">
                  {model.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-700">
                      <Check className="w-5 h-5 text-slate-900" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-900 rounded-3xl p-12 flex flex-col justify-center text-white min-h-[400px]">
                <h3 className="text-2xl font-bold mb-4">기술 사양</h3>
                <div className="space-y-6">
                  <div>
                    <div className="text-sm text-slate-400 mb-1">기본 가격</div>
                    <div className="text-3xl font-bold">₩{model.basePrice.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">카테고리</div>
                    <div className="text-xl">{categoryName} Series</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">보증 기간</div>
                    <div className="text-xl">2년 / 5,000시간</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Options Section */}
        <section className="py-32 bg-slate-50">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">맞춤 옵션 구성</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {model.options.map((option) => (
                <div 
                  key={option.id}
                  onClick={() => toggleOption(option.id)}
                  className={`cursor-pointer group relative overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:shadow-xl ${
                    selectedOptions.includes(option.id) ? "ring-2 ring-slate-900" : ""
                  }`}
                >
                  <div className="aspect-video relative">
                    <img src={option.image} alt={option.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-xl font-bold mb-1">{option.name}</h3>
                      <p className="text-sm opacity-90">+ ₩{option.price.toLocaleString()}</p>
                    </div>
                    <div className={`absolute top-6 right-6 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      selectedOptions.includes(option.id) ? "bg-white text-slate-900" : "bg-black/30 text-white backdrop-blur-sm"
                    }`}>
                      {selectedOptions.includes(option.id) && <Check className="w-5 h-5" />}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-600 text-sm leading-relaxed">{option.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-32 bg-white text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-8">지금 바로 시작하세요</h2>
            <p className="text-xl text-slate-600 mb-12">
              예상 견적: <span className="text-slate-900 font-bold">₩{calculateTotal().toLocaleString()}</span>
            </p>
            <Button size="lg" onClick={() => setIsQuoteOpen(true)} className="bg-slate-900 hover:bg-slate-800 text-white text-lg px-16 py-6 h-auto rounded-full transition-all hover:scale-105">
              견적 요청하기
            </Button>
          </div>
        </section>
      </main>

      {/* Quote Dialog */}
      <Dialog open={isQuoteOpen} onOpenChange={setIsQuoteOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">견적 요청</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleQuoteSubmit} className="space-y-6 mt-4">
            <div className="bg-accent/10 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">{model.name}</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>기본 가격: ₩{model.basePrice.toLocaleString()}</li>
                {model.options.filter(o => selectedOptions.includes(o.id)).map(o => (
                  <li key={o.id} className="flex justify-between">
                    <span>+ {o.name}</span>
                    <span>₩{o.price.toLocaleString()}</span>
                  </li>
                ))}
                <li className="border-t border-border/50 pt-2 mt-2 font-bold text-foreground flex justify-between">
                  <span>총 예상 금액</span>
                  <span>₩{calculateTotal().toLocaleString()}</span>
                </li>
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">회사명</Label>
                <Input id="company" required placeholder="태백산업기계" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">담당자명</Label>
                <Input id="name" required placeholder="홍길동" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contact">연락처</Label>
              <Input id="contact" required placeholder="010-1234-5678" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input id="email" type="email" required placeholder="example@company.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">문의사항</Label>
              <Textarea id="message" placeholder="추가 요청사항이나 궁금한 점을 적어주세요." />
            </div>
            
            <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white size-lg">
              견적서 받기
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
