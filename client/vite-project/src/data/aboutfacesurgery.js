import {
  Hammer,
  Calendar,
  Crown,
  Scissors,
  Activity,
  Sparkles,
  Moon,
} from "lucide-react";

const aboutfacesurgery = {
  homepage: {
    hero: {
      heading1: "About Face",
      heading2: "Oral & Facial",
      heading3: "Surgery",
      subheading: "Trusted Dental Implant Specialist in Frisco, TX.",
      buttonText: "Contact Us",
      bgImg: "/clients/aboutfacesurgery/1.png",
    },
    clinicInfo: {
      logo: "/clients/aboutfacesurgery/logo.png",
      ctaText: "View More",
      about:
        "Dr. Porchia James is your oral surgeon in Frisco, TX, specializing in dental implants, including All-On-4 and 3 on 6 Dental Implants with IV Sedation, as well as wisdom teeth removal, bone grafting, and Botox & fillers.",
      detailedAbout:
        "Dr. James is a goal and team oriented individual with great listening skills. Her passion for oral surgery is illustrated in patient care. ",
      difference:
        "With over 10,000 implants placed, Dr. James offers long-lasting, natural-looking tooth replacement, including immediate implant placement and immediate temporization in many cases, sparing patients the time, inconvenience, and discomfort of a second procedure.",
      mission:
        "Dr. James' objective is to provide empathy, love, and professionalism to all of her patients, building rapport with each new patient she meets.",
      values:
        "Empathy, love, and professionalism guide every patient interaction, from initial consultation through post-operative care.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/aboutfacesurgery/2.png", alt: "" },
        { src: "/clients/aboutfacesurgery/3.png", alt: "" },
      ],
      aboutImg: "/clients/aboutfacesurgery/2.png",
      moreAboutUsImg: "/clients/aboutfacesurgery/5.png",
    },
    doctors: [
      {
        name: "Dr. Porchia James",
        credentials: "D.D.S.",
        detailedBio:
          "Dr. Porchia James grew up in Dallas, TX, where she graduated from the High School for Health Professions at Townview Magnet Center. She always had a passion to help people, which is why she decided at a young age to pursue a healthcare profession. As a teen, she pursued many medical and dental internships and volunteer opportunities in various hospitals in the DFW metroplex. She desired a job that allowed her to practice larger surgical cases, participate in the medical aspect, but still remain in the dental field. \n\n Dr. James attended Xavier University of Louisiana for her undergraduate career, graduating in 2004 with a bachelor's degree in Chemistry. She then earned her Doctor of Dental Surgery (DDS) degree from Meharry Medical College in 2008. After graduation from dental school, Dr. James was promoted to Captain in the US Air Force, where she was stationed at Keesler AFB (Biloxi, MS), RAF Lakenheath, UK (England), and Shaw AFB (Sumter, SC). During her time in the Air Force, she volunteered to take extra call and work alongside Oral & Maxillofacial Surgeons, which increased her desire for surgery. ",
        image: "/clients/aboutfacesurgery/team1.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        reviewText: `"My daughter had her wisdom teeth removed here, and the entire experience was amazing from start to finish. The dentist was extremely gentle, patient, and explained everything clearly, which helped my daughter feel calm and comfortable. The staff was friendly, caring, and very professional. Her recovery was smooth, and we felt supported the whole way through. I’m truly grateful for the excellent care we received. Highly recommend!
"`,
        patientName: "Persis K.",
      },
      {
        reviewText: `"Dr. James and the entire staff were amazing! Got me in and out. I had minimal pain after my extractions and was back to feeling normal after about 48 hours. I still took it easy with the soft diet to play it safe. Thanks for taking care of me.
"`,
        patientName: "Rudy B.",
      },
    ],
    ctaSection: {
      heading: "Ready to Restore Your Smile?",
      subheading:
        "From dental implants and All-On-4 to wisdom teeth removal and Botox & fillers, Dr. James and our Frisco team are here to help.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Contact Us",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "Meet Dr. James",
    heroImg: "/clients/aboutfacesurgery/team.png",
  },
  servicepage: {
    heroHeading: "Procedures",
    heroImg: "/clients/aboutfacesurgery/services.png",
    services: [
      {
        title: "Dental Implants",
        icon: Hammer,
        description:
          "Dental implants replace both the root and crown of a missing tooth, providing a long-lasting solution that looks and feels like a natural tooth. Dr. James has placed over 10,000 implants and can often perform immediate implant placement at the same visit as tooth removal.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "All-On-4®",
        icon: Crown,
        description:
          "All-On-4 is a full-arch dental implant solution that replaces a full set of missing or failing teeth using as few as four strategically placed implants per arch.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "3 on 6 Dental Implants",
        icon: Crown,
        description:
          "3 on 6 Dental Implants is an alternative full-arch implant solution using six implants to support a fixed prosthesis for patients seeking a permanent tooth replacement option.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Wisdom Teeth",
        icon: Scissors,
        description:
          "Wisdom teeth removal is performed to prevent or address crowding, impaction, infection, and other complications caused by these late-erupting molars.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Bone Grafting",
        icon: Activity,
        description:
          "Bone grafting helps create or restore the correct height and width of the jaw bone, which is sometimes needed before dental implant placement.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
      {
        title: "Botox & Fillers",
        icon: Sparkles,
        description:
          "In addition to oral surgery, Dr. James offers Botox and fillers to help patients achieve their aesthetic goals.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent6.png",
        ctaText: "Learn More",
      },
      {
        title: "IV Sedation & Anesthesia Options",
        icon: Moon,
        description:
          "Dr. James offers IV sedation and a range of anesthesia options to help keep patients comfortable during oral surgery procedures.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent7.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Contact Us",
      href: "/contact-us",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or procedures, our Frisco team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Book \n Your \n Appointment",
    heroImg: "/clients/aboutfacesurgery/book.png",
  },
  Footer: {
    clinicName: "About Face Oral & Facial Surgery",
    year: "2026",
    monToFri: "9am - 5PM",
    satToSun: "Closed",
    location: "12398 FM 423, Suite 200, Frisco, TX 75033",
    email: "info@aboutfacesurgery.com",
    tel: "(214) 705-1660",
    ctaText: "Contact Us",
    instaLink: "https://www.instagram.com/aboutfacesurgery/",
    fbLink: "https://www.facebook.com/AboutFaceSurgery/",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3339.2601951957904!2d-96.88820342592874!3d33.18104396323177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c396765675459%3A0xf116927a6c5ba0c3!2sAbout%20Face%20Oral%20%26%20Facial%20Surgery!5e0!3m2!1sen!2s!4v1786443679790!5m2!1sen!2s",
  },
  practiceInfo: {
    heading: "Trusted oral & facial surgery in Frisco, TX",
    subHeading:
      "Dr. Porchia James, DDS, has placed over 10,000 dental implants, offering All-On-4, 3 on 6, wisdom teeth removal, bone grafting, and Botox & fillers to patients in Frisco, TX.",
    section1Heading: "What Sets About Face Oral & Facial Surgery Apart",
    section1List: [
      "Dr. Porchia James earned her DDS from Meharry Medical College and completed a four-year residency in Oral & Maxillofacial Surgery there.",
      "Over 10,000 dental implants placed, with immediate implant placement available in many cases.",
      "A former US Air Force Captain in the Dental Corps, having served at Keesler AFB, RAF Lakenheath, and Shaw AFB.",
      "A comprehensive range of procedures, including dental implants, All-On-4, 3 on 6 Dental Implants, wisdom teeth removal, bone grafting, Botox & fillers, and IV sedation/anesthesia options.",
      "Active in the community, including participating in a free children's oral screening with Colgate & Walmart in Prosper, Texas.",
    ],

    section2Heading: "Patient Resources & Insurance",

    section2List: [
      "Please visit our Dental Insurances page to learn more about accepted insurance plans.",
      "New patients can complete forms in advance of their visit through our Health History Forms page.",
      "Not sure if you're a candidate? Take our Eligibility Quiz to learn more.",
      "Visit our Financial Policy page for details on payment options.",
      "Please contact our office with any questions or to schedule your next appointment.",
    ],
    heroImg: "/clients/aboutfacesurgery/patientInfo.png",
  },
};

export default aboutfacesurgery;
