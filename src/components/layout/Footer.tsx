import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/JJlogo.png" alt="Jaya Janardhana" className="h-10 w-auto" />
              <div>
                <h3 className="font-display text-xl font-bold">Jaya Janardhana</h3>
                <p className="text-xs text-primary-foreground/70">Sacred Pooja Essentials</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Bringing authentic traditional pooja items to your doorstep. 
              Quality products blessed with devotion.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/custom-kit" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Custom Pooja Kit
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Policies */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Policies</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/refund" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Cancellation & Refund Policy
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-secondary" />
                <a href="tel:84311119696" className="text-primary-foreground/80 hover:text-secondary transition-colors">84311119696</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-secondary" />
                <a href="mailto:jayajanardhana99@gmail.com" className="text-primary-foreground/80 hover:text-secondary transition-colors">jayajanardhana99@gmail.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-secondary mt-0.5" />
                <span className="text-primary-foreground/80">
                  Bhive, Church Street, Bangalore
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Jaya Janardhana. All rights reserved.</p>
          <p className="mt-1">🙏 ॐ नमो भगवते वासुदेवाय 🙏</p>
        </div>
      </div>
    </footer>
  );
}