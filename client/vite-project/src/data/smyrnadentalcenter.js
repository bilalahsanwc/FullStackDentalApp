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

const smyrnadentalcenter = {
  homepage: {
    hero: {
      heading1: "Smyrna",
      heading2: "Dental",
      heading3: "Center",
      subheading: "Your dentist is your artist!",
      buttonText: "Request Appointment",
      bgImg: "/clients/smyrnadentalcenter/1.png",
    },
    clinicInfo: {
      logo: "/clients/smyrnadentalcenter/logo.png",
      ctaText: "View More",
      about:
        "Smyrna Dental Center is here to help you keep your smile healthy and strong. Our friendly team has over 25 years of experience and offers personalized care for everything from cleanings to root canals. We're a local, family-owned practice that treats you like one of our own — no stress, no pressure, just great dental care.",
      detailedAbout:
        "At Smyrna Dental Center our team enjoys getting to know your entire family as we see children to adults. Our dental office offers a wide range of services, from preventive dentistry to cosmetic and restorative dentistry. We will always take the time to listen to your concerns and answer your questions. We want to assist you in making an informed decision based on the dental care needs that are important to you and your family. By doing this, we can establish a comprehensive dental treatment plan that is customized to your specific needs. We accept most dental insurances and financing is available through CareCredit.",
      difference:
        "We're proud to be trusted by our community, with top ratings and upfront pricing. Whether you need a routine cleaning or more involved restorative or cosmetic work, our team takes the time to hear your concerns and personally devise a treatment plan with you.",
      mission:
        "We serve our patients with a smile on our faces, and we want you to walk out of our doors with a smile on your face.",
      values:
        "Personalized, family-friendly dental care with no stress and no pressure, delivered by a locally owned, family-owned practice.",
      primaryImage: "",
      interiorImages: [
        { src: "/clients/smyrnadentalcenter/2.png", alt: "" },
        { src: "/clients/smyrnadentalcenter/3.png", alt: "" },
        { src: "/clients/smyrnadentalcenter/4.png", alt: "" },
        { src: "/clients/smyrnadentalcenter/6.png", alt: "" },
      ],
      aboutImg: "/clients/smyrnadentalcenter/2.png",
      moreAboutUsImg: "/clients/smyrnadentalcenter/5.png",
    },
    doctors: [
      {
        name: "Dr. Greg Downer",
        credentials: "D.D.S.",
        detailedBio:
          "Dr. Greg Downer was born and raised in Nashville, TN. He graduated from University of Tennessee Dental School in 1999. After graduation, Dr. Downer worked in the Indian Health Service for the Nez Perce tribe in Lewiston, Idaho. In 2006, Dr. Downer returned to Nashville and joined Smyrna Dental Center as the primary dentist. In 2012, Dr. Downer took over the practice, and is happy to be serving Smyrna and the surrounding areas. Dr. Downer will always take the time to hear your dental concerns and personally devise your treatment plan with you. Outside the office, Dr. Downer enjoys time with his wife, Lacy, and their three sons — Grahm, Nathanial, and Jude — who keep him busy with sports, travel, and outdoor adventures.",
        image: "/clients/smyrnadentalcenter/team1.png",
        ctaText: "View More",
      },
    ],
    testimonials: [
      {
        reviewText: `"I’ve always been afraid of the dentist but since becoming a patient here I’ve been less afraid of going to dental appointments. They have a welcoming and friendly environment. I feel that the staff here cares and they take the time to listen to your concerns, ensuring they answer all your questions. They always have the best music playing. Overall, I truly appreciate the quality service I receive at all my appointments. Thank you!!!
"`,
        patientName: "Emily M.",
      },
      {
        reviewText: `"I’ve been coming here for several years and always have a great experience. It’s a small, family-style practice and all of the staff is friendly and professional. Dr. Downer is very nice, takes his time, and explains things clearly. Shannon is always so kind and helpful. Appointments are prompt and the office is clean. Highly recommend!
"`,
        patientName: "Emma P.",
      },
      {
        reviewText: `"I can’t say enough good things about Smyrna Dental Center. Dr. Downer and his staff are the best. They take time to listen to you and explain everything. They make you feel important. Everyone does an excellent job from the front desk to the entire staff. Dr Downer is a great dentist and very compassionate. I recently got some crowns done, and he did an excellent job. They look so good and I get many compliments on them. I will always recommend him and his staff.
"`,
        patientName: "Cheyrl D.",
      },
    ],
    ctaSection: {
      heading: "Ready for Your Best Smile Yet?",
      subheading:
        "Call or text us today to find out how we can help your smile shine.",
      icon: Calendar,
      hrefLink: "",
      CtaText: "Request Appointment",
      bgImage: "/images/bgImage.png",
    },
  },
  aboutpage: {
    heroHeading: "Meet Our Team",
    heroImg: "/clients/smyrnadentalcenter/team.png",
  },
  servicepage: {
    heroHeading: "Our Services",
    heroImg: "/clients/smyrnadentalcenter/services.png",
    services: [
      {
        title: "Cosmetic Dentistry",
        icon: Smile,
        description:
          "Transform your smile with our comprehensive cosmetic dental services. We offer professional teeth whitening that can brighten your smile by several shades in just one visit, as well as porcelain veneers that can correct multiple aesthetic concerns simultaneously. Our cosmetic bonding procedures repair chips and cracks while maintaining a natural appearance.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent1.png",
        ctaText: "Learn More",
      },
      {
        title: "General Dentistry",
        icon: ClipboardCheck,
        description:
          "Our general dentistry forms the foundation of excellent oral health with preventive care that helps you avoid costly and uncomfortable problems. We provide thorough dental cleanings that remove plaque and tartar buildup, comprehensive exams that catch issues early, and digital x-rays that use minimal radiation to provide detailed images of your oral structures.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent2.png",
        ctaText: "Learn More",
      },
      {
        title: "Restorative Dentistry",
        icon: Crown,
        description:
          "Rebuild your smile's function and appearance with our advanced restorative options. Our tooth-colored fillings repair cavities while blending seamlessly with your natural teeth, and our custom crowns protect and strengthen damaged teeth while looking completely natural. For missing teeth, we provide bridges that fill gaps and prevent remaining teeth from shifting.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent3.png",
        ctaText: "Learn More",
      },
      {
        title: "Specialized Services",
        icon: Stethoscope,
        description:
          "We provide specialized care for patients dealing with gum disease and severe tooth infections. Our periodontal therapy targets gum disease at all stages, helping to restore gum health and prevent further complications. For teeth affected by deep decay or infection, our root canal therapy offers a reliable solution to relieve pain and preserve your natural tooth.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent4.png",
        ctaText: "Learn More",
      },
      {
        title: "Dental Implant Restoration",
        icon: Hammer,
        description:
          "Renew your smile with implant restoration services designed to restore the look and function of missing teeth.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent5.png",
        ctaText: "Learn More",
      },
      {
        title: "Crowns and Bridges",
        icon: AlertCircle,
        description:
          "Custom crowns and bridges to protect damaged teeth and fill gaps left by missing teeth.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent6.png",
        ctaText: "Learn More",
      },
      {
        title: "Simple Tooth Extraction",
        icon: Scissors,
        description:
          "When a tooth can't be saved, our team provides simple tooth extraction services to relieve pain and protect your oral health.",
        imgPath: "/clients/cranberryfamilydentistry/serviceComponent7.png",
        ctaText: "Learn More",
      },
    ],
    ctaSection: {
      ctaText: "Request Appointment",
      href: "/request-appointment-form",
      heading: "Interested in Our Services?",
      subHeading:
        "If you have questions about our office or services, our Smyrna team is here to help.",
      bgImage: "/images/services-cta.png",
    },
  },
  contactPage: {
    heroHeading: "Request \n Your \n Appointment",
    heroImg: "/clients/smyrnadentalcenter/book.png",
  },
  Footer: {
    clinicName: "Smyrna Dental Center",
    year: "2026",
    monToFri: "7:30 AM - 4:00 PM",
    satToSun: "Closed",
    location: "811 Industrial Blvd, Smyrna, TN 37167",
    email: "smyrnadentalcenter@comcast.net",
    tel: "(615) 208-7743",
    ctaText: "Request Appointment",
    instaLink: "",
    fbLink: "https://facebook.com/people/Smyrna-Dental-Center/100063633160737",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3228.6687691308703!2d-86.57128912576802!3d35.979522713533065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88640ce8c27d1ef1%3A0x6842cae5ece57506!2sSmyrna%20Dental%20Center!5e0!3m2!1sen!2s!4v1785433605077!5m2!1sen!2s",
  },
  practiceInfo: {
    heading: "General, restorative, and cosmetic dentistry in Smyrna, TN",
    subHeading:
      "Smyrna Dental Center, led by Dr. Greg Downer, is a locally owned, family-owned practice serving Smyrna and the surrounding areas since 2006.",
    section1Heading: "What Sets Smyrna Dental Center Apart",
    section1List: [
      "Dr. Greg Downer has over 25 years of experience and has led the practice since taking it over in 2012.",
      "A locally owned, family-owned practice that treats patients like family.",
      "Emergency appointments available, with competitive, upfront pricing.",
      "A wide range of services, from preventive dentistry to cosmetic and restorative dentistry, including teeth cleaning, crowns, root canals, x-rays, dental exams, night guards, extractions, and implant restorations.",
      "Dental exams offered for ages 6 and up, with a new patient special that includes exams, X-rays, and cleaning.",
    ],
    section2Heading: "Patient Resources & Insurance",
    section2List: [
      "Most dental insurances are accepted.",
      "Financing is available through CareCredit.",
      "Accepted payment methods include American Express, cash, Discover, MasterCard, and Visa.",
      "The office is wheelchair accessible, with an accessible entrance and restroom.",
      "Please call our office with any questions or to schedule your next appointment.",
    ],
    heroImg: "/clients/smyrnadentalcenter/patientInfo.png",
  },
};

export default smyrnadentalcenter;
