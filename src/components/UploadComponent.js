// src/components/UploadComponent.js

import React, { useState } from 'react';
import { generateClient } from 'aws-amplify/api';
import { uploadData } from 'aws-amplify/storage'; // <-- Chuẩn v6 cho Storage
import { createModule } from '../graphql/mutations';

const client = generateClient();

// Nhận courseId từ component cha (CourseDetail)
function UploadComponent({ courseId, onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Vui lòng chọn file');
      return;
    }
    if (!courseId) {
      alert('Lỗi: Không tìm thấy ID khóa học.');
      return;
    }

    setLoading(true);
    try {
      // 1. Upload file lên S3 (chuẩn v6)
      // Chúng ta dùng file.name làm key
      const uploadResult = await uploadData({
        key: file.name,
        data: file
      }).result;

      const s3Key = uploadResult.key;
      console.log('Upload thành công! Key:', s3Key);

      // 2. Tạo Module trong DynamoDB
      await client.graphql({
        query: createModule,
        variables: {
          input: {
            title: file.name,
            videoUrl: s3Key, // Lưu key (tên file) S3
            courseID: courseId // <-- Dùng ID được truyền vào
          }
        }
      });

      alert('Đã tạo bài giảng và upload video thành công!');
      if (onUploadSuccess) {
        onUploadSuccess(); // Báo cho cha biết để tải lại danh sách
      }
      setFile(null); // Xóa file
    } catch (error) {
      console.error('Lỗi upload:', error);
    }
    setLoading(false);
  };

  return (
    <div>
      <input 
        type="file" 
        accept="video/*" 
        onChange={handleFileChange} 
        disabled={loading}
      />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Đang tải...' : 'Upload Video Bài giảng'}
      </button>
    </div>
  );
}

export default UploadComponent;