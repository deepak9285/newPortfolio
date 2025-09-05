"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Menu, X } from "lucide-react"
import { useTheme } from "next-themes"

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  return (
    <nav className="fixed top-0 w-full bg-[#0D1117]/90 dark:bg-[#0D1117]/90 light:bg-lightBackground/90 backdrop-blur-md border-b border-[#30363D] dark:border-[#30363D] light:border-lightBorder z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-textPrimary dark:text-textPrimary light:text-lightTextPrimary transition-colors duration-300">
              Deepak Kumar Shah
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-textSecondary dark:text-textSecondary light:text-lightTextSecondary hover:text-accentBlue dark:hover:text-accentBlue light:hover:text-accentBlue px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hover:bg-[#161B22] dark:hover:bg-[#161B22] light:hover:bg-lightSurface transition-colors duration-300"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-textSecondary" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-textSecondary" />
            </Button>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className="hover:bg-[#161B22] dark:hover:bg-[#161B22] light:hover:bg-lightSurface transition-colors duration-300"
              >
                {isOpen ? (
                  <X className="h-5 w-5 text-textSecondary" />
                ) : (
                  <Menu className="h-5 w-5 text-textSecondary" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[#0D1117] dark:bg-[#0D1117] light:bg-lightBackground border-b border-[#30363D] dark:border-[#30363D] light:border-lightBorder transition-colors duration-300">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-textSecondary dark:text-textSecondary light:text-lightTextSecondary hover:text-accentBlue dark:hover:text-accentBlue light:hover:text-accentBlue block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
