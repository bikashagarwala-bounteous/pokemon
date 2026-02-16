import { useState } from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-6 h-16 flex justify-between items-center">

        <div className="flex items-center px-2">
          <Link
            to="/"
            className="text-2xl md:text-3xl font-extrabold tracking-wide hover:opacity-90 transition"
          >
            ⚡ Pokémon
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-lg hover:text-accent transition">
            Home
          </Link>
          <Link to="/about" className="text-lg hover:text-accent transition">
            About
          </Link>
          <Link to="/shop" className="text-lg hover:text-accent transition">
            Shop
          </Link>
          <Link to="/contact" className="text-lg hover:text-accent transition">
            Contact
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-3 border-l border-primary-foreground/30 pl-4">
          <Button variant="secondary" size="sm">
            Sign Up
          </Button>
          <Button className="bg-accent text-accent-foreground hover:opacity-90" size="sm">
            Login
          </Button>
        </div>

        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="hover:bg-primary-foreground/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary text-primary-foreground px-6 pb-6 pt-2 space-y-4 animate-in fade-in slide-in-from-top-2">
          <Link to="/" onClick={closeMobileMenu} className="block text-lg hover:text-accent transition">
            Home
          </Link>
          <Link to="/about" onClick={closeMobileMenu} className="block text-lg hover:text-accent transition">
            About
          </Link>
          <Link to="/shop" onClick={closeMobileMenu} className="block text-lg hover:text-accent transition">
            Shop
          </Link>
          <Link to="/contact" onClick={closeMobileMenu} className="block text-lg hover:text-accent transition">
            Contact
          </Link>

          <div className="pt-4 border-t border-primary-foreground/30 space-y-3">
            <Button variant="secondary" className="w-full">
              Sign Up
            </Button>
            <Button className="w-full bg-accent text-accent-foreground">
              Login
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
