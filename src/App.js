// src/App.js

import React, { useState } from 'react';
import { withAuthenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';

// Import các component
import CourseCreate from './components/CourseCreate';
import CourseList from './components/CourseList';
import CourseDetail from './components/CourseDetail';

function App({ signOut, user }) {
  // State để biết đang xem khóa học nào
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  const handleSelectCourse = (id) => {
    setSelectedCourseId(id);
  };

  const handleBackToList = () => {
    setSelectedCourseId(null);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Hệ thống LMS (Xin chào, {user?.attributes?.email || user?.username})</h1>
      <button onClick={signOut} style={{ marginBottom: '20px' }}>Đăng xuất</button>
      
      <hr />

      {/* Nếu CHƯA chọn khóa học, hiển thị Danh sách và Form tạo.
        Nếu ĐÃ chọn, hiển thị Chi tiết.
      */}
      {!selectedCourseId ? (
        <>
          <CourseCreate />
          <hr />
          <CourseList onSelectCourse={handleSelectCourse} />
        </>
      ) : (
        <CourseDetail 
          courseId={selectedCourseId} 
          onBack={handleBackToList} 
        />
      )}
    </div>
  );
}

export default withAuthenticator(App);