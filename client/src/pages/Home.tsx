import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ChevronRight, Menu, Phone, MessageCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { productCategories } from "@/data/products";
import { toast } from 'sonner';
import { trpc } from "@/lib/trpc";

function InquiryForm() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const submitInquiry = trpc.inquiry.submit.useMutation({
    onSuccess: () => {
      toast.success('견적 문의가 성공적으로 전송되었습니다!');
    },
    onError: (error) => {
      console.error('Failed to submit inquiry:', error);
      toast.error('견적 문의 전송에 실패했습니다. 다시 시도해 주세요.');
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (submitInquiry.isPending) return;
    
    const formData = new FormData(e.currentTarget);
    
    const company = formData.get('company') as string;
    const contact = formData.get('contact') as string;
    const categoryId = formData.get('category') as string;
    const categoryName = productCategories.find(c => c.id === categoryId)?.name || '선택 안함';
    const targetType = formData.get('targetType') as string;
    const size = formData.get('size') as string;
    const filmWidth = formData.get('filmWidth') as string;
    const options = formData.getAll('options') as string[];
    const entranceWidth = formData.get('entranceWidth') as string;
    const message = formData.get('message') as string;

    await submitInquiry.mutateAsync({
      company,
      contact,
      category: categoryName,
      targetType,
      size,
      filmWidth,
      options,
      entranceWidth,
      message,
    });
    
    e.currentTarget.reset();
    setSelectedCategory('');
  };
  
  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">회사명</label>
          <input name="company" type="text" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="회사명" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">연락처</label>
          <input name="contact" type="tel" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="010-0000-0000" required />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">관심 설비 (카테고리)</label>
        <select 
          name="category"
          className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors appearance-none"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="" className="bg-slate-900 text-slate-400">카테고리를 선택해주세요</option>
          {productCategories.map(cat => (
            <option key={cat.id} value={cat.id} className="bg-slate-900">{cat.name}</option>
          ))}
        </select>
      </div>

      {selectedCategory && selectedCategory !== "horizontal" && (
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">포장 대상</label>
          <div className="flex gap-4">
            {["액상", "분말", "알갱이"].map(type => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="targetType" value={type} className="accent-secondary" />
                <span className="text-slate-300">{type}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {selectedCategory && selectedCategory !== "rotary" && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">포장 크기 (가로*세로)</label>
            <input name="size" type="text" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="예: 100*200" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">롤필름 폭</label>
            <input name="filmWidth" type="text" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="예: 300mm" />
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">추가 옵션</label>
        <div className="grid grid-cols-2 gap-2">
          {["날인기(먹지)", "날인기(잉크)", "날인기(레이저)", "아이마커", "외판재질 변경", "배출컨베이어(1M)", "배출컨베이어(2M)"].map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="options" value={opt} className="accent-secondary" />
              <span className="text-slate-300 text-sm">{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">현장 설치 입구 폭 (cm)</label>
        <input name="entranceWidth" type="number" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors" placeholder="예: 120" />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">기타 문의(요청) 사항</label>
        <textarea name="message" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-secondary transition-colors h-24 resize-none" placeholder="추가적인 요구사항을 적어주세요"></textarea>
      </div>

      <button 
        type="submit" 
        disabled={submitInquiry.isPending}
        className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-12 rounded-lg text-lg mt-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitInquiry.isPending ? '전송 중...' : '무료 견적 신청하기'}
      </button>
    </form>
  );
}

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={scrollContainerRef} className="min-h-screen flex flex-col font-sans text-slate-900 selection:bg-secondary selection:text-white relative">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-white/90 backdrop-blur-md border-b border-slate-100 py-4" : "bg-transparent py-6"}`}>
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/CdufIfgtNwiNhfjH.png" 
              alt="태백산업기계" 
              className={`h-12 w-auto transition-all duration-300 ${isScrolled ? "" : "brightness-0 invert"}`} 
            />
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <nav className={`flex gap-6 text-sm font-medium ${isScrolled ? "text-slate-600" : "text-white/80"}`}>
              <Link href="/lineup/rotary" className="hover:text-secondary transition-colors">로터리</Link>
              <Link href="/lineup/vertical" className="hover:text-secondary transition-colors">수직</Link>
              <Link href="/lineup/horizontal" className="hover:text-secondary transition-colors">수평</Link>
              <Link href="/lineup/others" className="hover:text-secondary transition-colors">기타</Link>
              <a href="#contact" className="hover:text-secondary transition-colors">문의하기</a>
            </nav>
            <div className="w-px h-4 bg-current opacity-20"></div>
            <a href="tel:010-XXXX-XXXX" className={`flex items-center gap-2 font-bold ${isScrolled ? "text-slate-900" : "text-white"} hover:text-secondary transition-colors`}>
              <span style={{display: 'none'}}>010-XXXX-XXXX</span>
            </a>
            <Button 
              className="bg-secondary hover:bg-secondary/90 text-white font-bold rounded-full px-6 h-9 text-sm transition-transform hover:-translate-y-0.5"
            >
              상담 신청
            </Button>
          </div>
          
          <button className="md:hidden text-primary">
            <Menu className={`w-8 h-8 ${isScrolled ? "text-slate-900" : "text-white"}`} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/nadDgFdWJUkXeyAt.jpg" 
            alt="Factory" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight animate-fade-in-up">
            Industrial Trust
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed font-light animate-fade-in-up delay-200">
            중국 설비 도입의 리스크를 완벽하게 제거합니다.<br/>
            가장 안전한 산업기계 인프라 파트너, 태백산업기계
          </p>
          <div className="animate-fade-in-up delay-300">
            <Button 
              onClick={() => document.getElementById('rotary')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-transparent border border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full backdrop-blur-sm transition-all hover:border-white"
            >
              제품 살펴보기
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronRight className="w-4 h-4 rotate-90" />
        </div>
      </section>

      {/* Product Sections */}
      <div className="space-y-0">
        {/* Rotary Section */}
        <section id="rotary" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/LlyVPIscDZPMEtWR.jpg" 
              alt="Rotary System" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-6">
            <div className="max-w-3xl">
              <span className="text-secondary font-bold tracking-wider uppercase mb-4 block">Product 01</span>
              <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
                Rotary Packaging<br/>System
              </h2>
              <p className="text-2xl text-white mb-6 font-medium">정밀한 회전 제어 시스템</p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl">
                소형부터 대형까지, 분말에서 액상까지. 다양한 제품을 완벽하게 포장하는 로터리 솔루션입니다.
              </p>
              
              <div className="flex flex-wrap gap-3 mb-10">
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">최대 40bags/min</span>
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">다양한 포장 규격</span>
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">내용물 구분 없음</span>
              </div>

              <div className="flex gap-4">
                <Link href="/lineup/rotary">
                  <Button className="bg-white text-slate-900 hover:bg-gray-100 font-bold rounded-full px-8 h-12 text-lg">
                    견적 내기
                  </Button>
                </Link>
                <Link href="/lineup/rotary">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 font-bold rounded-full px-8 h-12 text-lg">
                    상세 스펙 확인
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Vertical Section */}
        <section id="vertical" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/lHoNeChSUcMgQEIs.jpg" 
              alt="Vertical System" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-6">
            <div className="max-w-3xl">
              <span className="text-secondary font-bold tracking-wider uppercase mb-4 block">Product 02</span>
              <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
                Vertical Packaging<br/>System
              </h2>
              <p className="text-2xl text-white mb-6 font-medium">공간 효율 극대화</p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl">
                좁은 공간에서도 최고의 효율을 발휘하는 수직형 포장 시스템. 분말, 알갱이, 액상 전용 모델을 제공합니다.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">소형 기본형</span>
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">전용 모델 최적화</span>
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">15P</span>
              </div>

              <div className="flex gap-4">
                <Link href="/lineup/vertical">
                  <Button className="bg-white text-slate-900 hover:bg-gray-100 font-bold rounded-full px-8 h-12 text-lg">
                    견적 내기
                  </Button>
                </Link>
                <Link href="/lineup/vertical">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 font-bold rounded-full px-8 h-12 text-lg">
                    상세 스펙 확인
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Section */}
        <section id="horizontal" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663295371552/ZgwUtYQjORoHQBro.jpg" 
              alt="Horizontal System" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-6">
            <div className="max-w-3xl">
              <span className="text-secondary font-bold tracking-wider uppercase mb-4 block">Product 03</span>
              <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
                Horizontal Packaging<br/>System
              </h2>
              <p className="text-2xl text-white mb-6 font-medium">고속 수평 포장 솔루션</p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl">
                안정적인 구동과 고속 처리가 가능한 수평형 포장기. 구형 및 신형 기본 모델을 선택할 수 있습니다.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">고속 처리</span>
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">안정적인 구동</span>
                <span className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm">사용자 편의성</span>
              </div>

              <div className="flex gap-4">
                <Link href="/lineup/horizontal">
                  <Button className="bg-white text-slate-900 hover:bg-gray-100 font-bold rounded-full px-8 h-12 text-lg">
                    견적 내기
                  </Button>
                </Link>
                <Link href="/lineup/horizontal">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 font-bold rounded-full px-8 h-12 text-lg">
                    상세 스펙 확인
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Section */}
      <section id="contact" className="relative w-full flex items-center bg-slate-950 text-slate-400 py-24 mt-auto">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                준비되셨나요?<br/>
                리스크 없는 설비 도입을<br/>
                시작해보세요.
              </h2>
              <p className="text-lg mb-12 leading-relaxed">
                태백산업기계는 단순한 기계 판매를 넘어,<br/>
                고객사의 성공적인 생산 라인 구축을 끝까지 책임집니다.
              </p>
              
              <div className="space-y-6">
                <div className="hidden flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Contact Us</p>
                    <p className="text-xl text-white font-bold">02-XXXX-XXXX</p>
                  </div>
                </div>
                <div className="hidden flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Kakao Talk</p>
                    <p className="text-xl text-white font-bold">@태백산업기계</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">상세 견적 신청</h3>
              <p className="text-slate-400 mb-6 text-sm">필요한 사양을 선택해주시면 정확한 견적을 보내드립니다.</p>
              <InquiryForm />
            </div>
          </div>
          
          <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60">
            <p>© 2026 Taebaek Industrial Machine.</p>
            <div className="flex gap-6">
              <a href="#" className="hidden hover:text-white transition-colors">개인정보처리방침</a>
              <a href="#" className="hidden hover:text-white transition-colors">이용약관</a>
              <span className="hidden">|</span>
              <span className="hidden">OO시 OO구 OO로 123</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
