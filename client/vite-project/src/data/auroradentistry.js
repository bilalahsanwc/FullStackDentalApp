import {
  ClipboardCheck,
  Calendar,
  Crown,
  Smile,
  Sparkles,
  Scissors,
  Hammer,
  Stethoscope,
} from "lucide-react";

const auroradentistry = {
  homepage: {
    hero: {
      heading1: "Aurora",
      heading2: "Dentistry",
      heading3: "",
      subheading: "Free Your Smile.",
      buttonText: "Book Your Appointment",
      bgImg: "/clients/auroradentistry/1.png",
    },
    clinicInfo: {
      logo: "/clients/auroradentistry/logo.png",
      ctaText: "View More",
      about:
        "Our ultimate goal at Aurora Dentistry is to see all our patients walk out with a healthier smile. We work with you so you understand all your possible treatment options and what fits your needs. Our caring staff will ensure you have the best experience possible.",
      detailedAbout:
        "At Aurora Dentistry, we provide more than advanced clinical skills and state-of-the-art equipment. We establish lasting relationships with our patients, based upon mutual trust and open communication. We invite your questions and value any suggestions you may have. Working together, we can help you attain the smile you've always wanted. \n\n Our family focused dental practice is your one stop place for all your dental needs, serving families from Allen, McKinney, Plano, or Frisco and the greater DFW area. We accept most major insurance plans and offer financing through CareCredit.",
      difference:
        "Dr. Stephanie YaoLiu Zhu has proudly served patients throughout the DFW area since 2011, and Dr. Seema Patel has been caring for patients in the Dallas–Fort Worth area since 2001. Together with Dr. Arnela Dizdarevic, our doctors bring diverse training from across the country to provide comprehensive, personalized dental care.",
      mission:
        "It is our privilege to care not only for your smile, but for the person behind it — to listen, earn your trust, and help you feel genuinely understood, comfortable, and cared for at every visit.",
      values:
        "Listening, understanding, and clear communication are the foundations of exceptional dental care. We believe that taking the time to understand each patient's unique needs leads to healthier smiles and better long-term outcomes.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/auroradentistry/2.png", alt: "" },
        { src: "/clients/auroradentistry/3.png", alt: "" },
        { src: "/clients/auroradentistry/4.png", alt: "" },
        { src: "/clients/auroradentistry/6.png", alt: "" },
      ],
      aboutImg: "/clients/auroradentistry/2.png",
      moreAboutUsImg: "/clients/auroradentistry/5.png",
    },
    doctors: [
      {
        name: "Dr. Stephanie YaoLiu Zhu",
        credentials: "D.D.S.",
        detailedBio:
          "Dr. Zhu has proudly served patients throughout the DFW area since 2011. Her extensive dental education took her from coast to coast before she opened Aurora Dentistry in McKinney, Texas. She earned her bachelor's degree in Chemistry from the University of California, Berkeley, followed by her Doctor of Dental Surgery degree and Advanced Education in General Dentistry certificate from the University at Buffalo School of Dental Medicine. During her training, Dr. Zhu received a scholarship for outstanding clinical achievement, earned commendations for academic excellence, and served as a part-time assistant instructor in an indirect restorations course. She also completed an externship in the postgraduate periodontics program at Harvard School of Dental Medicine, further expanding her knowledge of comprehensive dental care. Dr. Zhu is passionate about improving oral health, creating beautiful smiles, and making every dental visit as comfortable as possible. She genuinely enjoys building lasting relationships with her patients and believes that listening, understanding, and clear communication are the foundations of exceptional dental care.",
        image: "/clients/auroradentistry/team1.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Seema Patel",
        credentials: "D.D.S.",
        detailedBio:
          "Dr. Seema Patel has been caring for patients in the Dallas–Fort Worth area since 2001. She believes that great dentistry is about more than healthy teeth — it's about helping people feel comfortable, confident, and cared for. By focusing on prevention and education, she helps patients build a strong foundation for lifelong oral health. After earning her undergraduate degree from The University of Texas at Austin, Dr. Patel graduated from Baylor College of Dentistry in 2001. Her favorite part of practicing dentistry is getting to know her patients and building lasting relationships. Known for her gentle approach and genuine care, Dr. Patel strives to make every visit a positive one. When she's not in the office, Dr. Patel enjoys traveling, spending time outdoors, watching movies, and making memories with her family and friends.",
        image: "/clients/auroradentistry/team3.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Arnela Dizdarevic",
        credentials: "D.M.D.",
        detailedBio:
          "Dr. Arnela Dizdarevic earned her bachelor's degree in Biology from Texas Woman's University before completing her Doctor of Dental Medicine degree at Midwestern University College of Dental Medicine–Arizona. She is passionate about providing comprehensive dental care and believes that taking the time to understand each patient's unique needs leads to healthier smiles and better long-term outcomes. Dr. Dizdarevic strives to create a comfortable, welcoming environment where patients feel heard, informed, and confident in their treatment. Outside the office, she enjoys spending time with family and friends, baking, listening to audiobooks, and taking walks with her Mini Australian Shepherd, Jax.",
        image: "/clients/auroradentistry/team2.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        reviewText: `"I have had several dentists over the years and Dr. Liu is extraordinary and the best dentist I have ever had. She is super smart, meticulous, thorough, and very knowledgeable. The professional standards that she sets for herself and her staff are at the highest level.
"`,
        patientName: "Betty D.",
      },
      {
        reviewText: `"The most professional, details oriented, and warm-hearted dentist in town! Dr. Liu had the extensive training and certification to take the most challenging dental problems. She is very approachable and kids all love her! She has amazing staff taking care all the details too, you feel welcomed immediately when you walk in the clinic. Highly recommended!!!
"`,
        patientName: "Roy S.",
      },
    ],
    ctaSection: {
      heading: "Ready to Free Your Smile?",
      subheading:
        "From teeth whitening and braces to dental implants and root canal therapy, our McKinney team is here to help patients from Allen, Plano, Frisco, and the greater DFW area.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Book Your Appointment",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "Our Team",
    heroImg: "/clients/auroradentistry/team.png",
  },
  servicepage: {
    heroHeading: "Dental Services",
    heroImg: "/clients/auroradentistry/services.png",
    services: [
      {
        title: "Teeth Whitening",
        icon: Sparkles,
        description:
          "How does a whiter smile in about an hour sound? Treat yourself to a whiter smile today.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "Braces",
        icon: Smile,
        description:
          'The "invisible" & "clear" alternative to traditional metal braces. Custom trays or clear brackets ordered just for you. Call for a free consultation appointment today.',
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "Teeth Cleaning and Polishing",
        icon: ClipboardCheck,
        description:
          "Regular visits to your dentist for a teeth cleaning are essential to good oral health. There are different procedures available depending on the severity.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Porcelain Veneers",
        icon: Crown,
        description:
          "Whether your teeth are stained or discolored, broken, or malformed, they may be treated with porcelain veneers.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Crowns & Dentures",
        icon: Crown,
        description:
          "Dental crowns are fixed covers or caps that structurally support teeth and can be gold or tooth colored. We also offer complete dentures, partial dentures, and denture repair and replacement at a great price.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Surgery",
        icon: Scissors,
        description:
          "Whether it's the removal of teeth, root tips, unhealthy gums, or the placing of implants or bone grafts, we make dental surgery available to you at Aurora Dentistry.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent6.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Implants and Bridges",
        icon: Hammer,
        description:
          "Consider getting a dental implant or bridge at Aurora Dentistry for a missing tooth or teeth. Call us for a free consultation today.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent7.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Book Your Appointment",
      href: "/contact-us.html",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or services, our McKinney team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Book \n Your \n Appointment",
    heroImg: "/clients/auroradentistry/book.png",
  },
  Footer: {
    clinicName: "Aurora Dentistry",
    year: "2026",
    monToFri: "9 AM – 5 PM",
    satToSun: "Closed",
    location: "1800 S. Independence Pkwy, Suite 100, McKinney, TX 75072",
    email: "info@Aurora-Dentistry.com",
    tel: "(214) 592-9090",
    ctaText: "Book Your Appointment",
    instaLink: "",
    fbLink: "",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3338.9992475544905!2d-96.75372392592836!3d33.18789046287808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c3e20207c074b%3A0xcd12ef7913d28e61!2sAurora%20Dentistry!5e0!3m2!1sen!2s!4v1785995223126!5m2!1sen!2s",
  },
  practiceInfo: {
    heading: "Family-focused dentistry in McKinney, TX",
    subHeading:
      "Aurora Dentistry, led by Dr. Stephanie YaoLiu Zhu, Dr. Seema Patel, and Dr. Arnela Dizdarevic, provides comprehensive dental care for families from Allen, McKinney, Plano, Frisco, and the greater DFW area.",
    section1Heading: "What Sets Aurora Dentistry Apart",
    section1List: [
      "Dr. Stephanie YaoLiu Zhu has served patients throughout the DFW area since 2011 and completed advanced training at the University at Buffalo School of Dental Medicine and an externship at Harvard School of Dental Medicine.",
      "Dr. Seema Patel has cared for patients in the Dallas–Fort Worth area since 2001, graduating from Baylor College of Dentistry.",
      "Dr. Arnela Dizdarevic brings additional training from Midwestern University College of Dental Medicine–Arizona.",
      "A comprehensive range of services, including teeth whitening, braces, cleanings, veneers, crowns, dentures, dental surgery, implants, bridges, and root canal therapy.",
      "A dedicated hygienist, Jeanny Nguyen, with nearly two decades of experience.",
      "We accept most major insurance plans and offer financing through CareCredit.",
    ],

    section2Heading: "Patient Resources & Insurance",

    section2List: [
      "We accept most major insurance plans.",
      "Financing is available through CareCredit for qualified patients.",
      "New patients can find helpful information on our New Patients page prior to their first visit.",
      "Please call our office with any questions or to schedule your next appointment.",
    ],
    heroImg: "/clients/auroradentistry/patientInfo.png",
  },
};

export default auroradentistry;
