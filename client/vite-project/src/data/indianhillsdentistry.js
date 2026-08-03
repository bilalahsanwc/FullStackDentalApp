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

const indianhillsdentistry = {
  homepage: {
    hero: {
      heading1: "Indian",
      heading2: "Hills",
      heading3: "Dentistry",
      subheading: "we love our patients",
      buttonText: "Schedule A Visit",
      bgImg: "/clients/indianhillsdentistry/1.png",
    },
    clinicInfo: {
      logo: "/clients/indianhillsdentistry/logo.png",
      ctaText: "View More",
      about:
        "Our practice is committed to helping our community have healthy, comfortable and younger smiles. We want each patient to know how valued he or she is, which is why we have established priorities across our practice of safety, comfort and education. Our entire staff will provide a great experience using the highest standards of professionalism, modern facilities, techniques and equipment.",
      detailedAbout:
        "The team at our dental office also includes a group of dedicated dental assistants, dental hygienists and administrative professionals. Our experienced dental hygienists are active educators and serve as the cornerstone of our program to prevent dental disease. Our front desk staff members are extremely knowledgeable about dental care and serve as a tremendous resource for our patients. All of our dental assistants have received advanced training in Expanded Function Dental Assisting (EFDA), certified by the Tennessee Dental Association.",
      difference:
        "The team at our dental office strives to make visiting our office a pleasant and educational experience, built on mutual trust and open communication.",
      mission: "We're here to help you get the perfect smile!",
      values:
        "Safety, comfort, and education for every patient, delivered with mutual trust and open communication.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/indianhillsdentistry/2.png", alt: "" },
        { src: "/clients/indianhillsdentistry/4.png", alt: "" },
      ],
      aboutImg: "/clients/indianhillsdentistry/2.png",
      moreAboutUsImg: "/clients/indianhillsdentistry/5.png",
    },
    doctors: [
      {
        name: "Dr. David Norris",
        credentials: "D.D.S.",
        detailedBio:
          "A passionate and vivacious dentist, Dr. David Norris is eager to provide comprehensive oral care. He is a recent graduate of the University of Tennessee Health Science Center in Memphis, TN, and is a licensed general dentist in the state of Tennessee. While dentistry offers many rewarding experiences, he is especially committed to helping patients learn how to elevate their oral health. He also has some Spanish-speaking ability. Dr. Norris joined Indian Hills Dentistry in January 2025.",
        image: "/clients/indianhillsdentistry/team1.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        reviewText: `"By far the best experience I have had at a dentist!!! Thank you for the first painless and enjoyable visit I have ever experienced!"`,
        patientName: "Derrick G.",
      },
      {
        reviewText: `"The team at Indian Hills Dentistry is amazing. Every time we go we are treated like family and the staff is amazing with our 3 year old!!! Would recommend them to anyone!!"`,
        patientName: "Pattie Ann C.",
      },
    ],
    ctaSection: {
      heading: "Ready for Your Best Smile Yet?",
      subheading: "Have questions? Call us now or schedule your visit online.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Schedule Your Visit!",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "Meet Our Team",
    heroImg: "/clients/indianhillsdentistry/team.png",
  },
  servicepage: {
    heroHeading: "Our Services",
    heroImg: "/clients/indianhillsdentistry/services.png",
    services: [
      {
        title: "Cleaning & Prevention",
        icon: ClipboardCheck,
        description:
          "From routine dental exams, x-rays, and cleanings to brushing, flossing, mouth rinses, and periodontal disease care, our cleaning and prevention services help you avoid costly and uncomfortable problems down the road.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "Cosmetic Procedures",
        icon: Smile,
        description:
          "In addition to dental cleaning and checkups, we offer cosmetic dentistry services such as porcelain veneers, porcelain inlays, dental bonding, tooth contouring and reshaping, caps, teeth whitening, dental bridges and tooth-colored fillings to help you and your loved ones put your best smiles forward.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "Restorations",
        icon: Crown,
        description:
          "From fillings, inlays and onlays to crowns, veneers, and fixed bridges, our restorative services help repair broken, heavily filled, or cracked teeth. We also offer root canal therapy for teeth affected by deep decay or infection.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Implants",
        icon: Hammer,
        description:
          "We offer tooth implants and implant dentures to help restore the look and function of missing teeth.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Pediatric Dentistry",
        icon: Stethoscope,
        description:
          "We provide pediatric dentistry services to help the youngest members of your family maintain healthy, happy smiles.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
      {
        title: "Your First Visit",
        icon: AlertCircle,
        description:
          "New to Indian Hills Dentistry? Learn what to expect at your first visit, including our COVID-prescreening form you can complete before you arrive.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent6.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Emergencies",
        icon: Scissors,
        description:
          "You never know when a dental emergency may arise, such as an injury due to sports or falls, a cracked tooth, loose or missing fillings, or painful toothaches. Call us and our friendly office staff will get you an appointment as soon as possible.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent7.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Schedule Your Visit!",
      href: "/contact-us.html",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or services, our Murfreesboro team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Schedule \n Your \n Visit",
    heroImg: "/clients/indianhillsdentistry/book.png",
  },
  Footer: {
    clinicName: "Indian Hills Dentistry",
    year: "2025",
    monToFri: "8:00 AM - 4:00 PM",
    satToSun: "Closed",
    hoursNote: "By Appointment Only",
    location: "2850 S. Church Street, Murfreesboro, TN 37127",
    email: "ihdentistry@live.com",
    tel: "(615) 396-8578",
    ctaText: "Schedule A Visit",
    instaLink: "",
    fbLink:
      "https://www.facebook.com/pages/Indian-Hills-Dentistry/580332298715419",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3236.283251687434!2d-86.400301!3d35.792978999999995!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8863f9eb22381beb%3A0x8d8825ff939fe595!2sIndian+Hills+Dentistry!5e0!3m2!1sen!2slt!4v1427704984384",
  },
  practiceInfo: {
    heading: "Comprehensive family dentistry in Murfreesboro, TN",
    subHeading:
      "Indian Hills Dentistry, led by Dr. David Norris, is committed to helping our community have healthy, comfortable and younger smiles.",
    section1Heading: "What Sets Indian Hills Dentistry Apart",
    section1List: [
      "Dr. David Norris is a licensed general dentist in Tennessee and a graduate of the University of Tennessee Health Science Center in Memphis, TN.",
      "An experienced team of dental assistants, dental hygienists, and administrative professionals, with all dental assistants EFDA-certified by the Tennessee Dental Association.",
      "A wide range of services, from cleaning and prevention to cosmetic procedures, restorations, implants, and pediatric dentistry.",
      "Located off of I-24, with insurance that works great and thousands of happy clients.",
      "Dental emergencies handled promptly, including injuries, cracked teeth, loose or missing fillings, and toothaches.",
    ],
    section2Heading: "Patient Resources & Insurance",
    section2List: [
      "Insurance works great here.",
      "New patients can complete a COVID-prescreening form before their visit.",
      "Visit our Location & Hours page for directions and office hours.",
      "Please call our office with any questions or to schedule your next appointment.",
    ],
    heroImg: "/clients/indianhillsdentistry/patientInfo.png",
  },
};

export default indianhillsdentistry;
