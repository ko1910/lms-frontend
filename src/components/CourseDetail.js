// src/components/CourseDetail.js

import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
// QUAN TRỌNG: Kiểm tra tên query 'modulesByCourseID' trong file queries.js
import { getCourse, modulesByCourseID } from '../graphql/queries'; 
import UploadComponent from './UploadComponent';

const client = generateClient();

function CourseDetail({ courseId, onBack }) {
  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dùng `key` để refresh UploadComponent
  const [uploadKey, setUploadKey] = useState(0); 

  // Hàm fetch dữ liệu
  const fetchDetails = async () => {
    if (!courseId) return;
    setLoading(true);
    try {
      // 1. Lấy thông tin khóa học
      const courseResult = await client.graphql({
        query: getCourse,
        variables: { id: courseId }
      });
      setCourse(courseResult.data.getCourse);

      // 2. Lấy các module của khóa học
      const moduleResult = await client.graphql({
        query: modulesByCourseID, // Query tự động tạo bởi @index
        variables: { courseID: courseId }
      });
      setModules(moduleResult.data.modulesByCourseID.items);

    } catch (err) {
      console.error('Lỗi lấy chi tiết khóa học:', err);
    }
    setLoading(false);
  };

  // Tải dữ liệu khi component được gắn hoặc courseId thay đổi
  useEffect(() => {
    fetchDetails();
  }, [courseId]);

  // Hàm này được gọi từ UploadComponent
  const handleUploadSuccess = () => {
    // Sau khi upload thành công, tải lại danh sách module
    fetchDetails();
    // Thay đổi key để reset component Upload
    setUploadKey(prevKey => prevKey + 1);
  };

  if (loading) {
    return <p>Đang tải chi tiết...</p>;
  }

  if (!course) {
    return <p>Không tìm thấy khóa học.</p>;
  }

  return (
    <div>
      <button onClick={onBack}>&larr; Quay lại danh sách</button>
      <h2 style={{ color: 'blue' }}>{course.title}</h2>
      <p>{course.description}</p>
      
      <hr />
      
      <h3>Các bài giảng</h3>
      <ul>
        {modules.length > 0 ? (
          modules.map(mod => <li key={mod.id}>{mod.title}</li>)
        ) : (
          <p>Chưa có bài giảng nào.</p>
        )}
      </ul>
      
      <hr />

      <h3>Thêm bài giảng mới</h3>
      <UploadComponent 
        key={uploadKey} // Dùng key để reset form sau khi upload
        courseId={course.id} 
        onUploadSuccess={handleUploadSuccess} 
      />
    </div>
  );
}

export default CourseDetail;