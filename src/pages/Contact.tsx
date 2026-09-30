import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", company: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subjectLine = formData.subject
      ? `[${formData.subject}] Message from ${formData.name}`
      : `Message from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany: ${formData.company}\n\n${formData.message}`;
    window.location.href = `mailto:nbecompanyltd@gmail.com?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="relative h-[50vh] min-h-[300px]">
        <img src={hero1} alt="Contact" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/60" />
        <div className="relative z-10 flex items-end h-full pb-12">
          <div className="container">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-primary-foreground">Get In Touch</h1>
            <p className="mt-2 text-primary-foreground/70 text-lg">We'd love to hear from you</p>
          </div>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-20 bg-background">
        <div className="container max-w-3xl">
          <div className="grid gap-6">
            {/* Phone */}
            <div className="flex items-start gap-5 p-6 bg-section-bg rounded-xl">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-primary">Phone</h3>
                <p className="text-muted-foreground text-sm mt-1">Office: +233(0)303970732</p>
                <p className="text-muted-foreground text-sm mt-1">Mobile: 0208645145</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-5 p-6 bg-section-bg rounded-xl">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-primary">Email</h3>
                <p className="text-muted-foreground text-sm mt-1">nbecompanyltd@gmail.com</p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-5 p-6 bg-section-bg rounded-xl">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-green-600">WhatsApp</h3>
                <p className="text-muted-foreground text-sm mt-1">Chat with us on WhatsApp</p>
                <a href="https://wa.me/233244435445" target="_blank" rel="noopener noreferrer" className="text-secondary text-sm font-semibold mt-2 inline-block hover:underline">
                  Message Us →
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-5 p-6 bg-section-bg rounded-xl">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-primary">Location</h3>
                <p className="text-muted-foreground text-sm mt-1">ACP Estate, Star Oil Filling Station, Pokuase - Kwabenya rd</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-section-bg">
        <div className="container max-w-3xl">
          <h2 className="section-heading text-center">Send us a <span className="text-secondary">Message</span></h2>
          <p className="mt-2 text-muted-foreground text-center">Fill out the form below and we'll get back to you as soon as possible.</p>
          
          <form onSubmit={handleSubmit} className="mt-12 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name *" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary" />
              <input type="email" placeholder="Email Address *" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary" />
              <input type="text" placeholder="Company Name" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary" />
            </div>
            <select value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-secondary">
              <option value="">Subject *</option>
              <option value="Project Inquiry">Project Inquiry</option>
              <option value="Consultation Request">Consultation Request</option>
              <option value="Partnership Opportunity">Partnership Opportunity</option>
              <option value="Career Inquiry">Career Inquiry</option>
              <option value="Other">Other</option>
            </select>
            <textarea placeholder="Message *" rows={5} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary resize-none" />
            <button type="submit" className="w-full bg-secondary px-8 py-3 text-secondary-foreground font-semibold rounded-full hover:bg-orange-hover transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 bg-background">
        <div className="container max-w-4xl">
          <h2 className="section-heading text-center">Our <span className="text-secondary">Location</span></h2>
          <div className="mt-8 aspect-video rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=ACP+Star+Oil+Kings+City+Accra+Ghana&zoom=15"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="NBEC Location - ACP Star Oil, Kings City, Accra"
            />
          </div>
          <div className="mt-4 text-center">
            <a
              href="https://maps.app.goo.gl/qVX37CoVNHWKfboC7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary font-semibold hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
