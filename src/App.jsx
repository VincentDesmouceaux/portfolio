import thumbnailNetflix from "./assets/projects/netflix.webp";
import thumbnailRawg from "./assets/projects/rawg.webp";
import thumbnailVinted from "./assets/projects/vinted.webp";



import renderLocalLogo from "./assets/logos/render-local.svg";
import huggingFaceLocalLogo from "./assets/logos/huggingface-local.svg";

import agrirecoImage from "./assets/projects/agrireco-preview.webp";
import keroseneImage from "./assets/projects/kerosene.webp";
import thermovisionImage from "./assets/projects/thermovision.webp";
import AnimatedVideo from "./components/AnimatedVideo";
import animation1Mp4 from "./assets/videos/animation-1.mp4";
import animation1Webm from "./assets/videos/animation-1.webm";
import animation1Poster from "./assets/videos/animation-1-poster.webp";
import animation2Mp4 from "./assets/videos/animation-2.mp4";
import animation2Webm from "./assets/videos/animation-2.webm";
import animation2Poster from "./assets/videos/animation-2-poster.webp";

import projectCafeWithVue from "./assets/projects/cafewithavue.webp";
import projectSearchBar from "./assets/projects/mysearchbar.webp";
import projectPhotographer from "./assets/projects/photographer.webp";
import projectDeliveroo from "./assets/projects/deliveroo.webp";
import optimizedGithub from "./assets/optimized/github.webp";
import optimizedNashtech from "./assets/optimized/nashtech.webp";
import optimizedVuejs from "./assets/optimized/vuejs.webp";
import optimizedGstatic from "./assets/optimized/gstatic.jpg";
import optimizedFlask from "./assets/optimized/flask.png";
import optimizedAvatar from "./assets/optimized/avatar.webp";
import optimizedDjango from "./assets/optimized/django.png";
import optimizedPostman from "./assets/optimized/postman.webp";
import optimizedPm2 from "./assets/optimized/pm2.webp";
import optimizedJsx from "./assets/optimized/jsx.webp";
import optimizedPayment from "./assets/optimized/payment.webp";
import optimizedXquartz from "./assets/optimized/xquartz.webp";
import optimizedPython from "./assets/optimized/python.webp";
import optimizedMariadb from "./assets/optimized/mariadb.webp";
import optimizedGithubSocial from "./assets/optimized/github-social.svg";
import optimizedLinkedinSocial from "./assets/optimized/linkedin-social.svg";
import html5LocalLogo from "./assets/logos/html5.svg";
import css3LocalLogo from "./assets/logos/css3.svg";
import airbnbLocalLogo from "./assets/logos/airbnb.svg";
import javascriptLocalLogo from "./assets/logos/javascript.png";
import android_studioLocalLogo from "./assets/logos/android-studio.svg";
import mongodbLocalLogo from "./assets/logos/mongodb.svg";
import phpmyadminLocalLogo from "./assets/logos/phpmyadmin.png";
import reactLocalLogo from "./assets/logos/react.svg";
import cloudinaryLocalLogo from "./assets/logos/cloudinary.png";
import netlifyLocalLogo from "./assets/logos/netlify.svg";
import axiosLocalLogo from "./assets/logos/axios.svg";
import React from "react";
import "./App.css";
import imageDimensions from "./imageDimensions.json";
import vscodeLogo from "./assets/logos/vscode.svg";
import nodejsLogo from "./assets/logos/nodejs.svg";
import mernLogo from "./assets/logos/mern.svg";

const localLogoDimensions = {
  [renderLocalLogo]: { width: 240, height: 240 },
  [huggingFaceLocalLogo]: { width: 95, height: 88 },
  [html5LocalLogo]: imageDimensions["/media/html5.svg"],
  [css3LocalLogo]: imageDimensions["/media/css3.svg"],
  [airbnbLocalLogo]: imageDimensions["/media/airbnb.svg"],
  [javascriptLocalLogo]: imageDimensions["/media/javascript.png"],
  [android_studioLocalLogo]: imageDimensions["/media/android-studio.svg"],
  [mongodbLocalLogo]: imageDimensions["/media/mongodb.svg"],
  [phpmyadminLocalLogo]: imageDimensions["/media/phpmyadmin.png"],
  [reactLocalLogo]: imageDimensions["/media/react.svg"],
  [cloudinaryLocalLogo]: imageDimensions["/media/cloudinary.png"],
  [netlifyLocalLogo]: imageDimensions["/media/netlify.svg"],
  [axiosLocalLogo]: imageDimensions["/media/axios.svg"],
};


const localImageDimensions = {
  [thumbnailNetflix]: { width: 1200, height: 619 },
  [thumbnailRawg]: { width: 1200, height: 750 },
  [thumbnailVinted]: { width: 1200, height: 750 },
  [agrirecoImage]: { width: 3438, height: 1926 },
  [keroseneImage]: { width: 1536, height: 860 },
  [thermovisionImage]: { width: 3418, height: 1914 },
  [projectCafeWithVue]: { width: 960, height: 600 },
  [projectSearchBar]: { width: 960, height: 600 },
  [projectPhotographer]: { width: 960, height: 600 },
  [projectDeliveroo]: { width: 960, height: 600 },
  [optimizedGithub]: imageDimensions["/media/github.webp"],
  [optimizedNashtech]: imageDimensions["/media/nashtech.webp"],
  [optimizedVuejs]: imageDimensions["/media/vuejs.webp"],
  [optimizedGstatic]: imageDimensions["/media/gstatic.jpg"],
  [optimizedFlask]: imageDimensions["/media/flask.png"],
  [optimizedAvatar]: imageDimensions["/media/avatar.webp"],
  [optimizedDjango]: imageDimensions["/media/django.png"],
  [optimizedPostman]: imageDimensions["/media/postman.webp"],
  [optimizedPm2]: imageDimensions["/media/pm2.webp"],
  [optimizedJsx]: imageDimensions["/media/jsx.webp"],
  [optimizedPayment]: imageDimensions["/media/payment.webp"],
  [optimizedXquartz]: imageDimensions["/media/xquartz.webp"],
  [optimizedPython]: imageDimensions["/media/python.webp"],
  [optimizedMariadb]: imageDimensions["/media/mariadb.webp"],
  [optimizedGithubSocial]: imageDimensions["/media/github-social.svg"],
  [optimizedLinkedinSocial]: imageDimensions["/media/linkedin-social.svg"],
  [vscodeLogo]: { width: 128, height: 128 },
  [nodejsLogo]: { width: 128, height: 128 },
  [mernLogo]: { width: 400, height: 120 },
};

/* =========================================================
   HELPERS
   ========================================================= */

const thumb = (url) =>
  `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200`;

export const localPlaceholder = (label, width, height) => {
  const safeLabel = String(label).replace(
    /[&<>"']/g,
    (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    })[character]
  );

  const svg = `<svg xmlns="http://www.w3.org/2000/svg"
    width="${width}" height="${height}"
    viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="#e6e9f5"/>
    <text x="50%" y="50%"
      dominant-baseline="middle"
      text-anchor="middle"
      font-family="Arial, sans-serif"
      font-size="${Math.round(width / 22)}"
      fill="#1a1f36">${safeLabel}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const placeholder = (label) =>
  localPlaceholder(label, 1200, 700);

const logoPlaceholder = (label) =>
  localPlaceholder(label, 400, 220);

const createProject = ({
  title,
  type,
  href = null,
  image,
  imageFit = "cover",
  bullets = [],
}) => ({
  title,
  type,
  href,
  image: image || (href ? thumb(href) : placeholder(title)),
  fallbackImage: placeholder(title),
  imageFit,
  bullets,
});

/* =========================================================
   REUSABLE COMPONENTS
   ========================================================= */

export function RemoteImg({
  src,
  alt,
  fallbackSrc,
  className,
  style,
  fit = "contain",
  loading = "lazy",
  width,
  height,
}) {
  const dimensions = localLogoDimensions[src] ||
    localImageDimensions[src] ||
    imageDimensions[src] ||
    imageDimensions["/" + src.split("/").slice(-2).join("/")] ||
    {};

  const imageWidth = width || dimensions.width;
  const imageHeight = height || dimensions.height;

  const handleError = (event) => {
    if (!fallbackSrc) return;

    const image = event.currentTarget;

    const fallbackUrl = new URL(
      fallbackSrc,
      document.baseURI
    ).href;

    if (image.src === fallbackUrl) return;

    image.src = fallbackUrl;
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{
        ...style,
        ...(imageWidth && imageHeight
          ? { aspectRatio: `${imageWidth} / ${imageHeight}` }
          : {}),
      }}
      loading={loading}
      width={imageWidth}
      height={imageHeight}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleError}
      data-fit={fit}
    />
  );
}

function ExternalLink({
  href,
  children,
  className,
  title,
  ariaLabel,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={className}
      title={title}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function InfoCard({ title, meta, items }) {
  return (
    <article className="card">
      <h3>{title}</h3>

      <p className="card-meta">{meta}</p>

      <ul>
        {items.map((item, index) => (
          <li key={`${title}-${index}`}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function TechLogo({ technology }) {
  return (
    <ExternalLink
      href={technology.href}
      className="tech-link"
      title={`Open ${technology.alt} website`}
      ariaLabel={`Open ${technology.alt} official website`}
    >
      <RemoteImg
        src={technology.src}
        alt={technology.alt}
        fallbackSrc={logoPlaceholder(technology.alt)}
        style={
          technology.h
            ? {
                height: technology.h,
              }
            : undefined
        }
        className="tech-logo"
        fit="contain"
      />
    </ExternalLink>
  );
}

function TechGroup({ technologies, className = "" }) {
  return (
    <div className={`tech-logos ${className}`.trim()}>
      {technologies.map((technology) => (
        <TechLogo
          key={technology.alt}
          technology={technology}
        />
      ))}
    </div>
  );
}

function ProjectContent({ project }) {
  return (
    <>
      <div className="project-image">
        <RemoteImg
          src={project.image}
          alt={`${project.title} screenshot`}
          fallbackSrc={project.fallbackImage}
          className="project-cover"
          fit={project.imageFit}
        />
      </div>

      <div className="project-body">
        <h3>{project.title}</h3>

        <p className="project-type">
          {project.type}
        </p>

        <ul>
          {project.bullets.map((bullet, index) => (
            <li key={`${project.title}-${index}`}>
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function ProjectCard({ project }) {
  if (!project.href) {
    return (
      <article className="project">
        <ProjectContent project={project} />
      </article>
    );
  }

  return (
    <ExternalLink
      href={project.href}
      className="project"
      title={`Open ${project.title}`}
      ariaLabel={`Open project ${project.title}`}
    >
      <ProjectContent project={project} />
    </ExternalLink>
  );
}

function ContactItem({
  icon,
  alt,
  href,
  label,
  external = true,
}) {
  const content = (
    <>
      <RemoteImg
        src={icon}
        alt={alt}
        fallbackSrc={logoPlaceholder(alt)}
        fit="contain"
      />

      <span>{label}</span>
    </>
  );

  if (external) {
    return (
      <div className="contact-item">
        <ExternalLink
          href={href}
          ariaLabel={`Open ${label}`}
        >
          {content}
        </ExternalLink>
      </div>
    );
  }

  return (
    <div className="contact-item">
      <a href={href}>
        {content}
      </a>
    </div>
  );
}

/* =========================================================
   PROFILE
   ========================================================= */

const PROFILE = {
  fullName: "Vincent Desmouceaux",

  headline:
    "Machine Learning Engineer | Full-Stack Developer",

  location: "Paris, France",

  summary: [
    "I build data-driven products and automation pipelines, from data preparation to production deployment.",

    "Currently pursuing a Data Scientist Machine Learning program (OpenClassrooms) and strengthening my MLOps + cloud deployment skills through hands-on projects.",

    "Open to remote and on-site opportunities.",
  ],

  avatarUrl:
    optimizedAvatar,

  avatarFallback:
    "https://ui-avatars.com/api/?name=Vincent+Desmouceaux&background=0b0b2a&color=ffffff&size=240",
};

/* =========================================================
   LINKS
   ========================================================= */

const LINKS = [
  {
    label: "LinkedIn",
    href:
      "https://www.linkedin.com/in/vincent-desmouceaux-277b3b244/",
  },
  {
    label: "GitHub",
    href:
      "https://github.com/VincentDesmouceaux",
  },
];

/* =========================================================
   EDUCATION
   ========================================================= */

const EDUCATION = [
  {
    title:
      "Data Scientist Machine Learning (in progress)",

    org: "OpenClassrooms",

    period: "2025 – present",

    details: [
      "Advanced data analysis and business predictions with machine learning.",

      "End-to-end projects: problem framing, data prep, modeling, evaluation, and deployment.",

      "Focus areas: ML, Deep Learning, NLP/RAG, MLOps, cloud deployment.",
    ],
  },

  {
    title:
      "Application Developer (Python & Django)",

    org: "OpenClassrooms",

    period: "2023 – 2025",

    details: [
      "Web apps and APIs with Python/Django, scalable backend practices.",
    ],
  },

  {
    title:
      "Full-Stack JavaScript Web & Mobile (MERN)",

    org: "Le Réacteur",

    period: "2022",

    details: [
      "MongoDB, Express, React, Node.js (web + mobile fundamentals).",
    ],
  },
];

/* =========================================================
   EXPERIENCE
   ========================================================= */

const EXPERIENCE = [
  {
    role:
      "Machine Learning Engineer (Apprenticeship)",

    company: "MediaBy",

    location: "Paris",

    period: "2024 – 2025",

    bullets: [
      "Maintained ML pipelines orchestrated by Node.js and scheduled with PM2/CRON.",

      "Monitoring, bug fixes, stability and performance improvements for automated jobs.",
    ],
  },

  {
    role:
      "Backend Developer / Traffic Manager (Apprenticeship)",

    company: "TradeSpotting",

    location: "Paris",

    period: "2023 – 2024",

    bullets: [
      "Technical implementation of marketing campaigns and tracking plans.",

      "Hands-on with GTM, Meta, Xandr, TikTok and proprietary tools.",
    ],
  },
];

/* =========================================================
   PROJECTS
   ========================================================= */

const PROJECTS = [

  createProject({
    title: "AgriReco – Agricultural Recommendation System",

    type: "Machine Learning / Data Science / MLOps project",

    href: "https://agrireco-p12.streamlit.app/",

    image: agrirecoImage,

    imageFit: "cover",

    bullets: [
      "Agricultural crop yield prediction in tonnes per hectare",
      "Crop recommendation based on estimated agricultural yields",
      "Historical agricultural and climate data analysis",
      "Rainfall, temperature and agricultural input integration",
      "Feature engineering and regression model optimisation",
      "Temporal validation and recommendation performance evaluation",
      "Experiment tracking with MLflow",
      "REST API developed with FastAPI",
      "Interactive Streamlit application",
      "Docker containerisation and automated CI/CD",
      "Production API deployed on Render",
    ],
  }),

  createProject({
    title:
      "ThermoVision – Video Heatmap Processor",

    type:
      "Machine Learning / Computer Vision project",

    href:
      "https://thermovision-video-api.onrender.com/",

    image: thermovisionImage,
    imageFit: "cover",

    bullets: [
      "Video processing with Python, OpenCV and NumPy",
      "Pseudo-thermal heatmap generation",
      "Configurable image-processing parameters",
      "Production deployment on Render",
    ],
  }),

  createProject({
    title:
      "Kerosene Flight Optimisator",

    type:
      "Machine Learning / Data Science project",

    href:
      "https://kerosene-flight-optimizator.onrender.com/",

    image: keroseneImage,
    imageFit: "cover",

    bullets: [
      "Aircraft fuel optimisation simulation",
      "Multi-aircraft comparison",
      "Weather and wind parameter integration",
      "Python application deployed on Render",
    ],
  }),

  createProject({
    title: "Cafe with a Vue",

    type: "Front-End project",

    href:
      "https://cafewithavue.netlify.app/",

    image: projectCafeWithVue,

    bullets: [
      "Using the Vue.js framework",
      "Data recovery",
      "Order cart",
    ],
  }),

  createProject({
    title: "Search bar module",

    type: "Front-End project",

    href:
      "https://mysearchbar-vd.netlify.app/",

    image: projectSearchBar,

    bullets: [
      "Operation of three APIs",
      "Autocomplete search",
    ],
  }),

  createProject({
    title:
      "The Photographer Portfolio",

    type: "Front-End project",

    href:
      "https://photographer-by-vd.netlify.app/",

    image: projectPhotographer,

    bullets: [
      "Mastery of the basics of HTML5 and CSS3",
    ],
  }),

  createProject({
    title: "Deliveroo Web",

    type: "Front-End project",

    href:
      "https://deliveroo-by-vincent.netlify.app/",

    image: projectDeliveroo,

    bullets: [
      "Data recovery",
      "Order cart",
    ],
  }),

  createProject({
    title: "Tripadvisor Web",

    type: "Front-End project",

    href:
      "https://tripadvisor-by-vincent.netlify.app/",

    bullets: [
      "Photo carousel",
      "Automated sending of emails",
    ],
  }),

  createProject({
    title: "Netflix Web",

    type: "Front-End project",

    href:
      "https://main--flix-net-vd.netlify.app/",

    bullets: [
      "Photo carousel",
      "Operation of an API",
    ],
    image: thumbnailNetflix,
  }),

  createProject({
    image: thumbnailVinted,
    title: "Vinted Web",

    type: "Full-Stack project",

    href:
      "https://vinted-vincent.netlify.app/",

    bullets: [
      "Registration / login",
      "Data recovery",
      "Posting",
      "Announcements",
      "Search bar",
      "Payment",
      "Photo upload",
    ],
  }),

  createProject({
    title: "Rawg Web",

    type: "Full-Stack project",

    href:
      "https://rawg-by-vincent.netlify.app/",

    bullets: [
      "Registration / login",
      "Operation of an API",
      "Search bar",
      "Filters",
    ],
    image: thumbnailRawg,
  }),

  createProject({
    title: "Airbnb Mobile",

    type: "Full-Stack project",

    image:
      airbnbLocalLogo,

    imageFit: "contain",

    bullets: [
      "Registration / login",
      "Editing the user profile",
      "Map display",
      "Geolocation",
      "Access to the image gallery",
      "Access to the camera",
    ],
  }),
];

/* =========================================================
   TECHNOLOGIES
   Every technology links to its official website/docs.
   ========================================================= */

const TECHNOLOGIES = [
  {
    src: renderLocalLogo,
    alt: "Render",
    href: "https://render.com/",
    h: 110,
  },


  {
    src: huggingFaceLocalLogo,
    alt: "Hugging Face",
    href: "https://huggingface.co/",
    h: 110,
  },

  {
    src:
      optimizedPython,

    alt: "Python",

    href:
      "https://www.python.org/",

    h: 130,

    primary: true,
  },

  {
    src:
      optimizedPm2,

    alt: "PM2",

    href:
      "https://pm2.keymetrics.io/",

    h: 95,

    primary: true,
  },

  {
    src:
      optimizedDjango,

    alt: "Django",

    href:
      "https://www.djangoproject.com/",

    h: 130,

    primary: true,
  },

  {
    src:
      reactLocalLogo,

    alt: "React",

    href:
      "https://react.dev/",

    h: 100,
  },

  {
    src:
      mongodbLocalLogo,

    alt: "MongoDB",

    href:
      "https://www.mongodb.com/",

    h: 90,
  },

  {
    src:
      optimizedVuejs,

    alt: "Vue.js",

    href:
      "https://vuejs.org/",

    h: 95,
  },

  {
    src:
      optimizedJsx,

    alt: "JSX",

    href:
      "https://react.dev/learn/writing-markup-with-jsx",

    h: 95,
  },

  {
    src:
      optimizedNashtech,

    alt: "Expo",

    href:
      "https://expo.dev/",

    h: 110,
  },

  {
    src:
      optimizedGithub,

    alt: "GitHub",

    href:
      "https://github.com/",

    h: 95,
  },

  {
    src:
      vscodeLogo,

    alt: "Visual Studio Code",

    href:
      "https://code.visualstudio.com/",

    h: 95,
  },

  {
    src:
      nodejsLogo,

    alt: "Node.js",

    href:
      "https://nodejs.org/",

    h: 95,
  },

  {
    src:
      netlifyLocalLogo,

    alt: "Netlify",

    href:
      "https://www.netlify.com/",

    h: 90,
  },

  {
    src:
      optimizedPayment,

    alt: "Stripe",

    href:
      "https://stripe.com/",

    h: 95,
  },

  {
    src:
      cloudinaryLocalLogo,

    alt: "Cloudinary",

    href:
      "https://cloudinary.com/",

    h: 80,
  },

  {
    src:
      android_studioLocalLogo,

    alt: "Android Studio",

    href:
      "https://developer.android.com/studio",

    h: 80,
  },

  {
    src:
      optimizedPostman,

    alt: "Postman",

    href:
      "https://www.postman.com/",

    h: 85,
  },

  {
    src:
      axiosLocalLogo,

    alt: "Axios",

    href:
      "https://axios-http.com/",

    h: 70,
  },

  {
    src:
      javascriptLocalLogo,

    alt: "JavaScript",

    href:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript",

    h: 85,
  },

  {
    src:
      html5LocalLogo,

    alt: "HTML5",

    href:
      "https://developer.mozilla.org/en-US/docs/Web/HTML",

    h: 85,
  },

  {
    src:
      css3LocalLogo,

    alt: "CSS3",

    href:
      "https://developer.mozilla.org/en-US/docs/Web/CSS",

    h: 85,
  },

  {
    src:
      optimizedFlask,

    alt: "Flask",

    href:
      "https://flask.palletsprojects.com/",

    h: 110,
  },

  {
    src:
      optimizedGstatic,

    alt: "Northflank",

    href:
      "https://northflank.com/",

    h: 110,
  },

  {
    src:
      mernLogo,

    alt: "MERN Stack",

    href:
      "https://www.mongodb.com/resources/languages/mern-stack",

    h: 110,
  },

  {
    src:
      optimizedMariadb,

    alt: "MariaDB",

    href:
      "https://mariadb.org/",

    h: 110,
  },

  {
    src:
      phpmyadminLocalLogo,

    alt: "phpMyAdmin",

    href:
      "https://www.phpmyadmin.net/",

    h: 110,
  },

  {
    src:
      optimizedXquartz,

    alt: "XQuartz",

    href:
      "https://www.xquartz.org/",

    h: 110,
  },
];

const PRIMARY_TECHNOLOGIES =
  TECHNOLOGIES.filter(
    (technology) => technology.primary
  );

const SECONDARY_TECHNOLOGIES =
  TECHNOLOGIES.filter(
    (technology) => !technology.primary
  );

/* =========================================================
   CONTACT
   ========================================================= */

const CONTACT = {
  email:
    "desmontvincent@gmail.com",

  linkedin:
    "https://www.linkedin.com/in/vincent-desmouceaux-277b3b244/",

  github:
    "https://github.com/VincentDesmouceaux",

  icons: {
    mail:
      `${import.meta.env.BASE_URL.replace(/\/$/, "")}/icons/mail.svg`,

    linkedin:
      optimizedLinkedinSocial,

    github:
      optimizedGithubSocial,
  },
};

/* =========================================================
   APP
   ========================================================= */

function App() {
  return (
    <div className="app">

      <header className="header">

        <div className="header-inner">

          <div>
            <h1 className="title">
              {PROFILE.fullName}
            </h1>

            <p className="subtitle">
              {PROFILE.headline}
            </p>

            <p className="meta">
              {PROFILE.location}
            </p>
          </div>

          <div className="header-media">
            <RemoteImg
              className="profile-pic"
              src={PROFILE.avatarUrl}
              alt={`Portrait of ${PROFILE.fullName}`}
              fallbackSrc={PROFILE.avatarFallback}
              fit="cover"
              loading="eager"
              width={190}
              height={190}
            />
          </div>

        </div>

        <nav
          className="nav"
          aria-label="Portfolio navigation"
        >
          <a href="#about-me">
            About me
          </a>

          <a href="#education">
            Education
          </a>

          <a href="#experience">
            Experience
          </a>

          <a href="#projects">
            Projects
          </a>

          <a href="#contact">
            Contact
          </a>
        </nav>

      </header>

      <main className="main">

        <Section
          id="about-me"
          title="About me"
        >
          <div className="about">

            <div className="about-text">

              <p className="about-lead">

                <strong>
                  {PROFILE.fullName}
                </strong>

                <br />

                <span className="muted">
                  {PROFILE.headline}
                </span>

                {" — "}

                {PROFILE.location}

              </p>

              {PROFILE.summary.map(
                (paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                )
              )}

              <div className="links">

                {LINKS.map((link) => (
                  <ExternalLink
                    key={link.label}
                    href={link.href}
                    ariaLabel={`Open ${link.label}`}
                  >
                    {link.label}
                  </ExternalLink>
                ))}

              </div>

            </div>

            <div className="about-gifs">

              <AnimatedVideo
                label="Computer animation"
                poster={animation2Poster}
                width={420}
                height={375}
                sources={[
                  { src: animation2Webm, type: "video/webm" },
                  { src: animation2Mp4, type: "video/mp4" },
                ]}
              />

              <AnimatedVideo
                label="Developer animation"
                poster={animation1Poster}
                width={480}
                height={328}
                sources={[
                  { src: animation1Mp4, type: "video/mp4" },
                  { src: animation1Webm, type: "video/webm" },
                ]}
              />

            </div>

          </div>
        </Section>

        <Section
          id="education"
          title="Education"
        >

          <div className="cards">

            {EDUCATION.map((education) => (
              <InfoCard
                key={education.title}
                title={education.title}
                meta={`${education.org} — ${education.period}`}
                items={education.details}
              />
            ))}

          </div>

          <TechGroup
            technologies={
              PRIMARY_TECHNOLOGIES
            }
            className="tech-logos-primary"
          />

          <TechGroup
            technologies={
              SECONDARY_TECHNOLOGIES
            }
            className="tech-logos-secondary"
          />

        </Section>

        <Section
          id="experience"
          title="Experience"
        >

          <div className="cards">

            {EXPERIENCE.map((experience) => (
              <InfoCard
                key={`${experience.company}-${experience.role}`}
                title={experience.role}
                meta={`${experience.company} — ${experience.location} — ${experience.period}`}
                items={experience.bullets}
              />
            ))}

          </div>

        </Section>

        <Section
          id="projects"
          title="Machine Learning & Software Projects"
        >

          <div className="projects">

            {PROJECTS.map((project) => (
              
              <ProjectCard
                key={project.title}
                project={project}
              />

            ))}

          </div>

        </Section>

        <Section
          id="contact"
          title="Contact"
        >

          <div className="contact">

            <ContactItem
              icon={CONTACT.icons.mail}
              alt="Email"
              href={`mailto:${CONTACT.email}`}
              label={CONTACT.email}
              external={false}
            />

            <ContactItem
              icon={CONTACT.icons.linkedin}
              alt="LinkedIn"
              href={CONTACT.linkedin}
              label="LinkedIn"
            />

            <ContactItem
              icon={CONTACT.icons.github}
              alt="GitHub"
              href={CONTACT.github}
              label="GitHub"
            />

          </div>

        </Section>

      </main>

      <footer className="footer">

        <p>
          Portfolio — {PROFILE.fullName}
        </p>

        <p>
          Built with React
        </p>

        <p>
          {new Date().getFullYear()}
        </p>

      </footer>

    </div>
  );
}

export default App;
