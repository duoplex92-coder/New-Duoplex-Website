"use client";

import VideoCarousel, {
  DEFAULT_VIDEO_CAROUSEL_ITEMS,
} from "@/components/VideoCarousel";

export default function VideoCarouselPage() {
  return (
    <main className="flex h-dvh w-screen items-center justify-center overflow-hidden bg-white">
      <section className="h-[60%] w-full">
        <VideoCarousel
        items={DEFAULT_VIDEO_CAROUSEL_ITEMS}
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
      </section>
    </main>
  );
}
