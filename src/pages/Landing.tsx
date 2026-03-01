import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, BookOpen, Users, Search, CheckCircle,
  Upload, Award, MessageCircle, ShieldCheck, Zap, Download
} from 'lucide-react';

export default function Landing() {
  const fadeIn = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.12 } }
  };

  const stats = [
    { value: '500+', label: 'Study Materials' },
    { value: '1,200+', label: 'Active Students' },
    { value: '50+', label: 'Courses Covered' },
    { value: '95%', label: 'Exam Success Rate' },
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Verified Study Materials',
      desc: 'Access high-quality, peer-reviewed notes, past papers, and resources uploaded by top-performing seniors from your department.',
      color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    },
    {
      icon: Search,
      title: 'Smart Discovery',
      desc: 'Find exactly what you need quickly — filter by course, subject, semester, or keyword. Study smarter, not harder.',
      color: 'bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400',
    },
    {
      icon: Users,
      title: 'Community-Driven',
      desc: 'Join a vibrant learning community where seniors mentor juniors. Knowledge flows freely, and everyone grows together.',
      color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
    },
    {
      icon: MessageCircle,
      title: 'Ask Doubts Live',
      desc: 'Stuck on a concept? Post your doubt in the chat and get answers from senior students who have been through it all.',
      color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    },
    {
      icon: Download,
      title: 'Instant Downloads',
      desc: 'Download notes, assignments, and reference materials instantly — no waiting, no paywalls. Everything is free.',
      color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
    },
    {
      icon: ShieldCheck,
      title: 'Role-Based Access',
      desc: 'Juniors browse and learn. Seniors upload and mentor. Clear roles ensure a structured and respectful academic environment.',
      color: 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">

      {/* ── Hero ── */}
      <section className="relative pt-24 pb-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 -z-10" />
        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-200 dark:bg-primary-900/20 rounded-full blur-3xl opacity-40 -z-10" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-200 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-40 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-6">
              <Zap className="h-4 w-4" /> Academic Knowledge Exchange Platform
            </motion.div>
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6 leading-tight"
            >
              Where Senior Wisdom Meets{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
                Junior Ambition
              </span>
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-xl text-gray-600 dark:text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed"
            >
              <strong>NotesBridge</strong> is an academic sharing platform that connects senior students with juniors in the same institution.
              Seniors upload their best notes, past papers, and study guides — juniors discover and download them instantly.
            </motion.p>
            <motion.p
              variants={fadeIn}
              className="text-lg text-gray-500 dark:text-gray-400 mb-10 max-w-2xl mx-auto"
            >
              Got doubts? Chat directly with seniors who have already conquered the syllabus. Learning was never this collaborative.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold rounded-xl text-white bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Get Started Free <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
              >
                Sign In
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="py-12 bg-primary-600 dark:bg-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-4xl font-extrabold text-white">{stat.value}</p>
                <p className="text-primary-200 mt-1 text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Description ── */}
      <section id="about" className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider">About NotesBridge</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                Built for Students, <br />By Students
              </h2>
              <p className="mt-5 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Every year, brilliant seniors graduate — and their hard-earned notes, summaries, and exam strategies disappear with them.
                NotesBridge was created to break that cycle.
              </p>
              <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                Our platform creates a living library of academic resources — continuously replenished by seniors who want to give back,
                and continuously used by juniors who want to excel. It's not just about notes. It's about building a culture of
                shared success within your institution.
              </p>
              <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                From structured notes to live doubt-solving chats, NotesBridge covers every step of your learning journey —
                making sure no junior has to figure it all out alone.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  'Free to use — no hidden fees, ever',
                  'Role-based access for juniors and seniors',
                  'Real-time doubt resolution by seniors',
                  'Secure, email-verified accounts',
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Upload, label: 'Seniors Upload', sub: 'Notes, past papers & guides', color: 'from-blue-500 to-indigo-500' },
                { icon: Download, label: 'Juniors Download', sub: 'Instantly, for free', color: 'from-emerald-500 to-teal-500' },
                { icon: MessageCircle, label: 'Chat & Clarify', sub: 'Live doubt solving', color: 'from-orange-500 to-pink-500' },
                { icon: Award, label: 'Excel & Grow', sub: 'Achieve academic success', color: 'from-violet-500 to-purple-500' },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 text-center hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3 shadow-md`}>
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.sub}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section id="features" className="py-24 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Everything You Need to Succeed</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              NotesBridge is packed with features designed specifically for the academic journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white dark:bg-gray-800 rounded-2xl hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 group"
              >
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">How It Works</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Three simple steps to academic excellence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200 dark:from-gray-700 dark:via-primary-700 dark:to-gray-700 z-0" />
            {[
              { icon: Users, title: '1. Create an Account', desc: 'Sign up as a Junior to access notes, or as a Senior to share your knowledge with future students.' },
              { icon: Upload, title: '2. Share or Discover', desc: 'Seniors upload their best materials. Juniors browse, search, and download whatever they need.' },
              { icon: Award, title: '3. Succeed Together', desc: 'Study smarter, ace your exams, resolve doubts via chat — then pass it on as a Senior.' },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-indigo-100 dark:from-primary-900/50 dark:to-indigo-900/50 rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900 mb-6">
                  <step.icon className="h-10 w-10 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section id="contact" className="py-20 bg-gradient-to-r from-primary-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Ready to Transform Your Academic Journey?
            </h2>
            <p className="text-primary-100 text-lg mb-8">
              Join thousands of students already using NotesBridge to study smarter and achieve more.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary-700 font-bold rounded-xl hover:bg-primary-50 transition-colors shadow-xl text-lg"
            >
              Join NotesBridge <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
