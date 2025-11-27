import { useState } from "react";

export default function Galerie() {
  const photos = [
  "/4.jpg",
  "/5.jpg",
  "/6.jpg",
  "/11.jpg",
  "/12.jpg",
  "/14.jpg",
  "/15.jpg",
  "/20.jpg",
  "/22.jpg",
  "/363.jpg",
  "/ba63.jpg",
  "/c32.jpg",


];


  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-[#001a5c] mb-12 text-center">
          Galerie Photo
        </h2>

        {/* Grille des photos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="cursor-pointer overflow-hidden rounded-lg shadow hover:shadow-lg transition-transform hover:scale-105"
              onClick={() => setSelectedPhoto(photo)}
            >
              <img
                src={photo}
                alt={`Photo ${index + 1}`}
                className="w-full h-48 object-cover"
              />
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            onClick={() => setSelectedPhoto(null)}
          >
            <img
              src={selectedPhoto}
              alt="Selected"
              className="max-h-[90%] max-w-[90%] rounded-lg shadow-lg"
            />
          </div>
        )}
      </div>
    </section>
  );
}
