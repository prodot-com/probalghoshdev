const Hero = () => {
  return (
    <div className="relative w-full max-w-5xl p-1.5">
      <link
        rel="preload"
        as="image"
        href="/hero/banner10.webp"
        type="image/webp"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- animated WebP is passed through as-is */}
      <img
        src="/hero/banner10.webp"
        alt="Probal Ghosh — Full Stack Developer"
        width={960}
        height={395}
        fetchPriority="high"
        decoding="async"
        className="w-full object-cover object-bottom rounded-[2px] h-[170px] md:h-[280px]"
      />

      <div className="absolute bottom-0 left-1/2 w-screen -translate-x-1/2" />
    </div>
  );
};

export default Hero;
