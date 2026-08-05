import {
  ClipboardCheck,
  Calendar,
  Smile,
  Stethoscope,
  Scissors,
  Crown,
} from "lucide-react";

const morrisbraces = {
  homepage: {
    hero: {
      heading1: "Morris",
      heading2: "Orthodontics",
      heading3: "",
      subheading: "Your Sumner County Orthodontist.",
      buttonText: "Request Appointment",
      bgImg: "/clients/morrisbraces/1.png",
    },
    clinicInfo: {
      logo: "/clients/morrisbraces/logo.png",
      ctaText: "View More",
      about:
        "At Morris Orthodontics, Dr. J. Richard Morris Jr. provides personalized orthodontic treatments for children, teens, and adults in Hendersonville, Tennessee, and the surrounding areas of Sumner County, including Gallatin and Goodlettsville, using modern options designed to improve alignment, bite function, and long-term oral health.",
      detailedAbout:
        "Whether you are exploring braces, Invisalign® clear aligners, early orthodontic care for your child, or retainers after treatment, our team will help you understand your options and choose a plan that fits your smile, lifestyle, and goals. \n\n Dr. Morris recommends that children have an orthodontic evaluation around age 7 or 8. Most children do not need treatment right away, but an early visit allows our team to monitor jaw growth, tooth eruption, and bite development so treatment can be recommended at the right time if it becomes necessary. \n\n Dr. Morris was the first orthodontist in Sumner County to offer 3D scanning, replacing goopy impression molds with a more comfortable digital process.",
      difference:
        'Dr. Morris is a Vanderbilt-trained orthodontist with a degree in engineering from Georgia Tech and a Doctor of Dental Medicine degree from the Medical College of Georgia. He has been voted "Best Orthodontist in Sumner County" on more than 10 occasions by local publications and has been recognized as one of the top 5% of Invisalign® Providers in Tennessee and one of the top 10% in the nation.',
      mission:
        "I feel blessed to have the opportunity to make such a positive impact on the lives of my patients. Helping to create beautiful smiles for people of all ages is incredibly satisfying, and there is nothing more rewarding than seeing a patient's smile on the day their braces are removed.",
      values:
        "Our approach is conservative — we will inform parents when their children should delay treatment to ensure the ideal time frame for orthodontic success, and we keep our patients at the center of everything we do.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/morrisbraces/2.png", alt: "" },
        { src: "/clients/morrisbraces/3.png", alt: "" },
        { src: "/clients/morrisbraces/4.png", alt: "" },
        { src: "/clients/morrisbraces/5.png", alt: "" },
        { src: "/clients/morrisbraces/6.png", alt: "" },
        { src: "/clients/morrisbraces/7.png", alt: "" },
      ],
      aboutImg: "/clients/morrisbraces/2.png",
      moreAboutUsImg: "/clients/morrisbraces/5.png",
    },
    doctors: [
      {
        name: "Dr. J. Richard Morris, Jr.",
        credentials: "D.M.D.",
        detailedBio:
          'Dr. Morris has been voted "Best Orthodontist in Sumner County" in Nashville Parent, the Hendersonville Star News, the Hendersonville Standard, and the Gallatin News Examiner on over 10 separate occasions. \n\n  He has also been recognized as one of the top 5% of Invisalign® Providers in Tennessee and one of the top 10% in the nation. As a Vanderbilt-trained orthodontist with a Georgia Tech degree in engineering and a Doctor of Dental Medicine degree from the Medical College of Georgia, he has drawn upon his diverse background to create a Mac-based digital practice that utilizes cutting-edge technology in the treatment of children and adults. His approach is conservative, and he will inform parents when their children should delay treatment to ensure the ideal time frame for orthodontic success. He has been honored to treat numerous patients in the entertainment and music industries.',
        image: "/clients/morrisbraces/team1.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        patientName: "Deysi F.",
        reviewText: `"I’m so grateful to Dr. Morris and his wonderful staff for their care and dedication throughout the years. Their kindness made every visit a great experience. Thanks to them, I now have a smile I absolutely love. Thank you, Morris Orthodontics, for such an amazing transformation!
"`,
      },
      {
        patientName: "Sherry F.",
        reviewText: `"Would absolutely recommend. I was told by other orthodontists that my advanced anterior open bite would not be fixed without getting metal braces and fixed metal rods inserted into my gums and quoted me thousands of dollars more than what I have paid using Morris. My teeth are so beautiful, and that’s something I never thought I would have. I encourage you to come see him if you are in need of an orthodontist!
"`,
      },
    ],
    ctaSection: {
      heading: "Ready to Start Your Smile Journey?",
      subheading:
        "Whether you're exploring braces, Invisalign® clear aligners, or early orthodontic care for your child, our Hendersonville team is here to help you find the right treatment plan.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Request Appointment",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "Meet Dr. Morris",
    heroImg: "/clients/morrisbraces/team.png",
  },
  servicepage: {
    heroHeading: "Our Treatments",
    heroImg: "/clients/morrisbraces/services.png",
    services: [
      {
        title: "Braces",
        icon: Smile,
        description:
          "Braces remain a reliable option for precise tooth movement, helping correct crowded, crooked, or spaced teeth as well as bite problems. We offer traditional braces, clear braces, and self-ligating braces.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "Invisalign® & Clear Aligners",
        icon: Crown,
        description:
          "Dr. Morris is an Elite Invisalign® Provider, ranking in the top 10% in the nation and top 5% in Tennessee. We offer Invisalign for adults and Invisalign Teen, along with other clear aligner options for a more discreet treatment.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "Two-Phase & Early Orthodontic Treatment",
        icon: ClipboardCheck,
        description:
          "Dr. Morris recommends children have an orthodontic evaluation around age 7 or 8. Early visits allow our team to monitor jaw growth, tooth eruption, and bite development, using treatments such as dentofacial orthopedics, functional orthodontics (Herbst appliance), and palatal expanders when needed.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "TMJ Treatment & Orthognathic Surgery",
        icon: Stethoscope,
        description:
          "For patients with more complex bite or jaw concerns, we offer TMJ treatment and can coordinate orthognathic (jaw) surgery to correct significant misalignments between the upper and lower jaws.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Retainers & Emergency Orthodontic Care",
        icon: Scissors,
        description:
          "After treatment, retainers help keep your new smile in place. We also offer emergency orthodontic care for issues that arise with braces or appliances between regular visits.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Request Appointment",
      href: "/contact/",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or treatment options, our Hendersonville team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Book \n Your \n Appointment",
    heroImg: "/clients/morrisbraces/book.png",
  },
  Footer: {
    clinicName: "Morris Orthodontics",
    year: "2026",
    monToFri: "8AM - 5PM",
    satToSun: "Closed",
    location: "207A Indian Lake Blvd., Hendersonville, TN 37075",
    email: "admin@morrisbraces.com",
    tel: "(615) 431-2787",
    ctaText: "Request Appointment",
    instaLink: "https://www.instagram.com/morrisbraces",
    fbLink: "https://www.facebook.com/morrisbraces",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7107.326913375299!2d-86.60516923135187!3d36.31892918905596!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x3811d234dc418b5a!2sMorris%20Orthodontics!5e0!3m2!1sen!2sus!4v1579894811582!5m2!1sen!2sus",
  },
  practiceInfo: {
    heading: "Sumner County's trusted orthodontist in Hendersonville, TN",
    subHeading:
      "Morris Orthodontics, led by Dr. J. Richard Morris Jr., has been voted Best Orthodontist in Sumner County on more than 10 occasions and is Sumner County's only Invisalign Platinum Orthodontist.",
    section1Heading: "What Sets Morris Orthodontics Apart",
    section1List: [
      "Dr. J. Richard Morris Jr. is a Vanderbilt-trained orthodontist with a Georgia Tech engineering degree and a Doctor of Dental Medicine degree from the Medical College of Georgia.",
      'Voted "Best Orthodontist in Sumner County" on more than 10 separate occasions.',
      "Recognized as one of the top 5% of Invisalign® Providers in Tennessee and top 10% in the nation.",
      "The first orthodontist in Sumner County to offer 3D scanning, replacing traditional impression molds with a more comfortable digital process.",
      "A comprehensive range of orthodontic treatments, including braces, Invisalign, two-phase treatment, TMJ treatment, orthognathic surgery, and retainers.",
      "A strong commitment to community involvement through the Morris Orthodontics Volunteer Program and dental mission work.",
    ],

    section2Heading: "Patient Resources & Insurance",

    section2List: [
      "Please visit our Financial Options page for details on payment plans and accepted insurance.",
      "New patients can complete forms in advance of their visit through our New Patient Forms page.",
      "A free initial consultation is available — call our office to schedule.",
      "Virtual consultations are available through our Virtual Consultation page for patients who prefer to start remotely.",
    ],
    heroImg: "/clients/morrisbraces/patientInfo.png",
  },
};

export default morrisbraces;
