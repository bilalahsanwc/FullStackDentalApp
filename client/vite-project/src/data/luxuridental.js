import {
  ClipboardCheck,
  Calendar,
  Sparkles,
  Crown,
  Moon,
  Stethoscope,
  Activity,
} from "lucide-react";

const luxuridental = {
  homepage: {
    hero: {
      heading1: "Luxuri",
      heading2: "Dental",
      heading3: "",
      subheading: "Luxuri is the Way You Feel.",
      buttonText: "Book Now",
      bgImg: "/clients/luxuridental/1.png",
    },
    clinicInfo: {
      logo: "/clients/luxuridental/logo.png",
      ctaText: "View More",
      about:
        "Looking for a cosmetic dentist you'll love? Luxuri Dental offers gentle, high-quality care with advanced technology and a relaxing, spa-like experience. Founded by Dr. Melissa Santilli, Luxuri Dental combines advanced digital technology, precision craftsmanship, and a truly personal approach to deliver results you can see and feel.",
      detailedAbout:
        "Here's the truth about smiles: most people aren't born with the perfect one, but everyone deserves it. At Luxuri Dental, we believe that a confident smile isn't just about looks — it's about health, trust, and transformation. From subtle touch-ups to full smile makeovers, we combine advanced digital technology, precision craftsmanship, and a truly personal approach to deliver results you can see and feel. \n\n We're not a corporate chain, and we never hide behind marketing buzzwords. At Luxuri Dental, you see exactly what we see — before, during, and after your treatment — because we believe your smile story should be as authentic as the care you receive. \n\n Whatever kind of dentist you need — general, cosmetic, orthodontic, or emergency — you'll find a great one at Luxuri. Each dentist has been hand-selected and undergoes a rigorous training program to learn how to become a Luxuri dentist.",
      difference:
        "Not everyone makes it through our rigorous and exhausting training program, but those who do, you can trust with your dental health. We offer easy, affordable financing plans and accept PPO dental insurance.",
      mission:
        "Dr. Santilli is passionate about the life-changing power of smile transformations — from fixing a small chip to restoring the full health, function, and beauty of a lasting smile.",
      values:
        "Your smile story should be as authentic as the care you receive. We believe a confident smile isn't just about looks — it's about health, trust, and transformation.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/luxuridental/2.png", alt: "" },
        { src: "/clients/luxuridental/3.png", alt: "" },
        { src: "/clients/luxuridental/4.png", alt: "" },
      ],
      aboutImg: "/clients/luxuridental/2.png",
      moreAboutUsImg: "/clients/luxuridental/5.png",
    },
    doctors: [
      {
        name: "Dr. Melissa Santilli",
        credentials: "Founder of Luxuri Dental",
        detailedBio:
          "Dr. Melissa Santilli is the proud mother of four children with her husband, Jeremy. A graduate of Johns Hopkins University, she developed an early passion for neuroscience, learning, and child development, with a focus on helping children improve reading and math comprehension. Outside the operatory, Dr. Santilli shares her love of education through her YouTube channel, @DoctorTingTing, where she creates engaging videos that inspire kids to read and explore fun stories. When she's not creating smiles, Dr. Santilli treasures time with her family — hiking the valleys of Utah and making memories at Disney World, their favorite getaway. Dr. Santilli is passionate about the life-changing power of smile transformations, from fixing a small chip to restoring the full health, function, and beauty of a lasting smile.",
        image: "/clients/luxuridental/team1.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        reviewText: `"Been getting treated here for 3 years now. Always taken care of exceptionally well. Making my smile come back to life in every visit!"`,
        patientName: "Erick",
      },
      {
        reviewText: `"Friendly staff, great dentists. They do try to up sell, but are not pushy if you decline. I find it helpful to know about the service offerings. I haven’t had any of the insurance problems other reviewers are claiming. All positive experiences for me overall.
"`,
        patientName: "Edmundo M.",
      },
    ],
    ctaSection: {
      heading: "Ready to Elevate Your Smile?",
      subheading:
        "From general and cosmetic dentistry to Invisalign, oral surgery, and emergency care, Luxuri Dental locations are here to help you love your smile.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Book Now",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "About Us",
    heroImg: "/clients/luxuridental/team.png",
  },
  servicepage: {
    heroHeading: "Procedures",
    heroImg: "/clients/luxuridental/services.png",
    services: [
      {
        title: "General Dentistry",
        icon: ClipboardCheck,
        description:
          "Extractions, teeth cleaning, digital X-rays, oral exams, tooth-colored fillings, pediatric dentistry, scaling and root planing, and night guards to meet your everyday dental needs.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "Cosmetic Dentistry",
        icon: Sparkles,
        description:
          "In-office teeth whitening, Invisalign teeth straightening, porcelain veneers, and smile makeovers to enhance the health, wellness, and cosmetic appeal of your smile.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "Restorative Dentistry",
        icon: Crown,
        description:
          "Dental bridges and dental crowns to repair and restore damaged or missing teeth.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Sedation Dentistry",
        icon: Moon,
        description:
          "Conscious IV sedation to help keep patients comfortable during more involved dental procedures.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Endodontics",
        icon: Stethoscope,
        description:
          "Root canal therapy to relieve pain and help save a tooth affected by infection or decay.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
      {
        title: "Periodontics",
        icon: Activity,
        description:
          "Bone grafting to help support and restore the structure of the jaw and gums.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent6.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Book Now",
      href: "/locations",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our services, find a Luxuri Dental location near you.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Book \n Your \n Appointment",
    heroImg: "/clients/luxuridental/book.png",
  },
  Footer: {
    clinicName: "Luxuri Dental",
    year: "2026",
    monToFri: "8AM - 5PM",
    satToSun: "Closed",
    location: "10910 N Central Expy Ste 100, Dallas, TX 75231",
    email: "jeremy@luxuridental.com",
    tel: "(940) 228-2250",
    ctaText: "Book Now",
    instaLink: "https://www.instagram.com/luxuridental/",
    fbLink: "https://www.facebook.com/p/Luxuri-Dental-61572646171826/",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3350.025290937174!2d-96.77097122594432!3d32.8974995778218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c21679050fed9%3A0x756a514421c197dd!2sLuxuri%20Dental!5e0!3m2!1sen!2s!4v1786346311103!5m2!1sen!2s",
  },
  practiceInfo: {
    heading: "Elevated, personalized dentistry at Luxuri Dental locations",
    subHeading:
      "Luxuri Dental, founded by Dr. Melissa Santilli, combines advanced digital technology, precision craftsmanship, and a personal approach across multiple locations.",
    section1Heading: "What Sets Luxuri Dental Apart",
    section1List: [
      "Founded by Dr. Melissa Santilli, a graduate of Johns Hopkins University with a passion for child development and education.",
      "Every dentist is hand-selected and completes a rigorous training program to become a Luxuri dentist.",
      "A comprehensive range of services, including general, cosmetic, restorative, sedation, endodontic, and periodontal dentistry.",
      "Not a corporate chain — a personal, transparent approach where patients see exactly what the dentist sees before, during, and after treatment.",
      "Easy, affordable financing plans available.",
      "Multiple locations — visit the Locations page to find the Luxuri Dental office nearest you.",
    ],

    section2Heading: "Patient Resources & Insurance",

    section2List: [
      "Please visit our Insurances Accepted page to learn more about accepted insurance plans, including PPO dental insurance.",
      "Ask about our easy, affordable financing options.",
      "New patients can complete forms in advance of their visit through our Patient Forms page.",
      "Please call our office with any questions or to find a location near you.",
    ],
    heroImg: "/clients/luxuridental/patientInfo.png",
  },
};

export default luxuridental;
