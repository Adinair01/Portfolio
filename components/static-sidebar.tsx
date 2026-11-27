"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail, FileText, Instagram, Code, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/Adinair01",
    color: "hover:bg-gray-700 hover:shadow-lg hover:shadow-gray-500/20",
    bgColor: "bg-gray-800",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/adityanair01/",
    color: "hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20",
    bgColor: "bg-blue-700",
  },
  {
    name: "LeetCode",
    icon: Code,
    url: "https://leetcode.com/u/adiii01/",
    color: "hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20",
    bgColor: "bg-orange-700",
  },
  {
    name: "CodeChef",
    icon: Code,
    url: "https://www.codechef.com/users/adiop",
    color: "hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/20",
    bgColor: "bg-amber-800",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:adityanair5002@gmail.com",
    color: "hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/20",
    bgColor: "bg-red-700",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/fithustler01/",
    color: "hover:bg-pink-600 hover:shadow-lg hover:shadow-pink-500/20",
    bgColor: "bg-pink-700",
  },
]

export default function StaticSidebar() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const [isEmailOpen, setIsEmailOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleEmailOk = () => {
    if (typeof window !== "undefined" && navigator?.clipboard) {
      navigator.clipboard.writeText("adityanair5002@gmail.com").catch(() => {})
    }
    setIsEmailOpen(false)
  }

  return (
    <>
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="fixed left-4 top-16 xl:top-20 z-40 hidden lg:block"
        style={{ marginLeft: "0px" }} // Ensure no overlap with main content
      >
        <div className="flex flex-col space-y-4 bg-black/30 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-2xl">
          {socialLinks.map((link, index) => {
            const isEmail = link.name === "Email"

            return (
              <motion.div
                key={link.name}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 1.2 + index * 0.1 }}
                className="relative"
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <Button
                  asChild={!isEmail}
                  size="sm"
                  variant="ghost"
                  className={`w-14 h-14 p-0 rounded-xl ${link.bgColor}/50 ${link.color} transition-all duration-300 group relative flex items-center justify-center`}
                  onClick={isEmail ? () => setIsEmailOpen(true) : undefined}
                >
                  {isEmail ? (
                    <div className="flex items-center justify-center w-full h-full">
                      <link.icon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                    </div>
                  ) : (
                    <a href={link.url} target="_blank" rel="noopener noreferrer" title={link.name}>
                      <link.icon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                    </a>
                  )}
                </Button>

                {/* Label under icon */}
                <span className="mt-2 block text-xs text-center text-gray-300">{link.name}</span>

                {/* Tooltip */}
                {hoveredLink === link.name && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="absolute left-full ml-4 top-1/2 transform -translate-y-1/2 bg-gray-900/95 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium border border-gray-700 shadow-lg whitespace-nowrap z-50"
                  >
                    {link.name}
                    <div className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-900/95"></div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {isEmailOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-gray-900 border border-cyan-500/60 rounded-2xl p-6 w-[92%] max-w-md shadow-2xl">
            <h3 className="text-xl font-semibold text-white mb-4">Email</h3>
            <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-cyan-500/40 bg-gray-800 px-4 py-3">
              <p className="text-cyan-300 font-mono text-xs sm:text-sm whitespace-nowrap select-all">adityanair5002@gmail.com</p>
              <button
                type="button"
                aria-label="Copy email"
                onClick={() => {
                  navigator.clipboard?.writeText("adityanair5002@gmail.com").catch(() => {})
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1500)
                }}
                className="shrink-0 flex items-center gap-1 rounded-md border border-cyan-500/40 px-2 py-1 text-xs text-cyan-300 hover:bg-cyan-500/20 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="flex justify-center">
              <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold px-8 shadow-lg shadow-cyan-500/20" onClick={handleEmailOk}>
                OK
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

