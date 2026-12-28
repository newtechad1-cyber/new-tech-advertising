import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { Mail, Phone } from 'lucide-react';
import BBBSeal from '@/components/marketing/BBBSeal';

export default function Footer() {
  return (
    <>
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
            <div className="lg:col-span-1">
              <h3 className="font-bold text-xl mb-4">New Tech Advertising</h3>
              <p className="text-slate-400 text-sm">
                A Digital Growth Office helping local businesses understand how to grow
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to={createPageUrl('AiWebsites')} className="hover:text-blue-400 transition-colors">AI Websites</Link></li>
                <li><Link to={createPageUrl('AiVideos')} className="hover:text-blue-400 transition-colors">AI Videos</Link></li>
                <li><Link to={createPageUrl('AiSeo')} className="hover:text-blue-400 transition-colors">AI SEO</Link></li>
                <li><Link to={createPageUrl('AiAdvertising')} className="hover:text-blue-400 transition-colors">AI Advertising</Link></li>
                <li><Link to={createPageUrl('AiSocialMedia')} className="hover:text-blue-400 transition-colors">AI Social Media</Link></li>
                <li><Link to="/ada-website-compliance" className="hover:text-blue-400 transition-colors">Website Accessibility (ADA)</Link></li>
                <li><Link to="/google-business-profile" className="hover:text-blue-400 transition-colors">Google Business Profile</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link to="/case-studies" className="hover:text-blue-400 transition-colors">Case Studies</Link></li>
                <li><Link to={createPageUrl('About')} className="hover:text-blue-400 transition-colors">About Us</Link></li>
                <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                <li><Link to="/knowledge/questions" className="hover:text-blue-400 transition-colors">Questions &amp; Lessons</Link></li>
                <li><a href="https://app.newtechadvertising.com/Login" className="hover:text-blue-400 transition-colors">Client Login</a></li>
                <li><a href="https://app.newtechadvertising.com/Login" className="hover:text-blue-400 transition-colors">Admin Login</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <a href="tel:641-420-8816" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                  <Phone className="w-4 h-4" />
                  641-420-8816
                </a>
                <a href="mailto:info@newtechadvertising.com" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                  <Mail className="w-4 h-4" />
                  info@newtechadvertising.com
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <div className="space-y-2 text-sm">
                <Link to="/terms-of-service" className="text-slate-400 hover:text-blue-400 transition-colors block">
                  Terms of Service
                </Link>
                <Link to="/privacy-policy" className="text-slate-400 hover:text-blue-400 transition-colors block">
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <BBBSeal className="mb-4" />
            <p>&copy; {new Date().getFullYear()} New Tech Advertising. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}