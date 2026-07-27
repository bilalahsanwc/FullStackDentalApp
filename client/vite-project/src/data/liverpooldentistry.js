import {
  ClipboardCheck,
  Calendar,
  Crown,
  Stethoscope,
  Smile,
  Sparkles,
} from "lucide-react";

const liverpooldentistry = {
  homepage: {
    hero: {
      heading1: "Liverpool",
      heading2: "Dentistry",
      heading3: "",
      subheading: "We Love to See You Smile.",
      buttonText: "Call Us Today",
      bgImg: "/clients/liverpooldentistry/1.png",
    },
    clinicInfo: {
      logo: "/clients/liverpooldentistry/logo.png",
      ctaText: "View More",
      about:
        "Liverpool Dentistry is a caring, full-service dental office led by Dr. Timothy B. Kaltaler. It's not uncommon to be greeted by Dr. Kaltaler as you step inside our modern office located at 7453 Morgan Road, Liverpool. Our team's friendly, laid-back demeanor coupled with our gentle and caring approach ensure you receive the best dental experience possible.",
      detailedAbout:
        "We know that visiting the dentist may not be your favorite thing to do, but we're committed to making every appointment stress-free and enjoyable. \n\n Our central location offers patients from Liverpool, Baldwinsville, Phoenix, Syracuse, Clay, Cicero, Central Square, Brewerton, Tully, Camillus, Fairmount, LaFayette, and Solvay, New York convenient access to quality dentistry from a caring team of professionals. As a full-service dental office, we offer a wide range of comprehensive dental care that includes preventative, restorative, general, family, and cosmetic dentistry. \n\n We are currently accepting new patients. Contact our office to schedule your next appointment.",
      difference:
        "We value your time — wait times are minimal, and dental cleanings are a full hour long. We take the time to explain how dental treatments work, discuss your options, and answer any questions you may have before scheduling next appointments.",
      mission:
        "We look forward to seeing you smile at your next visit at Liverpool Dentistry, and we're committed to making every appointment stress-free and enjoyable.",
      values:
        "A positive and happy environment throughout our dental space, with a friendly, laid-back demeanor and a gentle, caring approach to every patient.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/liverpooldentistry/2.png", alt: "" },
        { src: "/clients/liverpooldentistry/3.png", alt: "" },
        { src: "/clients/liverpooldentistry/4.png", alt: "" },
      ],
      aboutImg: "/clients/liverpooldentistry/2.png",
      moreAboutUsImg: "/clients/liverpooldentistry/5.png",
    },
    doctors: [
      {
        name: "Dr. Timothy B. Kaltaler",
        credentials: "D.D.S.",
        detailedBio:
          "A Central New York native, Dr. Timothy Kaltaler is a proud 1998 Liverpool Central School District alumnus and happy to serve patients from his hometown and surrounding communities. Following his time as a Liverpool Warrior, Dr. Kaltaler earned his bachelor's degree with honors in biology from Le Moyne College. As an undergraduate, he worked as a phlebotomist and discovered his passion for medicine, as well as his ability to create comfortable experiences for patients. During his time studying dentistry at the University at Buffalo School of Dental Medicine, Dr. Kaltaler participated in several externships, including a unique program in Pyramid Lake, Nevada focused on treating the underserved. \n\n Dr. Kaltaler has been practicing dentistry since 2007 and is a member of the American Dental Association, the New York State Dental Association, and the Onondaga Dental Society.",
        image: "/clients/liverpooldentistry/team1.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        reviewText: `"The practice is wonderful. I have been a patient for almost 30 years. My wife and kids are patients as well.
My current hygienist, Lizzie, is always friendly, pleasant and takes great care to make my cleanings as pleasant an experienxe as possible.
Highly recommended."`,
        patientName: "Carmelo Rivera Jr.",
      },
      {
        reviewText: `"The dental hygienist was extremely kind in working around my jaw injury. And in order to find out just what was wrong, Dr K examined me after my cleaning, determined what was causing the malfunction and pain, and fixed it. It was pretty amazing! I had long sessions with PT, but my pain returned. I’m so grateful for Dr K’s expertise, patience and kindness.
"`,
        patientName: "Joan F.",
      },
    ],
    ctaSection: {
      heading: "Ready to Love Your Smile?",
      subheading:
        "From preventative and family dentistry to restorative and cosmetic care, Dr. Kaltaler and our team are here to help you love your next visit to the dentist.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Call Us Today",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "About Us",
    heroImg: "/clients/liverpooldentistry/team.png",
  },
  servicepage: {
    heroHeading: "Our Services",
    heroImg: "/clients/liverpooldentistry/services.png",
    services: [
      {
        title: "Preventative Dentistry",
        icon: ClipboardCheck,
        description:
          "Regular dental cleanings and checkups help catch problems early and keep your smile healthy. Our dental cleanings are a full hour long, so there's plenty of time to care for your teeth and answer your questions.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "Restorative Dentistry",
        icon: Crown,
        description:
          "When a tooth needs repair, our restorative dentistry services are designed to restore its health and function so you can get back to your normal routine.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "General Dentistry",
        icon: Stethoscope,
        description:
          "From routine exams to more involved treatment, our general dentistry services are here to support your overall oral health at every stage.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Family Dentistry",
        icon: Smile,
        description:
          "We're proud to provide dental care for patients of all ages, helping every member of your family maintain a healthy, confident smile.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Cosmetic Dentistry",
        icon: Sparkles,
        description:
          "Dr. Kaltaler attends regular continuing education on enhanced cosmetic practices, helping patients achieve a smile they feel good about.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Call Us Today",
      href: "/contact--hours.html",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or services, our Liverpool team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Book \n Your \n Appointment",
    heroImg: "/clients/liverpooldentistry/book.png",
  },
  Footer: {
    clinicName: "Liverpool Dentistry",
    year: "2026",
    monToFri: "8 AM – 5 PM",
    satToSun: "Closed",
    location: "7453 Morgan Rd., Liverpool, NY 13090",
    email: "info@liverpooldentistry.com",
    tel: "(315) 451-3063",
    ctaText: "Call Us Today",
    instaLink: "",
    fbLink: "http://www.facebook.com/liverpooldentistry",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2911.84425897449!2d-76.20921392530295!3d43.12879778619174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d9ee413bcbb719%3A0x1a268c3dac08a966!2sLiverpool%20Dentistry%2C%20PC%20Timothy%20B.%20Kaltaler%2C%20DDS!5e0!3m2!1sen!2s!4v1785132384130!5m2!1sen!2s",
  },
  practiceInfo: {
    heading: "Caring, full-service dentistry in Liverpool, NY",
    subHeading:
      "Liverpool Dentistry, led by Dr. Timothy B. Kaltaler, offers preventative, restorative, general, family, and cosmetic dental care in a friendly, relaxed environment.",
    section1Heading: "What Sets Liverpool Dentistry Apart",
    section1List: [
      "Dr. Timothy B. Kaltaler has been practicing dentistry since 2007 and is a member of the American Dental Association, the New York State Dental Association, and the Onondaga Dental Society.",
      "A central location offering convenient access for patients from Liverpool, Baldwinsville, Phoenix, Syracuse, Clay, Cicero, Central Square, Brewerton, Tully, Camillus, Fairmount, LaFayette, and Solvay, NY.",
      "Minimal wait times and full-hour dental cleanings.",
      "Comprehensive dental care, including preventative, restorative, general, family, and cosmetic dentistry.",
      "A team that takes the time to explain treatments, discuss options, and answer questions before scheduling next appointments.",
    ],

    section2Heading: "Patient Resources & Insurance",

    section2List: [
      "Liverpool Dentistry, PC participates with several insurance companies, including Delta Dental Premier, Excellus BlueCross BlueShield, Cigna, United Concordia, and CSEA. Please note Liverpool Dentistry does not participate with every plan offered by these companies, and does not accept Medicaid.",
      "For patients' convenience, the office is happy to submit claims to non-participating insurance companies.",
      "New patients can complete digital registration forms online prior to their first appointment.",
      "Bills can be paid securely online through our Pay a Bill portal.",
    ],
    heroImg: "/clients/liverpooldentistry/patientInfo.png",
  },
};

export default liverpooldentistry;
