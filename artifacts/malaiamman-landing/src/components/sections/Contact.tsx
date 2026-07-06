import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import logoPath from "@/assets/logo.png";

export function Contact() {
  const WHATSAPP_NUMBER = "+919535179856";
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=Hello%20Malaiamman%20Agencies,%20I%20would%20like%20to%20enquire%20about%20wholesale%20partnership.`;

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          
          {/* Contact Info */}
          <div>
            <div className="mb-10">
              <h2 className="text-sm font-bold tracking-[0.3em] text-secondary uppercase mb-4">Get In Touch</h2>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Start a Partnership</h3>
              <p className="text-muted-foreground text-lg">
                Whether you run a large supermarket chain or a wholesale distribution business, we can supply the finest pooja materials at scale.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary-foreground text-lg mb-1">Head Office</h4>
                  <p className="text-muted-foreground">Avenue Road<br />Bangalore, Karnataka, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center shrink-0">
                  <Phone className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary-foreground text-lg mb-1">Phone</h4>
                  <p className="text-muted-foreground">+91 (080) 1234-5678</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center shrink-0">
                  <Mail className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary-foreground text-lg mb-1">Email</h4>
                  <p className="text-muted-foreground">enquiries@malaiamman.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold tracking-wide flex items-center gap-2 h-14 px-8"
                asChild
                data-testid="button-whatsapp"
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card/40 backdrop-blur-md border border-border/80 p-5 sm:p-8 md:p-10 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
            
            <h4 className="text-2xl font-serif font-bold text-primary-foreground mb-6">Send an Enquiry</h4>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-muted-foreground">First Name</label>
                  <Input id="firstName" placeholder="John" className="bg-background/50" data-testid="input-firstname" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-muted-foreground">Last Name</label>
                  <Input id="lastName" placeholder="Doe" className="bg-background/50" data-testid="input-lastname" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="company" className="text-sm font-medium text-muted-foreground">Company / Store Name</label>
                <Input id="company" placeholder="Acme Retail" className="bg-background/50" data-testid="input-company" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-muted-foreground">Phone Number</label>
                <Input id="phone" type="tel" placeholder="+91" className="bg-background/50" data-testid="input-phone" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your requirements..." 
                  className="min-h-[120px] bg-background/50"
                  data-testid="input-message" 
                />
              </div>
              
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-4" data-testid="button-submit-enquiry">
                Submit Enquiry
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background pt-16 pb-8 relative z-10">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          
          <div className="flex items-center gap-4">
            <img src={logoPath} alt="Malaiamman Logo" className="w-16 h-16 opacity-80" />
            <div>
              <h3 className="font-serif font-bold text-xl text-foreground">Malaiamman Agencies</h3>
              <p className="text-sm font-medium text-secondary uppercase tracking-widest">Since 1930</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8 text-sm font-medium text-muted-foreground">
            <a href="#story" className="hover:text-primary transition-colors">Story</a>
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#partner" className="hover:text-primary transition-colors">Partners</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>

        </div>
        
        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground/60 gap-4 text-center md:text-left">
          <p>© {new Date().getFullYear()} Malaiamman Agencies. All rights reserved.</p>
          <p>Avenue Road, Bangalore.</p>
        </div>
      </div>
    </footer>
  );
}
