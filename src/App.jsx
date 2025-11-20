import React from 'react';
import Header from './components/Header';
import StudentLists from './components/StudentLists';
import DirectoryStats from './components/DirectoryStats';
import Footer from './components/Footer';

const activeStudents = [
  { id: 'A1', name: 'Ayaan Khan', rollNumber: 'A1', course: 'BCA', email: 'ayaan.khan@example.com', skills: ['JavaScript','React','HTML'], isActive: true },
  { id: 'A2', name: 'Riya Sharma', rollNumber: 'A2', course: 'BBA', email: 'riya.sharma@example.com', skills: ['Communication','Management'], isActive: true },
  { id: 'A3', name: 'Kabir Patel', rollNumber: 'A3', course: 'B.Tech', email: 'kabir.patel@example.com', skills: ['C++','Data Structures'], isActive: true },
  { id: 'A4', name: 'Sara Gupta', rollNumber: 'A4', course: 'BA', email: 'sara.gupta@example.com', skills: ['Photoshop','HTML','CSS'], isActive: true }
];

const alumniStudents = [
  { id: 'L1', name: 'Arjun Verma', rollNumber: 'L1', course: 'MBA', email: 'arjun.verma@example.com', skills: ['Leadership','Finance'], isActive: false },
  { id: 'L2', name: 'Meera Singh', rollNumber: 'L2', course: 'MCA', email: 'meera.singh@example.com', skills: ['React','Node.js'], isActive: false },
  { id: 'L3', name: 'Rohit Kumar', rollNumber: 'L3', course: 'M.Tech', email: 'rohit.kumar@example.com', skills: ['Machine Learning','Python'], isActive: false }
];

const allStudents = [...activeStudents, ...alumniStudents];

export default function App(){
  return (
    <div className="container page">
      <Header title="Student Directory 2025" subtitle="Full Stack Development Batch" author="Khaleel ibrahim bk" />

      <DirectoryStats allStudents={allStudents} activeCount={activeStudents.length} alumniCount={alumniStudents.length} />

      <StudentLists activeStudents={activeStudents} alumniStudents={alumniStudents} />

      <Footer institute="ABC Institute of Technology — Full Stack Development" contact="class.portal@example.com" year={2025} />
    </div>
  );
}
