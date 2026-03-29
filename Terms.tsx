import { motion } from 'framer-motion';

export default function Terms() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12"
        >
          <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Terms & Conditions
          </h1>
          
          <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
            <p>
              By using our platform, you agree to follow the rules and guidelines of our website.
            </p>
            <p>
              Users must provide accurate information during registration. Any false information may result in account suspension.
            </p>
            <p>
              All earnings depend on the packages purchased and the activity completed on the platform.
            </p>
            <p>
              Users are responsible for maintaining the security of their accounts and passwords.
            </p>
            <p>
              The company reserves the right to update or change the rules, packages, or earning structure at any time without prior notice.
            </p>
            <p>
              Any misuse, fraud, or illegal activity will result in permanent account termination.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
