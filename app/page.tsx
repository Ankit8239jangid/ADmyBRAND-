"use client";

import Link from "next/link";
import { Layout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-gray-50 px-6 sm:px-10 font-sans">
      {/* Hero Section */}
      <motion.main
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center gap-6"
      >
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
          Welcome to <span className="text-blue-600">AdMyBrand</span>
        </h1>
        <p className="text-gray-600 max-w-xl text-base sm:text-lg">
          Your all-in-one dashboard to manage ads, campaigns, and brand insights. Built with simplicity and modern design.
        </p>

        <Link href="/dashboard">
          <Button  className="flex gap-2 text-base px-6 py-3 rounded-xl shadow-md cursor-pointer">
            <Layout className="w-5 h-5" />
            Go to Dashboard
          </Button>
        </Link>
      </motion.main>

      {/* Footer */}
      <footer className="absolute bottom-4 text-xs text-gray-400">
        &copy; {new Date().getFullYear()} AdMyBrand. All rights reserved.
      </footer>
    </div>
  );
}
