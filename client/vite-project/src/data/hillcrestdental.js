import {
  ClipboardCheck,
  Calendar,
  Crown,
  Smile,
  AlertCircle,
  Sparkles,
  Hammer,
  Stethoscope,
  Scissors,
  Activity,
} from "lucide-react";

export const hillcrestdental = {
  homepage: {
    hero: {
      heading1: "Hillcrest",
      heading2: "Dental",
      heading3: "",
      subheading: "Your Family-Friendly Dentist in Richmond Hill",
      buttonText: "Contact Us",
      bgImg: "/clients/hillcrestdental/1.png",
    },
    clinicInfo: {
      logo: "/clients/hillcrestdental/logo.png",
      ctaText: "View More",
      about:
        "Hillcrest Dental is a family-friendly dentist serving Richmond Hill for over 40 years. Our office is located at Entrance 4 in Hillcrest Mall, making it convenient for the whole family.",
      detailedAbout:
        "Hillcrest Dental is proud to offer a wide range of dental services to our patients. Our team of experienced dental professionals is dedicated to providing you with the highest quality of care. Our clinic is equipped with modern amenities including ceiling TVs in each room, digital x-ray machines, and free Wi-Fi. We employ many in-house dental specialists so we can provide you with the treatment plan that suits your requirements best.",
      difference:
        "We employ many in-house dental specialists — including a periodontist and an endodontist — so we can provide you with the treatment plan that suits your requirements best, all in one convenient location.",
      mission: "Your perfect smile is a click away.",
      values:
        "Family-friendly, professional care that makes every patient feel right at home.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/hillcrestdental/2.png", alt: "" },
        { src: "/clients/hillcrestdental/4.png", alt: "" },
        { src: "/clients/hillcrestdental/6.png", alt: "" },
        { src: "/clients/hillcrestdental/7.png", alt: "" },
        { src: "/clients/hillcrestdental/8.png", alt: "" },
      ],
      aboutImg: "/clients/hillcrestdental/2.png",
      moreAboutUsImg: "/clients/hillcrestdental/5.png",
    },
    doctors: [
      {
        name: "Dr. Frank Catapano",
        credentials: "D.D.S., Founder",
        detailedBio:
          "Dr. Frank Catapano, founder of Hillcrest Dental, is a dedicated dentist with 40 years of experience, practicing in Richmond Hill and King City. A graduate of Western University Dental School (1984), he has extensive training in dental implants and restorations. Specializing in dental implants and cosmetic dentistry, Dr. Catapano prioritizes patient comfort and education.",
        image: "/clients/hillcrestdental/team1.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Dianna Malkin",
        credentials: "Periodontist",
        detailedBio: "",
        image: "/clients/hillcrestdental/team2.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Jonathan Rapp",
        credentials: "Endodontist",
        detailedBio: "",
        image: "/clients/hillcrestdental/team3.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Ajay Plaha",
        credentials: "General D.D.S.",
        detailedBio: "",
        image: "/clients/hillcrestdental/team4.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Amy Tawadrous",
        credentials: "General D.D.S.",
        detailedBio: "",
        image: "/clients/hillcrestdental/team5.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        reviewText: `"I've been a client for over 30 years. Dr. Catapano, the hygienists and administrative staff never disappoint."`,
        patientName: "Rita P.",
      },
      {
        reviewText: `"I can't recommend Dr. Amy enough for anything aesthetic (or any other dental work). She's an artist."`,
        patientName: "Samantha W.",
      },
      {
        reviewText: `"Recently moved and needed a closer dentist. Had my first appointment for cleaning the same day I called. Quick and professional!"`,
        patientName: "Kris M.",
      },
      {
        reviewText: `"Amazing experience at Hillcrest Dental. The team is extremely professional and makes you feel right at home."`,
        patientName: "Joenelle P.",
      },
    ],
    ctaSection: {
      heading: "Ready for Your Best Smile Yet?",
      subheading:
        "Reach out today to schedule your visit with our experienced general dentists and specialists.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Contact Us",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "Meet the Team",
    heroImg: "/clients/hillcrestdental/team.png",
  },
  servicepage: {
    heroHeading: "Our Services",
    heroImg: "/clients/hillcrestdental/services.png",
    services: [
      {
        title: "General Dentistry",
        icon: ClipboardCheck,
        description:
          "From cleanings to wisdom tooth extractions, our general dentistry services help you maintain a healthy, confident smile for the whole family.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "Cosmetic Dentistry",
        icon: Smile,
        description:
          "Veneers, bonding, whitening, and tooth gems — our cosmetic dentistry services help you achieve the smile you've always wanted.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "Invisalign",
        icon: Sparkles,
        description:
          "Discreet clear aligners for straighter teeth, without the look of traditional braces.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Oral Surgery",
        icon: Scissors,
        description:
          "IV sedation, extractions, and wisdom teeth removal, performed with your comfort in mind.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Endodontics",
        icon: Activity,
        description:
          "Root canal therapy with our in-house specialist, to relieve pain and save your natural tooth.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
      {
        title: "Periodontics",
        icon: Stethoscope,
        description:
          "Gum disease treatment with our in-house periodontist, to restore and protect your gum health.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent6.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Implants",
        icon: Hammer,
        description:
          "Durable, natural-looking tooth replacement to renew the function and appearance of your smile.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent7.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Contact Us",
      href: "/contact-us/",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or services, our Richmond Hill team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Contact \n Us \n Today",
    heroImg: "/clients/hillcrestdental/book.png",
  },
  Footer: {
    clinicName: "Hillcrest Dental",
    year: "2026",
    monToFri: "8:30 AM - 7:00 PM",
    satToSun: "Closed",
    location: "9350 Yonge Street – Entrance 4, Richmond Hill, ON L4C 5G2",
    email: "info@hillcrest-dental.com",
    tel: "905-883-0411",
    ctaText: "Contact Us",
    instaLink: "https://www.instagram.com/hillcrestdentalsmiles/",
    fbLink: "https://www.facebook.com/hillcrestdental/",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2877.037710944563!2d-79.43998452525153!3d43.85504703935474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2ba32ac31c6f%3A0x4ea952a3f7a6cb35!2sHillcrest%20Dental!5e0!3m2!1sen!2s!4v1785941622739!5m2!1sen!2s",
  },
  practiceInfo: {
    heading: "Family-friendly dentistry in Richmond Hill, ON",
    subHeading:
      "Hillcrest Dental has served Richmond Hill for over 40 years, led by founder Dr. Frank Catapano and a team of general dentists and in-house specialists.",
    section1Heading: "What Sets Hillcrest Dental Apart",
    section1List: [
      "Founded by Dr. Frank Catapano, who has 40 years of experience and specializes in dental implants and cosmetic dentistry.",
      "A large team of general dentists alongside in-house specialists, including a periodontist and an endodontist.",
      "Conveniently located at Entrance 4 in Hillcrest Mall, Richmond Hill.",
      "Modern amenities including ceiling TVs in each room, digital x-ray machines, and free Wi-Fi.",
      "A wide range of services, including general dentistry, cosmetic dentistry, Invisalign, oral surgery, endodontics, periodontics, dental implants, and dental emergencies.",
    ],
    section2Heading: "Patient Resources & Contact",
    section2List: [
      "Reach the office by phone at 905-883-0411 or by email at info@hillcrest-dental.com.",
      "Open Monday through Thursday 8:30 AM - 7:00 PM, Friday 8:00 AM - 5:00 PM, and Saturday 8:30 AM - 2:00 PM; closed Sundays.",
      "Please call our office with any questions or to schedule your next appointment.",
    ],
    heroImg: "/clients/hillcrestdental/patientInfo.png",
  },
};

export default hillcrestdental;
