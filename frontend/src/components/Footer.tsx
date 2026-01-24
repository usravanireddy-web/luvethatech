import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Youtube,
  MessageCircle,
} from "lucide-react";
import logo from "@/assets/lvbg.png";

const Footer: React.FC = () => {
  return (
    <>
      {/* ================= CTA STRIP ================= */}
      <section className="relative bg-[#38bdf8]">
        <div className="absolute left-0 top-0 h-full w-24 bg-[#e0f2fe] clip-diagonal" />

        <div className="relative max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <img
            src={logo}
            alt="Luvetha Tech Solutions"
            className="w-36 bg-white p-3 rounded-md shadow"
          />

          <div className="text-center md:text-left">
            <h3 className="text-white text-xl md:text-2xl font-semibold">
              Want to Discuss About a New Project
            </h3>
            <p className="text-white/90 text-sm mt-1">
              Thanks for getting in touch! Let’s discuss your project. When are
              you available?
            </p>
          </div>

          <Link
            to="/contact"
            className="bg-gray-900 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#f8fafc] text-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">

            {/* ===== COMPANY INFO ===== */}
            <div>
              <img src={logo} alt="Luvetha" className="w-40 mb-5" />
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Luvetha Tech Solutions Private Limited delivers UI/UX design,
                web & mobile application development, digital marketing, cloud,
                and security services across India and globally.
              </p>

              <div className="flex gap-4">
                <SocialIcon brand="linkedin" />
                <SocialIcon brand="instagram" />
                <SocialIcon brand="youtube" />
                <SocialIcon brand="whatsapp" />
              </div>
            </div>

            {/* ===== QUICK LINKS ===== */}
            <FooterColumn title="Quick Links">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/services">Services</FooterLink>
              <FooterLink to="/ourwork">Our Work</FooterLink>
              <FooterLink to="/contact">Contact Us</FooterLink>
              <FooterLink to="/careers">Careers</FooterLink>
              <FooterLink to="/privacypolicy">Privacy Policy</FooterLink>
            </FooterColumn>

            {/* ===== SERVICES ===== */}
            <FooterColumn title="Services">
              <FooterLink to="/webdevelopment">Web Development</FooterLink>
              <FooterLink to="/digitalmarketing">Digital Marketing</FooterLink>
              <FooterLink to="/dataservices">Data Services</FooterLink>
              <FooterLink to="/services">Mobile Applications</FooterLink>
              <FooterLink to="/services">Custom Development</FooterLink>
              <FooterLink to="/services">IT Consulting</FooterLink>
            </FooterColumn>

            {/* ===== CONTACT ===== */}
            <div>
              <FooterTitle title="Contact Us" />

              <div className="space-y-4 text-sm text-gray-600">

                {/* PHONE GROUP */}
                <div className="flex items-start gap-3 leading-tight">
                  <Phone className="text-[#38bdf8] mt-1" size={18} />
                  <div className="space-y-1">
                    <a
                      href="tel:+919000204921"
                      className="block hover:text-[#38bdf8] hover:underline"
                    >
                      +91 9000204921
                    </a>
                    <a
                      href="tel:+919000204857"
                      className="block hover:text-[#38bdf8] hover:underline"
                    >
                      +91 9000204857
                    </a>
                  </div>
                </div>

                {/* EMAIL GROUP */}
                <div className="flex items-start gap-3 leading-tight">
                  <Mail className="text-[#38bdf8] mt-1" size={18} />
                  <div className="space-y-1">
                    <a
                      href="mailto:lakshmareddy@luvetha.com"
                      className="block hover:text-[#38bdf8] hover:underline"
                    >
                      lakshmareddy@luvetha.com
                    </a>
                    <a
                      href="mailto:info@luvetha.com"
                      className="block hover:text-[#38bdf8] hover:underline"
                    >
                      info@luvetha.com
                    </a>
                  </div>
                </div>

                {/* ADDRESS */}
                <ContactItem
                  icon={<MapPin />}
                  text="Vivekananda Nagar, Kukatpally, Hyderabad, Telangana 500057"
                />

                <div className="flex items-start gap-3">
                  <MapPin className="text-[#38bdf8]" size={18} />
                  <span>Remote Services Worldwide</span>
                </div>

              </div>
            </div>
          </div>

          {/* ===== BOTTOM ===== */}
          <div className="border-t border-gray-300 mt-16 pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Luvetha Tech Solutions Pvt Ltd. All rights
            reserved.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

/* ================= SUB COMPONENTS ================= */

const FooterTitle = ({ title }: { title: string }) => (
  <h3 className="text-lg font-semibold mb-6 relative inline-block text-gray-800">
    {title}
    <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-[#38bdf8]" />
    <span className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[#38bdf8] rounded-full" />
  </h3>
);

const FooterColumn = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div>
    <FooterTitle title={title} />
    <ul className="space-y-3 text-sm text-gray-600">{children}</ul>
  </div>
);

const FooterLink = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => (
  <li>
    <Link to={to} className="hover:text-[#38bdf8] transition">
      {children}
    </Link>
  </li>
);

const ContactItem = ({
  icon,
  text,
  link,
}: {
  icon: React.ReactNode;
  text: string;
  link?: string;
}) => (
  <div className="flex items-start gap-3 hover:text-[#38bdf8] transition">
    <span className="text-[#38bdf8] mt-1">{icon}</span>
    {link ? (
      <a href={link} className="hover:underline">
        {text}
      </a>
    ) : (
      <span>{text}</span>
    )}
  </div>
);

const SocialIcon = ({ brand }: { brand: string }) => {
  const map: any = {
    linkedin: {
      icon: <Linkedin />,
      color: "bg-[#0A66C2]",
      link: "https://www.linkedin.com/company/luvetha-tech-solutions-pvt-ltd/",
    },
    instagram: {
      icon: <Instagram />,
      color:
        "bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#515bd4]",
      link: "https://www.instagram.com/luvetha_tech_solutions",
    },
    youtube: {
      icon: <Youtube />,
      color: "bg-[#FF0000]",
      link: "https://www.youtube.com/@luvethatechsolutions",
    },
    whatsapp: {
      icon: <MessageCircle />,
      color: "bg-[#25D366]",
      link: "https://wa.me/919000204921",
    },
  };

  return (
    <a
      href={map[brand].link}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-2 rounded-md text-white ${map[brand].color} hover:scale-105 transition`}
    >
      {map[brand].icon}
    </a>
  );
};
