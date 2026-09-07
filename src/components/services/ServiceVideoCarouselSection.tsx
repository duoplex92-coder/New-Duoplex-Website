"use client";

import VideoCarousel from "@/components/VideoCarousel";

const items = [
  {
    sourceType: "url" as const,
    url: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
    upload: "",
    poster: {
      src: "https://framerusercontent.com/images/f9RiWoNpmlCMqVRIHz8l8wYfeI.jpg",
      alt: "Poster",
    },
  },
  {
    sourceType: "url" as const,
    url: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4",
    upload: "",
    poster: {
      src: "https://framerusercontent.com/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.jpg",
      alt: "Poster",
    },
  },
];

export function ServiceVideoCarouselSection({
  accentText = "text-duoplex-blue",
}: {
  accentText?: string;
}) {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 pb-4 pt-16 lg:px-8 lg:pt-20">
        <p
          className={`text-center text-xs font-medium uppercase tracking-widest ${accentText}`}
        >
          In motion
        </p>
        <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          See the work in motion
        </h2>
      </div>
      <div className="relative h-[60vh] w-full">
        <VideoCarousel
          items={items}
          orientation="horizontal"
          cardWidth={270}
          cardHeight={420}
          spacing={74}
          depth={260}
          perspective={1000}
          radius="16px"
          cardBackground="#000000"
          showDots
          showButtons
          dotSize={8}
          dotGap={8}
          arrowSize={36}
          arrowIconSize={18}
          arrowStrokeWidth={2}
          arrowInset={12}
          autoAdvance={false}
          autoAdvanceSeconds={4}
          loop
          mutedDefault
          uiColor="#000000"
          uiBackground="#FFFFFF"
          inactiveBlur={10}
          inactiveScale={0.92}
          hoverZoom={1.03}
          inactiveOpacity={1}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </section>
  );
}
