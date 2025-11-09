// src/components/CourseCreate.js

import React, { useState } from 'react';
import { generateClient } from 'aws-amplify/api';
import { createCourse } from '../graphql/mutations';

// Tạo client bên ngoài component
const client = generateClient();

function CourseCreate() {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    if (!title) return;

    setLoading(true);
    try {
      // Dùng client.graphql() (chuẩn v6)
      await client.graphql({
        query: createCourse,
        variables: {
          input: {
            title: title,
            description: "" // Có thể thêm trường description nếu muốn
          }
        }
      });
      
      alert('Tạo khóa học thành công!');
      setTitle(''); // Xóa form
    } catch (err) {
      console.error('Lỗi tạo khóa học:', err);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleCreateCourse} style={{ margin: '20px 0' }}>
      <h3>Tạo khóa học mới</h3>
      <input
        type="text"
        placeholder="Tên khóa học"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Đang tạo...' : 'Tạo'}
      </button>
    </form>
  );
}

export default CourseCreate;