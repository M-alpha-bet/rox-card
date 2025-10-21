import { useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaPlay,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const VIDEO_ID = "ysz5S6PUM-U";
const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=6.4281,3.4219&z=14&output=embed";

function App() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <main className="min-h-screen max-w-full bg-secondary overflow-hidden text-highlight flex flex-col gap-8 py-8">
      <header className="px-5 flex flex-col gap-4">
        <h1>Rox Technologies Limited</h1>
      </header>
      <section className="px-4">
        <p className="text-[14px] leading-[18px]">
          Rox technologies limited is a company that provides lorem ipsum dolor
          sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
          quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
          velit esse cillum dolore eu fugiat nulla pariatur.
        </p>
      </section>
      <button className="bg-accent mx-[20px] text-highlight font-semibold rounded-full px-6 py-3">
        Book now
      </button>
      <section className="pt-4">
        <div className="w-full overflow-hidden rounded-2xl bg-secondary">
          {isVideoPlaying ? (
            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&modestbranding=1&rel=0`}
              title="Rox Technologies introduction video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsVideoPlaying(true)}
              className="relative w-full"
              aria-label="Play company introduction video"
            >
              <img
                src="/images/rox-image.png"
                alt="Rox Technologies video placeholder"
                className="w-full aspect-video object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                <span className="flex items-center justify-center rounded-full bg-accent text-secondary w-16 h-16">
                  <FaPlay size={22} />
                </span>
              </span>
            </button>
          )}
        </div>
      </section>

      <section className="px-5">
        <h2 className="text-2xl font-semibold mb-4">Connect with us</h2>
        <ul className="flex items-center gap-4">
          <li>
            <a
              href="https://www.facebook.com/roxtechnologies"
              target="_blank"
              rel="noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-highlight"
            >
              <FaFacebookF size={20} />
            </a>
          </li>
          <li>
            <a
              href="https://twitter.com/roxtechnologies"
              target="_blank"
              rel="noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-highlight"
            >
              <FaTwitter size={20} />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/company/roxtechnologies"
              target="_blank"
              rel="noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-highlight"
            >
              <FaLinkedinIn size={20} />
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/@roxtechnologies"
              target="_blank"
              rel="noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-highlight"
            >
              <FaYoutube size={20} />
            </a>
          </li>
        </ul>
      </section>
      <section className="pb-4">
        <iframe
          title="Rox Technologies location in Lagos"
          src={MAP_EMBED_SRC}
          className="w-full h-72 border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </main>
  );
}

export default App;
