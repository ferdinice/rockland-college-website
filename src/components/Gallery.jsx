import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all");

  // Gallery images data - replace with your actual image files
  const galleryImages = [
    {
      id: 1,
      src: "/images/gallery/campus-1.jpg", // Replace with your image
      alt: "Rockland College Main Campus",
      title: "Main Campus",
      description: "Modern campus infrastructure with green spaces",
      category: "campus",
      placeholderColor: "bg-blue-200",
    },
    {
      id: 2,
      src: "/images/gallery/library-1.jpg",
      alt: "College Library",
      title: "Digital Library",
      description: "State-of-the-art library with extensive collection",
      category: "facilities",
      placeholderColor: "bg-green-200",
    },
    {
      id: 3,
      src: "/images/gallery/lab-1.jpg",
      alt: "Science Laboratory",
      title: "Science Lab",
      description: "Advanced laboratory for research and experiments",
      category: "labs",
      placeholderColor: "bg-purple-200",
    },
    {
      id: 4,
      src: "/images/gallery/sports-1.jpg",
      alt: "Sports Complex",
      title: "Sports Arena",
      description: "Olympic-size sports facilities",
      category: "sports",
      placeholderColor: "bg-red-200",
    },
    {
      id: 5,
      src: "/images/gallery/classroom-1.jpg",
      alt: "Smart Classroom",
      title: "Smart Classroom",
      description: "Technology-enabled interactive learning space",
      category: "classrooms",
      placeholderColor: "bg-yellow-200",
    },
    {
      id: 6,
      src: "/images/gallery/event-1.jpg",
      alt: "College Event",
      title: "Annual Fest",
      description: "Cultural and technical festivals",
      category: "events",
      placeholderColor: "bg-indigo-200",
    },
    {
      id: 7,
      src: "/images/gallery/cafeteria-1.jpg",
      alt: "College Cafeteria",
      title: "Cafeteria",
      description: "Modern dining facilities for students",
      category: "facilities",
      placeholderColor: "bg-pink-200",
    },
    {
      id: 8,
      src: "/images/gallery/auditorium-1.jpg",
      alt: "College Auditorium",
      title: "Auditorium",
      description: "800-seat auditorium for events and seminars",
      category: "facilities",
      placeholderColor: "bg-teal-200",
    },
  ];

  // Categories for filtering
  const categories = [
    { id: "all", name: "All Photos" },
    { id: "campus", name: "Campus" },
    { id: "facilities", name: "Facilities" },
    { id: "labs", name: "Laboratories" },
    { id: "sports", name: "Sports" },
    { id: "events", name: "Events" },
    { id: "classrooms", name: "Classrooms" },
  ];

  // Filter images based on selected category
  const filteredImages =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  // Navigation functions for lightbox
  const handleNext = () => {
    if (selectedImage) {
      const currentIndex = galleryImages.findIndex(
        (img) => img.id === selectedImage.id
      );
      const nextIndex = (currentIndex + 1) % galleryImages.length;
      setSelectedImage(galleryImages[nextIndex]);
    }
  };

  const handlePrev = () => {
    if (selectedImage) {
      const currentIndex = galleryImages.findIndex(
        (img) => img.id === selectedImage.id
      );
      const prevIndex =
        (currentIndex - 1 + galleryImages.length) % galleryImages.length;
      setSelectedImage(galleryImages[prevIndex]);
    }
  };

  // Function to handle image error (fallback to placeholder)
  const handleImageError = (e, image) => {
    e.target.style.display = "none";
    const placeholder = document.getElementById(`placeholder-${image.id}`);
    if (placeholder) placeholder.style.display = "flex";
  };

  return (
    <section
      id="gallery"
      className="py-16 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Campus <span className="text-blue-600">Gallery</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our world-class campus facilities at Rockland College
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                filter === category.id
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white"
              onClick={() => setSelectedImage(image)}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                {/* Actual Image */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => handleImageError(e, image)}
                />

                {/* Fallback Placeholder (shows if image fails to load) */}
                <div
                  id={`placeholder-${image.id}`}
                  className={`hidden absolute inset-0 ${image.placeholderColor} items-center justify-center`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2">🏫</div>
                    <p className="text-gray-700 font-medium">{image.title}</p>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                    <p className="text-gray-200 text-sm">{image.description}</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Image Info (visible on mobile) */}
              <div className="p-4 lg:hidden">
                <h3 className="font-bold text-gray-900">{image.title}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl">
            View Complete Gallery
          </button>
        </div>
      </div>

      {/* Lightbox/Modal for Image View */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 z-10"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Display */}
            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="relative h-[70vh]">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = "none";
                    const placeholder =
                      document.getElementById("modal-placeholder");
                    if (placeholder) placeholder.style.display = "flex";
                  }}
                />

                {/* Fallback for modal */}
                <div
                  id="modal-placeholder"
                  className="hidden absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-100 items-center justify-center"
                >
                  <div className="text-center">
                    <div className="text-8xl mb-4">🏫</div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">
                      {selectedImage.title}
                    </h3>
                    <p className="text-gray-600">{selectedImage.description}</p>
                  </div>
                </div>
              </div>

              {/* Image Info */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {selectedImage.title}
                </h3>
                <p className="text-gray-600 text-lg mb-4">
                  {selectedImage.description}
                </p>
                <div className="flex items-center justify-between text-gray-500">
                  <span>
                    Image {selectedImage.id} of {galleryImages.length}
                  </span>
                  <button
                    onClick={() => window.open(selectedImage.src, "_blank")}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    View Original
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
