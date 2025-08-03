import { Link } from "react-router-dom";
import { BookOpen, Trophy, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function Landing() {
  const [typedText, setTypedText] = useState("");
  const phrases = ["Smart Investing", "Wealth Growth", "Market Mastery", "Financial Freedom"];
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const typeText = () => {
      const currentPhrase = phrases[currentPhraseIndex];
      if (!isDeleting) {
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
        if (typedText.length === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
        if (typedText.length === 0) {
          setIsDeleting(false);
          setCurrentPhraseIndex((currentPhraseIndex + 1) % phrases.length);
          setTypingSpeed(150);
        }
      }
    };
    const timer = setTimeout(typeText, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, currentPhraseIndex, isDeleting, typingSpeed]);

  return (
    <div
      className="min-h-screen flex flex-col text-white relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/background-image.jpg')", // place in public folder
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay across entire page */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-[#0f0c29]/90 to-black/90 z-0"></div>

      {/* Glow effects */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[200px] z-0" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-indigo-500/30 rounded-full blur-[200px] z-0" />

      {/* Header */}
      <header className="bg-white/5 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center relative z-10">
          <div className="flex items-center space-x-2">
            <img src="/white.png" alt="InvestIQ Logo" className="h-8 w-8" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              InvestIQ
            </h1>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/login" className="text-gray-300 hover:text-white transition-colors">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-5 py-2 rounded-lg shadow-lg hover:from-purple-600 hover:to-indigo-600 transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow relative z-10">
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Master{" "}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 text-transparent bg-clip-text">
              {typedText}
            </span>
            <span className="animate-pulse">|</span>
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
            Learn to grow and protect your wealth with interactive lessons, real market simulations, and actionable strategies.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-gradient-to-r from-purple-500 to-indigo-500 px-8 py-3 rounded-lg text-lg font-semibold shadow-lg hover:scale-105 transition-all"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-white/10 backdrop-blur-lg border border-white/20 px-8 py-3 rounded-lg text-lg font-medium hover:bg-white/20 transition-all"
            >
              Login
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose InvestIQ?</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Combining financial education with practical, real-world application.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/10 shadow-lg hover:shadow-purple-500/20 transition-all">
              <div className="w-14 h-14 bg-purple-500/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <BookOpen className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">Interactive Lessons</h3>
              <p className="text-gray-300 text-center">
                Clear, engaging modules to simplify complex investment concepts.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/10 shadow-lg hover:shadow-purple-500/20 transition-all">
              <div className="w-14 h-14 bg-purple-500/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Trophy className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">Market Challenges</h3>
              <p className="text-gray-300 text-center">
                Practice decision-making with real market scenarios and quizzes.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/10 shadow-lg hover:shadow-purple-500/20 transition-all">
              <div className="w-14 h-14 bg-purple-500/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <TrendingUp className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-center">Live Market Insights</h3>
              <p className="text-gray-300 text-center">
                Stay updated with real-time market data and trends.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white/5 backdrop-blur-xl border-t border-white/10 py-12 relative z-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-400"></div>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex items-center space-x-3 justify-center md:justify-start">
              <img src="/black.png" alt="InvestIQ Logo" className="h-7 w-7" />
              <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-indigo-400 text-transparent bg-clip-text">
                InvestIQ
              </span>
            </div>
            <div className="flex justify-center space-x-8">
              <a href="mailto:contact@investiq.com" className="text-gray-300 hover:text-white transition-colors">
                Contact
              </a>
              <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                About Us
              </Link>
            </div>
            <div className="text-gray-400 text-sm text-center md:text-right">
              © {new Date().getFullYear()} InvestIQ. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
