import {
  ClipboardCheck,
  Calendar,
  Crown,
  AlertCircle,
  Sparkles,
  Hammer,
  Stethoscope,
  Scissors,
} from "lucide-react";

const rockhillsdentalcare = {
  homepage: {
    hero: {
      heading1: "Rock",
      heading2: "Hills",
      heading3: "Dental Care",
      subheading: "Comprehensive Care for Your Overall Wellness.",
      buttonText: "Schedule with Us",
      bgImg: "/clients/rockhillsdentalcare/1.png",
    },
    clinicInfo: {
      logo: "/clients/rockhillsdentalcare/logo.png",
      ctaText: "View More",
      about:
        "You deserve a healthy, beautiful smile — the team at Rock Hills Dental Care, led by Dr. Samantha J. Simon and Dr. David L. Smith, provides personalized care solutions to help you get the smile you've always wanted.",
      detailedAbout:
        "Our team is passionate about turning dental visits into positive experiences — one healthy smile at a time. We are committed to making sure you are comfortable and relaxed during your appointment and always feel welcome in our office. \n\n Rock Hills Dental Care is a member of the Orahh Care Dental Community, which was selected by AARP for its commitment to accessible, comprehensive care and exceptional patient experiences. Dental services are provided by independent dentists; Orahh Care Dental Community is a brand owned by Heartland Dental LLC, which provides administrative and business support services to the practice.",
      difference:
        "Whether you need preventative care or want to correct your smile with cosmetic dentistry services, we are here to help you achieve your smile goals, with a wide range of services to help you restore or maintain your perfect smile.",
      mission:
        "Our team was built with a shared goal — to give patients their dream smile, turning dental visits into positive experiences one healthy smile at a time.",
      values:
        "Comfort, relaxation, and a warm welcome for every patient who walks through our door.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/rockhillsdentalcare/2.png", alt: "" },
        { src: "/clients/rockhillsdentalcare/3.png", alt: "" },
        { src: "/clients/rockhillsdentalcare/4.png", alt: "" },
        { src: "/clients/rockhillsdentalcare/6.png", alt: "" },
      ],
      aboutImg: "/clients/rockhillsdentalcare/2.png",
      moreAboutUsImg: "/clients/rockhillsdentalcare/5.png",
    },
    doctors: [
      {
        name: "Dr. David L. Smith",
        credentials: "D.D.S.",
        detailedBio:
          "Dr. David L. Smith, DDS, is one of the dentists at Rock Hills Dental Care. A detailed biography was not available on the practice website at the time of writing — please check the practice's Meet the Team page for the most current information.",
        image: "/clients/rockhillsdentalcare/team1.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Samantha J. Simon",
        credentials: "D.D.S.",
        detailedBio:
          '"We are committed to making sure you are comfortable and relaxed during your appointment and always feel welcome in our office!" A more detailed biography and education information were not available on the practice website at the time of writing.',
        image: "/clients/rockhillsdentalcare/team2.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        patientName: "Nick H.",
        reviewText: `"The folks @ Rock Hills Dental Care were great!! I had a tooth that got chipped the day prior & they were able to see me the next day & fix my tooth.. Dr Patel was awesome & double checked everything for me.. The front desk receptionist Mrs Drea was also wonderful in taking care of me & friendly conversation..
It was great to get things taking care of asap since I was only in town for a few days for work..
Thank y'all so much"`,
      },
      {
        patientName: "Peter J.",
        reviewText: `"The staff is kind and always keeps it real. They exhibit true expertise and ensure you're taken care of. I look forward to my visits and always have the best conversations with everyone! 10/10 would recommend coming here!!
"`,
      },
    ],
    ctaSection: {
      heading: "Ready for Your Best Smile Yet?",
      subheading:
        "Whether you need preventative care or want to correct your smile with cosmetic dentistry services, our Hendersonville team is here to help you achieve your smile goals.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Schedule with Us",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "Meet Our Team",
    heroImg: "/clients/rockhillsdentalcare/team.png",
  },
  servicepage: {
    heroHeading: "Our Services",
    heroImg: "/clients/rockhillsdentalcare/services.png",
    services: [
      {
        title: "Cosmetic Dentistry",
        icon: Sparkles,
        description:
          "We offer a variety of cosmetic dental treatments to enhance your beautiful smile, including smile makeovers, tooth bonding, and veneers.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Problems",
        icon: AlertCircle,
        description:
          "If you are experiencing dental problems or pain, please call our office immediately. We offer emergency dental care and treatment for tooth sensitivity and other dental issues. For true medical emergencies, please call 911.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "Preventative Oral Health",
        icon: ClipboardCheck,
        description:
          "Preventative dental care helps maintain good oral health and can help prevent many oral conditions from developing, including mouth guards, dental cleanings & checkups, and sealants.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Periodontics",
        icon: Stethoscope,
        description:
          "We use the latest techniques and technology to identify and effectively treat periodontal disease as early as possible, including bone grafting, gum disease treatment, and laser assisted periodontal therapy (LAPT).",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "Restorative Dentistry",
        icon: Crown,
        description:
          "Restorative dentistry can repair and restore your smile, leaving you with a smile you love, including dentures, bridges, and crowns.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
      {
        title: "Oral Surgery",
        icon: Scissors,
        description:
          "If your mouth has been severely damaged by oral trauma, decay, or infection, we can perform oral surgery to correct the issue, including extractions, wisdom tooth removal, and bone grafting.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent6.png",
        ctaText: "Learn More",
      },
      {
        title: "General Dental Services",
        icon: Hammer,
        description:
          "A range of essential dental treatments to help you maintain healthy teeth and gums for long-term oral health, including individual dental implants.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent7.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Schedule with Us",
      href: "/make-appointment",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or services, our Hendersonville team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Book \n Your \n Appointment",
    heroImg: "/clients/rockhillsdentalcare/book.png",
  },
  Footer: {
    clinicName: "Rock Hills Dental Care",
    year: "2026",
    monToFri: "7:30AM - 4:30PM",
    satToSun: "Closed",
    location: "117 Indian Lake Blvd, Hendersonville, TN 37075",
    email: "rockhillsdc@mydentalmail.com",
    tel: "(615) 991-0670",
    ctaText: "Schedule with Us",
    instaLink: "https://www.instagram.com/rockhillsdentalcare",
    fbLink: "http://facebook.com/149677794898838",
    mapSrc:
      "https://www.google.com/maps?q=117+Indian+Lake+Blvd,+Hendersonville,+TN+37075&output=embed",
  },
  practiceInfo: {
    heading: "Comprehensive dental care in Hendersonville, TN",
    subHeading:
      "Rock Hills Dental Care, led by Dr. Samantha J. Simon and Dr. David L. Smith, provides personalized dental care as part of the Orahh Care Dental Community.",
    section1Heading: "What Sets Rock Hills Dental Care Apart",
    section1List: [
      "Two dentists, Dr. Samantha J. Simon and Dr. David L. Smith, committed to comfortable, welcoming patient experiences.",
      "Part of the Orahh Care Dental Community, selected by AARP for its commitment to accessible, comprehensive care and exceptional patient experiences.",
      "A range of services including cosmetic dentistry, dental problems/emergency care, preventative oral health, periodontics, restorative dentistry, oral surgery, and general dental services including individual implants.",
      "A team focused on turning dental visits into positive experiences.",
      "Online new patient paperwork available in advance to help make visits more efficient.",
    ],

    section2Heading: "Patient Resources & Insurance",

    section2List: [
      "Most insurance is accepted, including Medicare Advantage — visit our Insurance page for more details.",
      "New patients can complete paperwork in advance through our What to Expect page.",
      "Visit our Payment Options page to learn more about available payment plans.",
      "Please call our office with any questions or to schedule your next appointment.",
    ],
    heroImg: "/clients/rockhillsdentalcare/patientInfo.png",
  },
};

export default rockhillsdentalcare;
