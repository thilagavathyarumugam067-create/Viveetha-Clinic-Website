export const SITE = {
  brand: "Dr.Viveetha Multispeciality Dental Clinic",
  brandFull: "Viveetha Clinic",
  tagline: "Your Family's Dental Clinic",
  phone: "8508502803",
  phoneHref: "tel:+918508502803",
  email: "",
  location: "Somanur Rd, near HP Petrol Bunk, Karumathampatti, Tamil Nadu 641659",
  mapsUrl: "https://www.google.com/search?sca_esv=7212a6473842b760&sxsrf=APpeQnu66FoS9-iyKarmQmzMhWZii7U2JA:1787704399588&q=dr.viveetha+multispeciality+dental+clinic+karumathampatti+address&ludocid=6401485863071310032&sa=X&ved=2ahUKEwiUmc3thb2WAxUTkeEIHfF2EzoQ6BN6BAgvEAI",
  reviewsUrl: "https://www.google.com/search?sca_esv=7212a6473842b760&sxsrf=APpeQnu66FoS9-iyKarmQmzMhWZii7U2JA:1787704399588&q=dr.viveetha+multispeciality+dental+clinic+karumathampatti&ludocid=6401485863071310032",
  facebookUrl: "https://www.facebook.com/search/pages/?q=Dr.%20Viveetha%20Multispeciality%20Dental%20Clinic",
  instagramUrl: "https://www.instagram.com/dr.viveethadentalclinic",
  whatsappNumber: "918508502803",
  whatsappMessage: "Hi, I'd like to book a dental appointment at Viveetha Clinic.",
};

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "About Us", href: "/#about" },
  { label: "Our Journey", href: "/#journey" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
];
