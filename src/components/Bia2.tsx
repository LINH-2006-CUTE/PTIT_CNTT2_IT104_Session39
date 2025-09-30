import { useState, type ChangeEvent } from "react";
import axios from "axios";

export default function UploadFiles() {
  const [files, setFiles] = useState<File[]>([]);
  const [imgs, setImgs] = useState<string[]>([]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  }

  async function handleClick() {
    if (files.length === 0) {
      console.log("Vui lòng chọn file");
      return;
    }

    try {
      const uploadPromises = files.map(async (file) => {
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", "upload");
        data.append("cloud_name", "db0fs129j");

        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/db0fs129j/image/upload",
          data
        );
        return res.data.secure_url;
      });

      const urls = await Promise.all(uploadPromises);
      setImgs(urls);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <input type="file" multiple onChange={handleChange} />
      <button onClick={handleClick}>Upload</button>

      {imgs.length > 0 && (
        <div>
          <p>Ảnh đã upload:</p>
          {imgs.map((url, index) => (
            <img key={index} src={url} alt={`Uploaded ${index}`} width="300" />
          ))}
        </div>
      )}
    </div>
  );
}
