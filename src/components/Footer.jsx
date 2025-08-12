'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const footerRef = useRef(null);
  const socialIconsRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const footer = footerRef.current;
    const socialIcons = socialIconsRef.current;

    if (footer && socialIcons) {
      gsap.fromTo(
        socialIcons.children,
        {
          x: 50,
          y: 50,
          opacity: 0,
          scale: 0.8
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: footer,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      gsap.fromTo(
        footer.querySelector('.footer-content'),
        {
          y: 30,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const socialLinks = [
    { icon: 'ri-facebook-fill', href: '#', label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: 'ri-twitter-x-fill', href: '#', label: 'Twitter', color: 'hover:text-gray-800' },
    { icon: 'ri-instagram-fill', href: '#', label: 'Instagram', color: 'hover:text-pink-600' },
    { icon: 'ri-linkedin-fill', href: '#', label: 'LinkedIn', color: 'hover:text-blue-700' },
    { icon: 'ri-youtube-fill', href: '#', label: 'YouTube', color: 'hover:text-red-600' },
    { icon: 'ri-github-fill', href: '#', label: 'GitHub', color: 'hover:text-gray-800' }
  ];

  return (
    <footer ref={footerRef} className="relative mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-red-500"></div>
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="footer-content text-center">
          <div className="mb-12">
            <div className="text-4xl font-bold text-white mb-4 font-pacifico">
              StudyHub
            </div>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Empowering students to connect, collaborate, and succeed together in their academic journey.
            </p>
          </div>
          <div ref={socialIconsRef} className="flex justify-center items-center space-x-6 mb-12">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className={`w-14 h-14 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full text-white ${social.color} transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:shadow-lg`}
              >
                <i className={`${social.icon} text-2xl`}></i>
              </a>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Platform</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">Share Posts</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">Study Groups</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">Resources</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Community</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">Guidelines</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">Events</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">Support</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">Help Center</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">Feedback</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors duration-200">About Us</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-white/80 text-sm">© 2024 StudyHub. All rights reserved.</p>
              <div className="flex items-center space-x-6 text-sm text-white/80">
                <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors duration-200">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
