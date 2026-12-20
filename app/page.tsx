import type { JSX } from "react";

const HomePage = (): JSX.Element => {
  return (
    <section
      aria-labelledby="intro-heading"
      className="relative isolate flex min-h-[calc(100dvh-80px)] flex-col items-center justify-center overflow-hidden px-6 py-12 text-center md:px-12"
    >
      {/* Grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:50px_50px]"
      />

      {/* Blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]"
      />

      {/* Purple glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]"
      />

      <h1
        id="intro-heading"
        className="text-3xl font-bold tracking-tight md:text-5xl lg:text-6xl"
      >
        Hi, I&apos;m a Software Engineer
      </h1>

      <p className="mt-4 text-xl font-medium text-blue-600 md:text-2xl lg:text-3xl">
        Front-End Developer
      </p>

      <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-200 md:mt-8 md:text-xl lg:text-2xl">
        I&apos;m passionate about turning ideas into meaningful digital
        experiences that make a difference. I enjoy solving complex problems and
        creating intuitive, engaging applications that people love to use.
      </p>
    </section>
  );
};

export default HomePage;
