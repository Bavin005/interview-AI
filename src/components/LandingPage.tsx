import { motion } from 'framer-motion';
import { Mic, Brain, BarChart3, Users, ArrowRight, CheckCircle, Star, Play, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage = ({ onStart }: LandingPageProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const features = [
    {
      icon: Mic,
      title: "Voice-First Practice",
      description: "Practice with natural speech recognition and text-to-speech technology",
      color: "text-violet-400"
    },
    {
      icon: Brain,
      title: "AI-Powered Feedback",
      description: "Get intelligent analysis of your content, delivery, and communication style",
      color: "text-teal-400"
    },
    {
      icon: BarChart3,
      title: "Detailed Analytics",
      description: "Track your progress with comprehensive scoring and improvement insights",
      color: "text-amber-400"
    },
    {
      icon: Users,
      title: "Multiple Roles",
      description: "Practice for HR, Frontend, Backend, Data Analysis, and System Design interviews",
      color: "text-rose-400"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Engineer at Google",
      content: "This app helped me land my dream job! The AI feedback was incredibly detailed and actionable.",
      rating: 5
    },
    {
      name: "Rahul Sharma",
      role: "Product Manager at Microsoft",
      content: "The voice practice feature made all the difference. I felt so much more confident in my actual interviews.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Data Scientist at Netflix",
      content: "The technical questions were spot-on and really prepared me for the real thing. Highly recommend!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/20 rounded-full border border-violet-400/30 mb-8">
                <Sparkles size={16} className="text-violet-400" />
                <span className="text-sm font-medium text-violet-300">AI-Powered Interview Practice</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-violet-200 to-teal-200 bg-clip-text text-transparent leading-tight">
                Crack Interviews
                <br />
                <span className="text-violet-400">with Your Voice</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                Practice smart, get hired faster. Our AI interviewer gives you real-time feedback on your answers, helping you master both technical and behavioral questions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                onClick={onStart}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl font-semibold text-lg shadow-lg shadow-violet-500/25 overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="relative flex items-center gap-3">
                  <Play size={24} />
                  Start Free Mock Interview
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                className="px-8 py-4 border border-white/20 rounded-2xl font-medium text-lg backdrop-blur-sm hover:bg-white/5 transition-colors"
              >
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto"
            >
              {[
                { number: "10K+", label: "Users Practicing" },
                { number: "85%", label: "Success Rate" },
                { number: "500+", label: "Questions Bank" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-slate-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Platform?</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Advanced AI technology meets intuitive design to give you the best interview preparation experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className={`w-14 h-14 rounded-xl bg-slate-800/50 flex items-center justify-center mb-6 ${feature.color}`}>
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-slate-300">Simple steps to master your interview skills</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "1",
                title: "Choose Your Role",
                description: "Select from HR, Frontend, Backend, Data Analysis, or System Design interviews"
              },
              {
                step: "2",
                title: "Practice Speaking",
                description: "Answer questions using your voice while our AI analyzes your responses in real-time"
              },
              {
                step: "3",
                title: "Get Feedback",
                description: "Receive detailed scores and actionable tips to improve your interview performance"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-violet-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
                
                {index < 2 && (
                  <div className="hidden md:block absolute top-6 left-12 w-full h-0.5 bg-gradient-to-r from-violet-600 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-slate-300">Join thousands who've landed their dream jobs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-slate-400">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-violet-600/20 to-purple-600/20 backdrop-blur-sm rounded-3xl p-12 border border-violet-400/20"
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Ace Your Next Interview?</h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Join thousands of successful candidates who used our platform to land their dream jobs
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                onClick={onStart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl font-semibold text-lg shadow-lg shadow-violet-500/25 flex items-center gap-3"
              >
                <Play size={24} />
                Start Your Practice Now
              </motion.button>
              
              <div className="flex items-center gap-2 text-slate-400">
                <CheckCircle size={20} className="text-green-400" />
                <span>100% Free • No Credit Card Required</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};