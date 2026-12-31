import { useState, useEffect, useRef } from "react";

import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  Send,
  Palette,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Camera as Instagram,
} from "lucide-react";

import brushArtwork from "../../assets/artist-brush.webp";

import "./Contact.css";

/* =====================================
   CONTACT INFORMATION
===================================== */

const studioDetails = {
  artist: "M. Gokila",
  qualification: "Fine Artist · Diploma in Fine Arts",
  phone: "86088 29705",
  phoneLink: "+918608829705",
  email: "Gokilamani70@gmail.com",
  academy: "G-Art Academy",
  academyPhone: "+91 95000 29339",
  academyPhoneLink: "+919500029339",
  instagram: "@g_art_academy_chennai",
  instagramUrl:
    "https://www.instagram.com/g_art_academy_chennai/",
  mapsUrl:
    "https://maps.app.goo.gl/nbpUoNduWoXKELHa9?g_st=ac",
  address: [
    "No. 57, Sakthi Nagar, 21st Street,",
    "NT Patel Road, Nerkundram,",
    "Chennai – 600107,",
    "Tamil Nadu, India.",
  ],
};

/* =====================================
   ENQUIRY CATEGORIES
===================================== */

const enquiryCategories = [
  {
    id: "artwork",
    label: "Artist Enquiries",
    title: "Original Artwork",
    description:
      "Discuss paintings, commissions, portraits and exhibitions.",
    enquiry: "Artwork Enquiry",
    icon: Palette,
    theme: "peach",
  },
  {
    id: "academy",
    label: "Academy Enquiries",
    title: "Learning & Admissions",
    description:
      "Connect for course information, student guidance and class details.",
    enquiry: "Academy Admission",
    icon: GraduationCap,
    theme: "sage",
  },
  {
    id: "collaboration",
    label: "Professional Connect",
    title: "Creative Collaborations",
    description:
      "Start a professional conversation for events, ideas or partnerships.",
    enquiry: "Creative Collaboration",
    icon: Sparkles,
    theme: "ochre",
  },
];

const enquiryOptions = [
  "Artwork Enquiry",
  "Academy Admission",
  "Art Classes & Courses",
  "Creative Collaboration",
  "General Enquiry",
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  enquiry: "",
  message: "",
};

/* =====================================
   CONTACT COMPONENT
===================================== */

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [emailPrepared, setEmailPrepared] = useState(false);

  const formSectionRef = useRef(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;

    document.title =
      "Contact | M. Gokila — Fine Artist & G-Art Academy";

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  /* Form input handling */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setEmailPrepared(false);
  };

  /* Enquiry category selection */

  const handleEnquirySelect = (enquiry) => {
    setFormData((previous) => ({
      ...previous,
      enquiry,
    }));

    setEmailPrepared(false);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    formSectionRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
      block: "start",
    });

    nameInputRef.current?.focus({
      preventScroll: true,
    });
  };

  /* Email form submission */

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = `Website Enquiry - ${formData.enquiry}`;

    const body = [
      "Dear Ms. Gokila,",
      "",
      formData.message.trim(),
      "",
      "--------------------------------",
      "Enquiry Details",
      "--------------------------------",
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Phone: ${formData.phone.trim() || "Not provided"}`,
      `Enquiry Type: ${formData.enquiry}`,
      "",
      "Thank you.",
    ].join("\n");

    const mailtoLink =
      `mailto:${studioDetails.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setEmailPrepared(true);
    window.location.href = mailtoLink;
  };

  return (
    <div className="artisan-contact">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section
        className="ac-hero"
        aria-labelledby="contact-heading"
      >
        <div className="ac-container">
          <div className="ac-hero-grid">

            {/* Hero left content */}

            <div className="ac-hero-copy">
              <span className="ac-kicker">
                <span aria-hidden="true" />
                Contact
              </span>

              <h1 id="contact-heading">
                Let’s create
                <em>something meaningful.</em>
              </h1>

              <p>
                For artwork enquiries, collaborations, academy
                admissions or creative discussions,feel free to
                connect. Every artistic journey begins with a
                thoughtful conversation.
              </p>
            </div>

            {/* =====================================
                HERO BRUSH ARTWORK — CORRECTED
            ===================================== */}

            <div className="ac-hero-visual">

              <img
                src={brushArtwork}
                className="ac-brush-artwork"
                alt=""
                aria-hidden="true"
                loading="eager"
                draggable={false}
              />

              {/* Reach Out Card */}

              <div className="ac-reach-card">
                <span className="ac-reach-label">
                  Reach Out
                </span>

                <a
                  href={`tel:${studioDetails.phoneLink}`}
                  className="ac-reach-link"
                >
                  <Phone
                    size={23}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span>Call the studio</span>

                  <ArrowUpRight
                    className="ac-reach-arrow"
                    size={17}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={`mailto:${studioDetails.email}`}
                  className="ac-reach-link"
                >
                  <Mail
                    size={23}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span>Email the artist</span>

                  <ArrowUpRight
                    className="ac-reach-arrow"
                    size={17}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={studioDetails.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ac-reach-link"
                >
                  <MapPin
                    size={24}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span>Visit G-Art Academy</span>

                  <ArrowUpRight
                    className="ac-reach-arrow"
                    size={17}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* =====================================
              ENQUIRY CATEGORY CARDS
          ===================================== */}

          <div className="ac-enquiry-grid">
            {enquiryCategories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  type="button"
                  key={category.id}
                  className={`ac-enquiry-card ac-card-${category.theme}`}
                  onClick={() =>
                    handleEnquirySelect(category.enquiry)
                  }
                >
                  <span
                    className="ac-small-brush"
                    aria-hidden="true"
                  />

                  <span className="ac-category-label">
                    {category.label}
                  </span>

                  <h2>{category.title}</h2>

                  <p>{category.description}</p>

                  <div className="ac-category-bottom">
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                    <span>
                      Make an enquiry
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          CONTACT FORM & INFORMATION
      ===================================== */}

      <section
        className="ac-main-section"
        ref={formSectionRef}
        aria-labelledby="enquiry-heading"
      >
        <div className="ac-container">

          <div className="ac-section-heading">
            <span className="ac-kicker">
              <span aria-hidden="true" />
              Start a conversation
            </span>

            <h2 id="enquiry-heading">
              We would love to <em>hear from you.</em>
            </h2>

            <p>
              Share your ideas, questions or creative aspirations.
              Let’s explore the possibilities together.
            </p>
          </div>

          <div className="ac-main-grid">

            {/* CONTACT FORM */}

            <div className="ac-form-panel">
              <div className="ac-panel-heading">
                <span className="ac-panel-label">
                  01 / Your Enquiry
                </span>

                <h3>Send a message.</h3>

                <p>
                  Fill in your details and prepare your enquiry.
                </p>
              </div>

              <form
                className="ac-form"
                onSubmit={handleSubmit}
              >
                <div className="ac-form-row">

                  <div className="ac-field">
                    <label htmlFor="ac-name">
                      Full Name <span>*</span>
                    </label>

                    <input
                      ref={nameInputRef}
                      id="ac-name"
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      maxLength={100}
                      pattern=".*\S.*"
                      required
                    />
                  </div>

                  <div className="ac-field">
                    <label htmlFor="ac-phone">
                      Phone Number
                    </label>

                    <input
                      id="ac-phone"
                      type="tel"
                      name="phone"
                      placeholder="+91"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      maxLength={25}
                    />
                  </div>
                </div>

                <div className="ac-field">
                  <label htmlFor="ac-email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="ac-email"
                    type="email"
                    name="email"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={150}
                    required
                  />
                </div>

                <div className="ac-field">
                  <label htmlFor="ac-enquiry">
                    Enquiry Type <span>*</span>
                  </label>

                  <select
                    id="ac-enquiry"
                    name="enquiry"
                    value={formData.enquiry}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Select an enquiry type
                    </option>

                    {enquiryOptions.map((option) => (
                      <option value={option} key={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ac-field">
                  <label htmlFor="ac-message">
                    Your Message <span>*</span>
                  </label>

                  <textarea
                    id="ac-message"
                    name="message"
                    placeholder="Tell us about your ideas..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    maxLength={1500}
                    required
                    onInvalid={(event) => {
                      if (!event.target.value.trim()) {
                        event.target.setCustomValidity(
                          "Please enter your message."
                        );
                      }
                    }}
                    onInput={(event) => {
                      event.target.setCustomValidity(
                        event.target.value.trim()
                          ? ""
                          : "Please enter your message."
                      );
                    }}
                  />

                  <span className="ac-character-count">
                    {formData.message.length}/1500
                  </span>
                </div>

                <button
                  type="submit"
                  className="ac-submit-button"
                >
                  <span>Send via Email</span>
                  <Send
                    size={19}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>

                <p className="ac-form-note">
                  Your email application will open with the
                  prepared message. Review it and send the email
                  to complete your enquiry.
                </p>

                {emailPrepared && (
                  <div
                    className="ac-form-status"
                    role="status"
                  >
                    <CheckCircle2
                      size={21}
                      aria-hidden="true"
                    />

                    <p>
                      Your enquiry is prepared. Please send it
                      from your email application. If the app
                      did not open, email{" "}
                      <a href={`mailto:${studioDetails.email}`}>
                        {studioDetails.email}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* =====================================
                CONTACT SIDEBAR
            ===================================== */}

            <aside
              className="ac-contact-sidebar"
              aria-label="Artist and academy contact information"
            >
              <div className="ac-studio-panel">
                <span className="ac-panel-label">
                  02 / The Artist
                </span>

                <h3>{studioDetails.artist}</h3>

                <p>{studioDetails.qualification}</p>

                <div className="ac-studio-links">

                  <a href={`tel:${studioDetails.phoneLink}`}>
                    <Phone
                      size={20}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                    <span>
                      <small>Artist Phone</small>
                      <strong>{studioDetails.phone}</strong>
                    </span>

                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>

                  <a href={`mailto:${studioDetails.email}`}>
                    <Mail
                      size={20}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                    <span>
                      <small>Email Address</small>
                      <strong>{studioDetails.email}</strong>
                    </span>

                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>

                  <a
                    href={studioDetails.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram
                      size={20}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                    <span>
                      <small>Instagram</small>
                      <strong>{studioDetails.instagram}</strong>
                    </span>

                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Academy information */}

              <div className="ac-academy-panel">
                <span className="ac-panel-label">
                  03 / Art Education
                </span>

                <h3>G-Art Academy</h3>

                <p>A space to learn, practise and create.</p>

                <a
                  href={`tel:${studioDetails.academyPhoneLink}`}
                  className="ac-academy-phone"
                >
                  <Phone
                    size={19}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <span>{studioDetails.academyPhone}</span>
                </a>

                <div className="ac-academy-address">
                  <MapPin
                    size={23}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <address>
                    {studioDetails.address.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </div>

                <a
                  href={studioDetails.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ac-directions-button"
                >
                  Get Directions

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================
          CLOSING SECTION
      ===================================== */}

      <section className="ac-closing-section">
        <div
          className="ac-closing-brush"
          aria-hidden="true"
        />

        <div className="ac-container ac-closing-content">
          <Palette
            size={35}
            strokeWidth={1.2}
            aria-hidden="true"
          />

          <span className="ac-closing-label">
            Art · Expression · Education
          </span>

          <h2>
            Make room for <em>creativity.</em>
          </h2>

          <p>
            Discover the beauty of artistic expression with
            M. Gokila and G-Art Academy.
          </p>

          <a
            href={studioDetails.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ac-social-button"
          >
            <Instagram size={19} aria-hidden="true" />

            Follow the creative journey

            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;