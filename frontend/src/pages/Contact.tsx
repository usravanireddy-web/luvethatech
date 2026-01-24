import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Users, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FaInstagram, FaWhatsapp, FaYoutube, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });

  /* ================= CONTACT INFO ================= */
  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      title: 'Phone',
      details: (
        <div className="leading-tight">
          <a href="tel:+919000204921" className="block hover:underline">
            +91 9000204921
          </a>
          <a href="tel:+919000204857" className="block hover:underline">
            +91 9000204857
          </a>
        </div>
      ),
      subtitle: 'Mon–Fri 9AM–6PM EST'
    },
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: 'Email',
      details: (
        <div className="leading-tight">
          <a href="mailto:lakshmareddy@luvetha.com" className="block hover:underline">
            lakshmareddy@luvetha.com
          </a>
          <a href="mailto:info@luvetha.com" className="block hover:underline">
            info@luvetha.com
          </a>
        </div>
      ),
      subtitle: '24/7 Email Support'
    },
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      title: 'Location',
      details: 'Vivekananda Nagar, Kukatpally, Hyderabad, Telangana 500057',
      subtitle: 'Remote Services Worldwide'
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: 'Response Time',
      details: 'Within 2 Hours',
      subtitle: 'During Business Hours'
    }
  ];

  /* ================= FORM HANDLERS ================= */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('contact_no', formData.phone);
      formDataToSend.append('message', formData.message);

      const response = await fetch("https://unique-bdqu.onrender.com/contact", {
        method: "POST",
        body: formDataToSend,
      });

      if (!response.ok) throw new Error("Submission failed");

      toast({
        title: "Message Sent!",
        description: "We'll get back to you shortly.",
      });

      setTimeout(() => navigate("/thankyou"), 1200);
      setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">

      {/* ================= HERO ================= */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Let's Build Something <br />
            <span className="text-primary-glow">Amazing Together</span>
          </h1>
          <p className="text-xl leading-relaxed">
            Ready to transform your business with cutting-edge technology solutions?
          </p>
        </div>
      </section>

      {/* ================= CONTACT INFO ================= */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {contactInfo.map((info, i) => (
            <Card
              key={i}
              className="text-center bg-gradient-card border-0 hover:shadow-professional hover:scale-105 transition-all"
            >
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-accent rounded-lg w-fit">
                  {info.icon}
                </div>
                <CardTitle className="text-lg">{info.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="font-semibold text-foreground mb-1">
                  {info.details}
                </div>
                <CardDescription>{info.subtitle}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ================= FOLLOW US ================= */}
        <div className="text-center mt-10">
          <h3 className="text-xl font-semibold mb-4">Follow Us On</h3>
          <div className="flex justify-center gap-6 text-3xl">
            <a href="https://www.instagram.com/luvetha_tech_solutions" target="_blank" className="text-pink-500 hover:scale-110 transition">
              <FaInstagram />
            </a>
            <a href="https://wa.me/919000204921" target="_blank" className="text-green-500 hover:scale-110 transition">
              <FaWhatsapp />
            </a>
            <a href="https://www.youtube.com/@luvethatechsolutions" target="_blank" className="text-red-500 hover:scale-110 transition">
              <FaYoutube />
            </a>
            <a href="https://www.linkedin.com/company/luvetha-tech-solutions-pvt-ltd/" target="_blank" className="text-blue-600 hover:scale-110 transition">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </section>

      {/* ================= CONTACT FORM & WHY CHOOSE US ================= */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* CONTACT FORM */}
          <Card className="bg-gradient-card border-0 shadow-professional">
            <CardHeader>
              <CardTitle className="text-2xl">Send Us a Message</CardTitle>
              <CardDescription>We’ll get back to you shortly.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input name="name" placeholder="Full Name" value={formData.name} onChange={handleInputChange} required />
                  <Input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} required />
                  <Input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} required />
                </div>

                <Textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />

                <Button type="submit" disabled={isSubmitting} className="w-full bg-gradient-primary">
                  {isSubmitting ? "Sending..." : <>Send Message <Send className="ml-2 h-4 w-4" /></>}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* WHY CHOOSE US */}
          <div className="space-y-6">
            {[
              { icon: <MessageSquare className="h-8 w-8 text-primary" />, title: "Quick Response", text: "We respond within 2 hours." },
              { icon: <Users className="h-8 w-8 text-primary" />, title: "Expert Team", text: "Get free consultation from experts." },
              { icon: <Award className="h-8 w-8 text-primary" />, title: "Proven Results", text: "150+ successful projects delivered." }
            ].map((item, i) => (
              <Card key={i} className="bg-gradient-card border-0 shadow-professional">
                <CardHeader className="flex items-center gap-3">
                  {item.icon}
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.text}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;
