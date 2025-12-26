import { useEffect, useState } from "react";
import api from "../api/axios";

function ImageGallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    api.get("/photos?_limit=12").then(res => setImages(res.data));
  }, []);

  return (
    <>
      <h2>Image Gallery</h2>
      <div className="gallery">
        {images.length === 0 ? (
  <p>No images found</p>
) : (
  images.map(img => (
    <img key={img.id} src={img.thumbnailUrl} alt="Loading..." />
  ))
)}
        {images.map(img => (
          <img key={img.id} src={img.thumbnailUrl} alt="Loading..." />
        ))}
      </div>
    </>
  );
}

export default ImageGallery;
