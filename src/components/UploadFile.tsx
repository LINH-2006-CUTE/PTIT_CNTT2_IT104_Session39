import { useState, type ChangeEvent} from 'react';
import axios from 'axios';

export default function UploadFile() {
  const [file, setFile] = useState<File | null>(null);
  const [img, setImg] = useState("");

  function handleChange(e:ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  }
  async function handleClick() {
    if (!file) {
      console.log("Vui lòng chọn file");
      return;
    }
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "upload");
    data.append("cloud_name", "des6fq9th");
    try {
      const res = await axios.post("https://api.cloudinary.com/v1_1/des6fq9th/image/upload", data);
      setImg(res.data.secure_url);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <h2>Upload Ảnh lên Cloudinary</h2>
      <input type="file" onChange={handleChange} />
      <button onClick={handleClick}>Upload</button>

      {img && (
        <div>
          <p>Ảnh đã upload:</p>
          <img src={img} alt="Uploaded" width="300" />
        </div>
      )}
    </div>
  );
}
