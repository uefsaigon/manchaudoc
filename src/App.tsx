import { motion } from "motion/react";
import { 
  Phone, 
  MapPin, 
  MessageCircle, 
  Star, 
  ChevronRight, 
  ShoppingBag, 
  History, 
  Users,
  Facebook,
  Instagram
} from "lucide-react";
import { Product, Testimonial } from "./types";

const products: Product[] = [
  {
    id: "1",
    name: "Mắm Cá Lóc",
    price: "180.000đ/kg",
    description: "Thịt cá chắc, ngọt, thơm mùi thính gạo rang. Đặc sản trứ danh Châu Đốc.",
    image: "https://storage.googleapis.com/test-media-humanitarian/creations/creations/7091218822081183350/93072230-0584-489e-8395-580175b5b4e7.png"
  },
  {
    id: "2",
    name: "Mắm Cá Sặc",
    price: "150.000đ/kg",
    description: "Mắm cá sặc béo ngậy, xương mềm, dùng để chưng thịt hoặc ăn sống đều tuyệt vời.",
    image: "https://picsum.photos/seed/mamcasac/600/400"
  },
  {
    id: "3",
    name: "Mắm Cá Chốt",
    price: "120.000đ/kg",
    description: "Cá chốt nhỏ, xương mềm, vị đậm đà, rất đưa cơm trong những ngày mưa.",
    image: "https://picsum.photos/seed/mamcachot/600/400"
  },
  {
    id: "4",
    name: "Mắm Cá Linh",
    price: "130.000đ/kg",
    description: "Làm từ cá linh mùa nước nổi, vị ngọt tự nhiên, dùng nấu lẩu mắm là số 1.",
    image: "https://picsum.photos/seed/mamcalinh/600/400"
  },
  {
    id: "5",
    name: "Mắm Đu Đủ",
    price: "80.000đ/hũ",
    description: "Đu đủ giòn sần sật, thấm vị mắm cá linh, món ăn kèm không thể thiếu.",
    image: "https://picsum.photos/seed/mamdudu/600/400"
  },
  {
    id: "6",
    name: "Mắm Thái",
    price: "200.000đ/kg",
    description: "Sự kết hợp hoàn hảo giữa mắm cá lóc thái sợi và đu đủ giòn, vị ngọt thanh.",
    image: "https://picsum.photos/seed/mamthai/600/400"
  }
];

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Chị Lan Anh",
    content: "Mắm ở đây rất sạch sẽ, vị đậm đà đúng chuẩn Châu Đốc. Gia đình mình rất thích mắm cá lóc chưng thịt.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=lananh"
  },
  {
    id: "2",
    name: "Anh Hoàng Nam",
    content: "Giao hàng nhanh, đóng gói cẩn thận. Mắm thái giòn ngon, không quá mặn. Sẽ ủng hộ dài lâu.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=hoangnam"
  },
  {
    id: "3",
    name: "Cô Ba",
    content: "Đã mua mắm Phương Huỳnh nhiều năm nay. Chất lượng luôn ổn định, đúng vị truyền thống ngày xưa.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=coba"
  }
];

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-red-primary rounded-full flex items-center justify-center text-gold font-serif font-bold text-xl">
                PH
              </div>
              <span className="text-2xl font-serif font-bold text-red-primary tracking-tight">
                Mắm Phương Huỳnh
              </span>
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest text-gray-600">
              <a href="#home" className="hover:text-red-primary transition-colors">Trang chủ</a>
              <a href="#about" className="hover:text-red-primary transition-colors">Giới thiệu</a>
              <a href="#products" className="hover:text-red-primary transition-colors">Sản phẩm</a>
              <a href="#contact" className="hover:text-red-primary transition-colors">Liên hệ</a>
            </div>
            <a 
              href="https://zalo.me/xxxx" 
              target="_blank" 
              rel="noreferrer"
              className="bg-red-primary text-white px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-red-dark transition-all shadow-lg shadow-red-primary/20"
            >
              <MessageCircle size={18} />
              <span>Zalo Đặt Hàng</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <section id="home" className="relative h-[90vh] flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/test-media-humanitarian/creations/creations/7091218822081183350/5fc05e19-01c0-482d-8877-66a9d59f3796.png" 
            alt="Châu Đốc An Giang" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-gold font-medium tracking-[0.3em] uppercase mb-4 block">
              Đặc Sản An Giang
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white leading-tight mb-6">
              Mắm Cá <br />
              <span className="text-gold">Châu Đốc</span>
            </h1>
            <p className="text-xl text-gray-200 mb-10 font-light leading-relaxed">
              Hương vị truyền thống đậm đà từ vùng đất Bảy Núi. 
              Tinh hoa ẩm thực miền Tây gói trọn trong từng hũ mắm.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#products" 
                className="bg-gold text-red-dark px-8 py-4 rounded-sm font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center gap-2"
              >
                Xem sản phẩm <ChevronRight size={20} />
              </a>
              <div className="flex items-center gap-4 px-6 py-4 border border-white/30 rounded-sm backdrop-blur-sm">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-8 h-8 rounded-full border-2 border-white" alt="User" />
                  ))}
                </div>
                <span className="text-white text-sm font-medium">1000+ Khách hàng tin dùng</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-template-columns-[1fr_1.2fr] gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://storage.googleapis.com/test-media-humanitarian/creations/creations/7091218822081183350/5fc05e19-01c0-482d-8877-66a9d59f3796.png" 
                  alt="Truyền thống làm mắm" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-red-primary p-8 rounded-2xl shadow-xl text-white hidden lg:block">
                <div className="flex items-center gap-4 mb-2">
                  <History size={32} className="text-gold" />
                  <span className="text-4xl font-serif font-bold">3 Đời</span>
                </div>
                <p className="text-gold-light font-medium uppercase tracking-widest text-sm">Làm nghề truyền thống</p>
              </div>
            </motion.div>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-gold font-medium tracking-[0.2em] uppercase">Về chúng tôi</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-red-primary leading-tight">
                  Gìn giữ hương vị mắm cá <br /> Châu Đốc qua 3 thế hệ
                </h3>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Cơ sở mắm Phương Huỳnh tự hào là một trong những gia đình có truyền thống làm mắm lâu đời nhất tại Châu Đốc, An Giang. Với hơn 50 năm kinh nghiệm, chúng tôi luôn giữ vững bí quyết gia truyền để tạo nên những mẻ mắm thơm ngon, sạch sẽ và đậm đà bản sắc quê hương.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-gold-light rounded-full flex items-center justify-center text-gold-dark">
                    <ShoppingBag size={24} />
                  </div>
                  <h4 className="font-bold text-gray-900">Nguyên liệu tươi</h4>
                  <p className="text-sm text-gray-500">Cá tươi đánh bắt trực tiếp từ sông Hậu, sông Tiền.</p>
                </div>
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-gold-light rounded-full flex items-center justify-center text-gold-dark">
                    <Users size={24} />
                  </div>
                  <h4 className="font-bold text-gray-900">Gia truyền</h4>
                  <p className="text-sm text-gray-500">Bí quyết ủ mắm độc đáo, không hóa chất bảo quản.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-gold font-medium tracking-[0.2em] uppercase">Danh mục sản phẩm</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-red-primary">Đặc Sản Mắm Châu Đốc</h3>
            <p className="text-gray-600">Những dòng mắm tinh túy nhất, được tuyển chọn kỹ lưỡng để mang đến bữa cơm ngon cho gia đình bạn.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {products.map((product) => (
              <motion.div 
                key={product.id}
                variants={itemVariants}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-red-primary text-white px-4 py-1 rounded-full text-sm font-bold">
                    {product.price}
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <h4 className="text-2xl font-serif font-bold text-gray-900 group-hover:text-red-primary transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  <button className="w-full py-3 border border-gold text-gold-dark font-bold uppercase tracking-widest text-xs hover:bg-gold hover:text-white transition-all rounded-sm">
                    Thêm vào giỏ hàng
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-red-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 border-4 border-gold rounded-full" />
          <div className="absolute bottom-10 right-10 w-96 h-96 border-4 border-gold rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-gold-light font-medium tracking-[0.2em] uppercase mb-4">Cảm nhận khách hàng</h2>
            <h3 className="text-4xl font-serif font-bold text-white">Khách hàng nói gì về Phương Huỳnh?</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <motion.div 
                key={t.id}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-xl space-y-6"
              >
                <div className="flex text-gold">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h5 className="font-bold text-gray-900">{t.name}</h5>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Khách hàng thân thiết</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gold-light rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20 space-y-10">
              <div className="space-y-4">
                <h2 className="text-red-primary font-medium tracking-[0.2em] uppercase">Liên hệ đặt hàng</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Hãy để chúng tôi phục vụ bạn</h3>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-red-primary shadow-md shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Hotline / Zalo</h4>
                    <p className="text-gray-600 text-xl font-medium">09xx xxx xxx (Zalo: xxxx)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-red-primary shadow-md shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Địa chỉ cơ sở</h4>
                    <p className="text-gray-600 text-lg">Cơ sở mắm Phương Huỳnh, TP. Châu Đốc, Tỉnh An Giang</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-red-primary text-white rounded-full flex items-center justify-center hover:bg-red-dark transition-all">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-red-primary text-white rounded-full flex items-center justify-center hover:bg-red-dark transition-all">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative min-h-[400px]">
              <img 
                src="https://picsum.photos/seed/contact/1000/1000" 
                alt="Châu Đốc Market" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-red-primary/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 border-t-4 border-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-red-primary rounded-full flex items-center justify-center text-gold font-serif font-bold text-sm">
              PH
            </div>
            <span className="text-xl font-serif font-bold text-white tracking-tight">
              Mắm Phương Huỳnh
            </span>
          </div>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            Chuyên cung cấp sỉ và lẻ các loại mắm đặc sản Châu Đốc chất lượng cao, 
            đảm bảo vệ sinh an toàn thực phẩm.
          </p>
          <div className="pt-8 border-t border-gray-800">
            <p className="text-gray-500 text-xs uppercase tracking-[0.2em]">
              © 2024 Mắm Phương Huỳnh. Website được thiết kế bởi <a href="https://MamPhuongHuynh.com" className="text-gold hover:text-white transition-colors">MamPhuongHuynh.com</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
