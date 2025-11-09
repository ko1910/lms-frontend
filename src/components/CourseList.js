// src/components/CourseList.js

import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
import { listCourses } from '../graphql/queries';

const client = generateClient();

// Nhận vào một prop 'onSelectCourse' để báo cho App.js biết
function CourseList({ onSelectCourse }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  async function fetchCourses() {
    setLoading(true);
    try {
      // Dùng client.graphql() (chuẩn v6)
      const result = await client.graphql({
        query: listCourses
      });
      setCourses(result.data.listCourses.items);
    } catch (err) {
      console.error('Lỗi lấy danh sách khóa học:', err);
    }
    setLoading(false);
  }

  if (loading) {
    return <p>Đang tải danh sách khóa học...</p>;
  }

  return (
    <div>
      <h3>Các khóa học hiện có</h3>
      <ul style={{ cursor: 'pointer' }}>
        {courses.map(course => (
          <li 
            key={course.id} 
            onClick={() => onSelectCourse(course.id)}
            style={{ padding: '5px', borderBottom: '1px solid #ccc' }}
          >
            {course.title}
          </li>
        ))}
      </ul>
      <button onClick={fetchCourses}>Tải lại</button>
    </div>
  );
}

export default CourseList;