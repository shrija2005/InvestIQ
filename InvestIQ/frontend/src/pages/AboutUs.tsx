import { Link } from "react-router-dom";
import { Code, BookOpen, BarChart2, Rocket } from "lucide-react";

export default function AboutUs() {
  const techStack = [
    {
      icon: <Code className="h-5 w-5" />,
      title: "Advanced Technologies",
      description: "Leveraging the latest AI models and real-time data streaming to deliver a seamless learning experience."
    },
    {
      icon: <BookOpen className="h-5 w-5" />,
      title: "Engaging Learning",
      description: "Gamified courses and interactive content designed to make mastering finance fun and motivating."
    },
    {
      icon: <BarChart2 className="h-5 w-5" />,
      title: "Live Market Data",
      description: "Up-to-the-minute stock updates and financial news, helping users stay informed on market movements."
    },
    {
      icon: <Rocket className="h-5 w-5" />,
      title: "Intelligent Assistance",
      description: "AI-powered tools offering personalized quizzes and on-demand financial tutoring to support every learner."
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col text-white relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/background-image.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-[#0f0c29]/90 to-black/90 z-0"></div>

      {/* Glow Effects */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[200px] z-0" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-indigo-500/30 rounded-full blur-[200px] z-0" />

      {/* Header */}
      <header className="bg-white/5 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center relative z-10">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/white.png" alt="InvestIQ Logo" className="h-8 w-8" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              InvestIQ
            </h1>
          </Link>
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

      <main className="flex-grow relative z-10 py-12">
        {/* Intro Section */}
        <section className="container mx-auto px-6 py-12 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            About <span className="bg-gradient-to-r from-purple-400 to-indigo-400 text-transparent bg-clip-text">InvestIQ</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
            InvestIQ empowers individuals to build financial confidence by transforming education into an interactive and rewarding journey. Through dynamic courses, real-time market insights, and intelligent AI support, users can explore personal finance at their own pace with clarity and motivation.
          </p>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 py-12 max-w-5xl mx-auto bg-white/5 backdrop-blur-lg rounded-2xl shadow-lg p-8 md:p-12 border border-white/10">
          <h2 className="text-3xl font-bold mb-8 text-center">
            What Makes InvestIQ Unique
          </h2>

          <div className="space-y-8 text-gray-300 text-lg leading-relaxed">
            <div>
              <strong>📊 Personalized Dashboard:</strong> Users receive a warm welcome, track their progress through XP and levels, and access courses tailored to their learning path — turning financial education into a motivating game.
            </div>

            <div>
              <strong>📚 Curated Courses:</strong> Dive into a diverse selection of finance topics with easy enrollment and secure payments via Razorpay. Each completed lesson adds XP, rewarding consistent learning habits.
            </div>

            <div>
              <strong>🤖 Smart AI Quizzes:</strong> Instantly generated quizzes powered by Groq AI and LLaMA provide customized assessments that adapt to each user’s interests and strengths.
            </div>

            <div>
              <strong>🧠 AI Financial Tutor:</strong> Get instant, clear answers to complex finance questions through a chatbot designed to simplify concepts and guide learners every step of the way.
            </div>

            <div>
              <strong>📈 Real-Time Market Feed:</strong> Stay up to date with live stock prices from leading companies, the latest financial news, and interactive charts — all streamed smoothly thanks to Fluvio and Infinyon Cloud.
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="container mx-auto px-6 py-12 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Powered By Cutting-Edge Technology
          </h2>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto">
            InvestIQ harnesses innovative AI and streaming technologies to create a fast, engaging, and personalized financial learning environment.
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 shadow-sm hover:shadow-purple-500/20 transition-all group"
              >
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500/30 transition-colors">
                  {tech.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {tech.title}
                </h3>
                <p className="text-gray-300">{tech.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white/5 backdrop-blur-xl border-t border-white/10 py-12 relative z-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-400"></div>
        <div className="container mx-auto px-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} InvestIQ. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
