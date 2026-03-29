import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12"
        >
          <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            About Us
          </h1>
          
          <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
            <p>
              Welcome to our online earning platform. Our goal is to provide a simple and reliable way for people to earn money online from anywhere in the world.
            </p>
            <p>
              Our platform offers different earning packages that allow users to generate daily income and grow their earnings through referrals and online activities.
            </p>
            <p>
              We are committed to providing a secure, transparent, and user-friendly system where anyone can start their online earning journey easily.
            </p>
            <p>
              Our mission is to help people create an additional source of income and build a strong earning community.
            </p>
            <p className="font-semibold text-white pt-4">
              Thank you for choosing our platform.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
