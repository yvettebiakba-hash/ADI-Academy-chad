import { useEffect, useState } from 'react';

interface Slide {
  id: string;
  slide_number: number;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
}

interface CarouselProps {
  slides: Slide[];
}

export default function Carousel({ slides }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative w-full h-[90vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image_url})` }}
          >
            <div className="w-full h-full bg-gradient-to-br from-[#001a5c]/30 to-[#003087]/30 flex items-center justify-center px-6">
              <div className="text-center text-white max-w-3xl">
                <AnimatedText
                  text={slide.title}
                  className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg"
                  index={index}
                />
                {slide.subtitle && (
                  <AnimatedText
                    text={slide.subtitle}
                    className="text-xl md:text-2xl font-semibold mb-2 text-[#f9a825] drop-shadow-md"
                    index={index}
                  />
                )}
                {slide.description && (
                  <AnimatedText
                    text={slide.description}
                    className="text-lg md:text-xl text-white/90 drop-shadow-sm"
                    index={index}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AnimatedText({
  text,
  className,
  index,
}: {
  text: string;
  className?: string;
  index: number;
}) {
  const words = text.split(' ');
  return (
    <div key={`${text}-${index}`} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block opacity-0 animate-word"
          style={{ animationDelay: `${i * 0.2}s` }}
        >
          {word}&nbsp;
        </span>
      ))}
    </div>
  );
}
