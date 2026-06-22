import React from "react";

const Footer = () => {
  const footerLinks = [
    "FAQ",
    "Help Centre",
    "Account",
    "Media Centre",
    "Investor Relations",
    "Jobs",
    "Ways to Watch",
    "Terms of Use",
    "Privacy",
    "Cookie Preferences",
    "Corporate Information",
    "Contact Us",
    "Speed Test",
    "Legal Notices",
    "Only on Netflix",
  ];

  return (
    <footer className="bg-black text-gray-400 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <p className="mb-8 text-sm">
          Questions? Call{" "}
          <a href="#" className="underline">
            000-800-919-1694
          </a>
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-8 text-sm">
          {footerLinks.map((link, index) => (
            <a key={index} href="#" className="hover:underline">
              {link}
            </a>
          ))}
        </div>

        <div className="mt-8">
          <select className="bg-black border border-gray-600 text-white px-4 py-2 rounded">
            <option>English</option>
            <option>हिन्दी</option>
          </select>
        </div>

        <p className="mt-8 text-sm">Netflix India</p>
      </div>
    </footer>
  );
};

export default Footer;