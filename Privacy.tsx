import { motion } from 'framer-motion';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12"
        >
          <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          
          <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
            <p>
              We respect the privacy of our users and are committed to protecting their personal information.
            </p>
            <p>
              We collect basic information such as username, email address, and account activity to provide our services effectively.
            </p>
            <p>
              Your personal information will never be sold or shared with third parties without your permission, except when required by law.
            </p>
            <p>
              We use security measures to protect user data and ensure a safe experience on our platform.
            </p>
            <p>
              By using our website, you agree to our privacy practices.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
