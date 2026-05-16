import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Restaurant ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-dark/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          <div className="animate-[fadeSlideUp_0.6s_ease-out]">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6 border border-primary/30">
              Fine Dining Experience
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-6 animate-[fadeSlideUp_0.6s_ease-out_0.1s_both]">
            Savor Every
            <span className="text-gradient"> Moment</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/60 mb-8 leading-relaxed animate-[fadeSlideUp_0.6s_ease-out_0.2s_both]">
            Scan, browse, and order from your table. A premium dining experience
            at your fingertips with our QR-powered menu system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-[fadeSlideUp_0.6s_ease-out_0.3s_both]">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl gradient-primary text-white font-semibold text-lg hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              View Menu
              <HiArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 text-white font-semibold text-lg hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-white/50" />
        </div>
      </div>
    </section>
  );
}
