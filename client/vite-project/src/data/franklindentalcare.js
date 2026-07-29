import {
  ClipboardCheck,
  Calendar,
  Crown,
  Smile,
  AlertCircle,
  Sparkles,
  Hammer,
  Stethoscope,
  Moon,
  Scissors,
  Activity,
} from "lucide-react";

const franklindentalcare = {
  homepage: {
    hero: {
      heading1: "Franklin",
      heading2: "Dental",
      heading3: "Care",
      subheading: "Comprehensive Care for Your Overall Wellness.",
      buttonText: "Schedule with Us",
      bgImg: "/clients/franklindentalcare/1.png",
    },
    clinicInfo: {
      logo: "/clients/franklindentalcare/logo.png",
      ctaText: "View More",
      about:
        "You deserve a healthy, beautiful smile — the team at Franklin Dental Care, led by Dr. Paul A. Maizan, Dr. Sean M. Fox, and Dr. Josh Zarabi, provides personalized care solutions to help you get the smile you've always wanted.",
      detailedAbout:
        "Our team of experienced dental professionals is ready to understand your needs and help you achieve your smile goals. We are committed to working alongside our patients and helping them achieve healthy, beautiful smiles. \n\n Franklin Dental Care is a member of the Orahh Care Dental Community, which was selected by AARP for its commitment to accessible, comprehensive care and exceptional patient experiences. Dental services are provided by independent dentists; Orahh Care Dental Community is a brand owned by Heartland Dental LLC, which provides administrative and business support services to the practice.",
      difference:
        "Whether you need preventative care or want to correct your smile with cosmetic dentistry services, we are here to help you achieve your smile goals, with a wide range of services to help you restore or maintain your perfect smile.",
      mission:
        "Our team was built with a shared goal — to give patients their dream smile. We are committed to working alongside our patients and helping them achieve healthy, beautiful smiles.",
      values:
        "Kind, caring, and comprehensive dental care, with a focus on building meaningful, lifelong relationships with every patient who walks through our door.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/franklindentalcare/2.png", alt: "" },
        { src: "/clients/franklindentalcare/4.png", alt: "" },
        { src: "/clients/franklindentalcare/3.png", alt: "" },
      ],
      aboutImg: "/clients/franklindentalcare/2.png",
      moreAboutUsImg: "/clients/franklindentalcare/5.png",
    },
    doctors: [
      {
        name: "Dr. Paul A. Maizan",
        credentials: "D.M.D.",
        detailedBio:
          '"It is my mission to provide the highest level of comprehensive and individualized dental care to all my patients, as well as to equip those patients with the tools necessary to improve and maintain their dental health." Dr. Maizan earned a Doctor of Dental Medicine from the University of Louisville School of Dentistry in Louisville, Kentucky, and studied at Austin Peay State University in Clarksville, Tennessee.',
        image: "/clients/franklindentalcare/team1.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Sean M. Fox",
        credentials: "D.D.S.",
        detailedBio:
          '"My mission is to be kind and caring and to provide exceptional dental care to my patients. I enjoy having the opportunity to give someone their smile back, and for me, it is the most rewarding aspect of being a dentist." Dr. Fox earned a Doctorate of Dental Surgery from the University of Buffalo School of Dentistry in Buffalo, New York, and a Bachelor of Science in Chemistry from the University of Pittsburgh at Bradford.',
        image: "/clients/franklindentalcare/team2.png",
        ctaText: "View More",
      },
      {
        name: "Dr. Josh Zarabi",
        credentials: "D.D.S.",
        detailedBio:
          '"I strive to genuinely help everyone who walks through the door, provide the best possible dental care, and create meaningful, lifelong relationships. I aim to provide pain-free, comfortable and excellent dental care." Dr. Zarabi earned a Doctor of Dental Surgery from the University of Tennessee Health Science Center College of Dentistry in Memphis, Tennessee, and a Bachelor of Science from Vanderbilt University.',
        image: "/clients/franklindentalcare/team3.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        reviewText: `"1st time patient. My hygienist was fabulous. Whole experience was perfect. I was nervous, because I had to change dentist after being with a previous practice for 20+ years. Franklin Dental Care knocked it out of the park.
"`,
        patientName: "Brian H.",
      },
      {
        reviewText: `"I have been Franklin Dental care patient for few years and always feel very safe and confident that I will and have received the best care possible. All the doctors and staff are very knowledgeable and professional.
"`,
        patientName: "Sunny K.",
      },
      {
        reviewText: `"The team is always fantastic at Franklin Dental. Very nice, professional, and caring. I have been a client for over 10yrs now and will not go anywhere else.
"`,
        patientName: "Brian R.",
      },
    ],
    ctaSection: {
      heading: "Ready for Your Best Smile Yet?",
      subheading:
        "Whether you need preventative care or want to correct your smile with cosmetic dentistry services, our Franklin team is here to help you achieve your smile goals.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Schedule with Us",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "Meet Our Team",
    heroImg: "/clients/franklindentalcare/team.png",
  },
  servicepage: {
    heroHeading: "Our Services",
    heroImg: "/clients/franklindentalcare/services.png",
    services: [
      {
        title: "Dental Implants",
        icon: Hammer,
        description:
          "Renew your smile with dental implants, including individual implants, full implants, and implant-supported dentures.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "Invisalign®",
        icon: Smile,
        description:
          "Get the beautiful, straight smile you've always wanted with Invisalign clear aligners.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "Cosmetic Dentistry",
        icon: Sparkles,
        description:
          "We offer a variety of cosmetic dental treatments to enhance your beautiful smile, including smile makeovers, tooth bonding, and veneers.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Preventative Oral Health",
        icon: ClipboardCheck,
        description:
          "Preventative dental care helps maintain good oral health and can help prevent many oral conditions from developing, including mouth guards, dental cleanings & checkups, and sealants.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Periodontics",
        icon: Stethoscope,
        description:
          "We use the latest techniques and technology to identify and effectively treat periodontal disease as early as possible, including bone grafting, gum disease treatment, and gum grafting.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
      {
        title: "Restorative Dentistry",
        icon: Crown,
        description:
          "Restorative dentistry can repair and restore your smile, leaving you with a smile you love, including dentures, root canal treatment, and bridges.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent6.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Problems",
        icon: AlertCircle,
        description:
          "If you are experiencing dental problems or pain, please call our office immediately. We provide emergency dental care, treatment for cracked teeth, and care for oral trauma. For true medical emergencies, please call 911.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent7.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Anxiety",
        icon: Moon,
        description:
          "We use several methods for alleviating dental anxiety and are here to make your visit as comfortable and pain-free as possible, including sedation dentistry and Waterlase treatment.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent8.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Schedule with Us",
      href: "/make-appointment",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or services, our Franklin team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Book \n Your \n Appointment",
    heroImg: "/clients/franklindentalcare/book.png",
  },
  Footer: {
    clinicName: "Franklin Dental Care",
    year: "2026",
    monToFri: "8AM - 4PM",
    satToSun: "Closed",
    location: "3016 Columbia Ave, Franklin, TN 37064",
    email: "info@franklindentalcare.com",
    tel: "(615) 942-8780",
    ctaText: "Schedule with Us",
    instaLink: "",
    fbLink: "https://facebook.com/440952229360026",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3232.1391178161934!2d-86.8798829257731!3d35.89460831822568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88647f969ebc88e3%3A0xf35fac1869da3d1b!2sFranklin%20Dental%20Care!5e0!3m2!1sen!2s!4v1785334002010!5m2!1sen!2s",
  },
  practiceInfo: {
    heading: "Comprehensive dental care in Franklin, TN",
    subHeading:
      "Franklin Dental Care, led by Dr. Paul A. Maizan, Dr. Sean M. Fox, and Dr. Josh Zarabi, provides personalized dental care as part of the Orahh Care Dental Community.",
    section1Heading: "What Sets Franklin Dental Care Apart",
    section1List: [
      "Three dentists — Dr. Paul A. Maizan, Dr. Sean M. Fox, and Dr. Josh Zarabi — each committed to comprehensive, individualized care.",
      "Part of the Orahh Care Dental Community, selected by AARP for its commitment to accessible, comprehensive care and exceptional patient experiences.",
      "An extensive range of services, including dental implants, Invisalign, cosmetic dentistry, preventative care, periodontics, restorative dentistry, dental problems/emergency care, dental anxiety support, oral surgery, endodontics, and orthodontics.",
      "A patient-centered approach focused on building meaningful, lifelong relationships.",
      "Online new patient paperwork available in advance to help make visits more efficient.",
    ],

    section2Heading: "Patient Resources & Insurance",

    section2List: [
      "Most insurance is accepted, including Medicare Advantage — visit our Insurance page for more details.",
      "New patients can complete paperwork in advance through our What to Expect page.",
      "Visit our Payment Options page to learn more about available payment plans.",
      "Please call our office with any questions or to schedule your next appointment.",
    ],
    heroImg: "/clients/franklindentalcare/patientInfo.png",
  },
};

export default franklindentalcare;
