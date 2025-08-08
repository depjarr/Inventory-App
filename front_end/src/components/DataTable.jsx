import React, { useState } from "react";

const UploadImage = ({ onUpload }) => {
  const [images, setImages] = useState([]);

  const handleChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length < 3) {
      alert("Minimal upload 3 gambar");
      return;
    }
    setImages(files);
    onUpload(files);
  };

  return (
    <div>
      <input type="file" multiple onChange={handleChange} />
      <div className="flex gap-2 mt-2">
        {images.map((file, index) => (
          <img
            key={index}
            src={URL.createObjectURL(file)}
            alt="Preview"
            className="w-20 h-20 object-cover rounded"
          />
        ))}
      </div>
    </div>
  );
};

export default UploadImage;
