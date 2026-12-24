import { useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import gallery1 from "@/assets/gallery/gallery-1.jpg";
import gallery2 from "@/assets/gallery/gallery-2.jpg";
import gallery3 from "@/assets/gallery/gallery-3.jpg";
import gallery4 from "@/assets/gallery/gallery-4.jpg";
import gallery5 from "@/assets/gallery/gallery-5.jpg";
import gallery6 from "@/assets/gallery/gallery-6.jpg";
import gallery7 from "@/assets/gallery/gallery-7.jpg";
import gallery8 from "@/assets/gallery/gallery-8.jpg";
import hpeCampus from "@/assets/gallery/hpe-campus.png.asset.json";
import gallery10 from "@/assets/gallery/gallery-10.jpg";
import vitTechTower from "@/assets/gallery/vit-tech-tower.jpg";

const galleryImages = [
  { src: gallery1, alt: "UC Davis Water Tower" },
  { src: vitTechTower, alt: "VIT Technology Tower" },
  { src: gallery3, alt: "At UC Davis" },
  { src: gallery4, alt: "Golden Gate Bridge Sunset" },
  { src: gallery5, alt: "At Optum Office" },
  { src: gallery6, alt: "UC Davis Sign" },
  { src: gallery7, alt: "San Francisco Skyline" },
  { src: gallery8, alt: "Harvard Yard" },
  { src: hpeCampus.url, alt: "At Hewlett Packard Enterprise" },
  { src: gallery10, alt: "Lake Tahoe" },
];

const Gallery = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="gallery" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="font-sans text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
          Gallery
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent mx-auto mb-2" />
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Moments from my journey
        </p>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-xl" ref={emblaRef}>
            <div className="flex">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-2"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg group">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      style={{ imageRendering: 'auto' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white text-sm font-medium">
                        {image.alt}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background z-10"
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background z-10"
            onClick={scrollNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
