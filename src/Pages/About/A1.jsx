import { useRef } from "react";
import { ArrowDown } from "lucide-react";

import studioImage from "../../assets/about-studio.webp";
import artworkImage from "../../assets/about-artwork.webp";

import "./A1.css";

const A1 = () => {
  const visualRef = useRef(null);

  /* =====================================
     INTERACTIVE 3D PARALLAX
  ===================================== */

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const visual = visualRef.current;

    if (!visual) return;

    const rect = visual.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    visual.style.setProperty(
      "--a1-rotate-x",
      `${y * -10}deg`
    );

    visual.style.setProperty(
      "--a1-rotate-y",
      `${x * 10}deg`
    );

    visual.style.setProperty(
      "--a1-move-x",
      `${x * 24}px`
    );

    visual.style.setProperty(
      "--a1-move-y",
      `${y * 24}px`
    );
  };

  /* Reset perspective */

  const handlePointerLeave = () => {
    const visual = visualRef.current;

    if (!visual) return;

    visual.style.setProperty("--a1-rotate-x", "0deg");
    visual.style.setProperty("--a1-rotate-y", "0deg");
    visual.style.setProperty("--a1-move-x", "0px");
    visual.style.setProperty("--a1-move-y", "0px");
  };

  /* =====================================
     SMOOTH SCROLL TO OUR STORY
  ===================================== */

  const handleStoryScroll = (event) => {
    const storySection =
      document.getElementById("about-story");

    if (!storySection) return;

    event.preventDefault();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    storySection.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      className="a1-hero"
      aria-labelledby="a1-heading"
    >

      {/* =====================================
          BACKGROUND DECORATIONS
      ===================================== */}

      <div
        className="a1-background-glow"
        aria-hidden="true"
      />

      {/* =====================================
          MAIN HERO SECTION
      ===================================== */}

      <div className="a1-container">

        <div className="a1-hero-grid">

          {/* =====================================
              LEFT SIDE — HERO CONTENT
          ===================================== */}

          <div className="a1-hero-content">

            <div className="a1-eyebrow a1-reveal a1-delay-1">

              <span className="a1-eyebrow-line" />

              <span>About G-Art Academy</span>

            </div>

            {/* Main heading */}

            <h1
              className="a1-heading"
              id="a1-heading"
            >

              <span className="a1-heading-mask">

                <span className="a1-heading-line a1-line-1">
                  Where creativity
                </span>

              </span>

              <span className="a1-heading-mask">

                <span className="a1-heading-line a1-line-2">
                  finds its
                </span>

              </span>

              <span className="a1-heading-mask">

                <em className="a1-heading-line a1-line-3">
                  expression.
                </em>

              </span>

            </h1>

            {/* Description */}

            <p className="a1-description a1-reveal a1-delay-2">

              A space to discover the joy of art, develop
              creative skills and find your own expression
              through guided learning.

            </p>

            {/* CTA */}

            <div className="a1-actions a1-reveal a1-delay-3">

              <a
                href="#about-story"
                className="a1-primary-button"
                onClick={handleStoryScroll}
              >

                <span>Discover Our Story</span>

                <ArrowDown
                  size={19}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

              </a>

            </div>

            {/* Academy philosophy */}

            <div className="a1-philosophy a1-reveal a1-delay-4">

              <span
                className="a1-philosophy-line"
                aria-hidden="true"
              />

              <p>Art has no age limit.</p>

            </div>

          </div>

          {/* =====================================
              RIGHT SIDE — 3D ARTWORK EXPERIENCE
          ===================================== */}

          <div
            className="a1-visual"
            ref={visualRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onPointerCancel={handlePointerLeave}
          >

            {/* Editorial image number */}

            <div className="a1-visual-label">

              <span>The Art of Making</span>

              <span>/ 01</span>

            </div>

            {/* Main 3D scene */}

            <div className="a1-scene">

              {/* Main studio photograph */}

              <figure className="a1-main-frame">

                <div className="a1-photo-reveal">

                  <img
                    src={studioImage}
                    alt="An artist carefully painting Lord Shiva inside the G-Art Academy studio"
                    className="a1-studio-image"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                  />

                  <div
                    className="a1-photo-overlay"
                    aria-hidden="true"
                  />

                </div>

                <figcaption className="a1-image-caption">

                  In the Studio · G-Art Academy

                </figcaption>

              </figure>

              {/* Floating original artwork */}

              <div className="a1-floating-layer">

                <figure className="a1-floating-frame">

                  <img
                    src={artworkImage}
                    alt="Original painting of Lord Shiva featuring rich blue and warm orange tones"
                    className="a1-floating-image"
                    loading="eager"
                    decoding="async"
                    draggable={false}
                  />

                </figure>

              </div>

            </div>

            {/* Decorative shadow */}

            <div
              className="a1-scene-shadow"
              aria-hidden="true"
            />

          </div>

        </div>

      </div>

      {/* =====================================
          BOTTOM EDITORIAL STRIP
      ===================================== */}

      <div className="a1-bottom-strip">

        <div className="a1-strip-container">

          <span className="a1-strip-location">

            G-Art Academy · Chennai

          </span>

          <p className="a1-strip-tagline">

            Learn. Explore. Create.

          </p>

          <a
            href="#about-story"
            className="a1-strip-scroll"
            onClick={handleStoryScroll}
          >

            <span>01 / About Us</span>

            <ArrowDown
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </a>

        </div>

      </div>

    </section>
  );
};

export default A1;