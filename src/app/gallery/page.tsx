"use client";

import { Navbar } from "@/components/Navbar";
import EndlessGallery from "@/components/InfiniteGallery";

const items = [
  {
    title: "Apointify",
    year: 2025,
    link: "https://apointify.app/",
    image: { src: "/images/work/apointify-bg.png", alt: "Apointify" },
  },
  {
    title: "BTRtec",
    year: 2025,
    link: "https://www.btrtec.com/en-ca",
    image: { src: "/images/work/btrtec-bg.png", alt: "BTRtec" },
  },
  {
    title: "Grace Family Acupuncture",
    year: 2024,
    link: "https://www.gracefamilyacupuncture.com/",
    image: {
      src: "/images/work/grace-bg.png",
      alt: "Grace Family Acupuncture",
    },
  },
  {
    title: "Care Transport Qatar",
    year: 2024,
    link: "https://care-transport.netlify.app",
    image: {
      src: "/images/work/care-transport-bg.png",
      alt: "Care Transport Qatar",
    },
  },
];

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="h-dvh w-screen overflow-hidden bg-black pt-20">
      <div className="h-[calc(100dvh-5rem)] w-full">
        <EndlessGallery
          items={items}
          cellSize={220}
          backgroundColor="#0a0a0a"
          textColor="#a3a3a3"
          cellPadding={0}
          gap={12}
          zoomValue={0.7}
          warpSpeedShrink={0.15}
          warpEase={0.12}
          morphEnabled
          morphSquash={0.22}
          morphSkew={6}
          rgbAmount={8}
          scatter={0.6}
          sizeVariation={0.6}
          density={0.75}
          labels="floating"
          clickAction="lightbox"
          lightboxAR="fit"
          showArrows
          wheelEnabled
          introEnabled
          introDuration={0.8}
          introStagger={1.2}
          arcAmount={0.6}
          arcMaxAngleDeg={28}
          arcAxis="horizontal"
          edgeFade={0.25}
          parallaxEnabled
          parallaxStrength={0.1}
          parallaxEase={0.12}
          parallaxWhileDragging={false}
          inertiaEnabled
          throwFriction={0.92}
          throwVelocityScale={1}
          throwMinSpeed={80}
          throwMaxSpeed={2500}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      </main>
    </>
  );
}
