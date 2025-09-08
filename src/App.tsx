import { useState } from "react";

type Course = {
  subject: string;
  grade: string;
};

function GPAApp() {
  const [subject, setSubject] = useState<string>("");
  const [grade, setGrade] = useState<string>("A");
  const [courses, setCourses] = useState<Course[]>([]);
  const [gpa, setGpa] = useState<number | null>(null); 

  const gradeToPoint: Record<string, number | null> = {
    A: 4.0,
    "B+": 3.5,
    B: 3.0,
    "C+": 2.5,
    C: 2.0,
    "D+": 1.5,
    D: 1.0,
    F: 0.0,
    W: null,
  };

  const addCourse = () => {
    if (subject.trim() === "") return;
    setCourses([...courses, { subject, grade }]);
    setSubject("");
    setGrade("A");
  };

  const deleteCourse = (index: number) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  const calculateGPA = () => {
    let totalPoints = 0;
    let count = 0;

    courses.forEach((c) => {
      const point = gradeToPoint[c.grade];
      if (point !== null) {
        totalPoints += point;
        count++;
      }
    });

    setGpa(count > 0 ? totalPoints / count : 0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>GPA Calculator</h1>

      <input
        type="text"
        placeholder="รายชื่อวิชา"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      <select value={grade} onChange={(e) => setGrade(e.target.value)}>
        <option value="A">A</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="C+">C+</option>
        <option value="C">C</option>
        <option value="D+">D+</option>
        <option value="D">D</option>
        <option value="F">F</option>
        <option value="W">W</option>
      </select>

      <button onClick={addCourse} style={{ marginLeft: "10px" }}>
        เพิ่มรายวิชา
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {courses.map((c, index) => (
          <li
            key={index}
            style={{
              margin: "8px 0",
              color: c.grade === "F" ? "red" : "black",
            }}
          >
            {c.subject} - {c.grade}
            <button
              onClick={() => deleteCourse(index)}
              style={{ marginLeft: 10, color: "red" }}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>

      <button onClick={calculateGPA} style={{ marginTop: "20px" }}>
        คำนวณ GPA
      </button>

      {gpa !== null && (
        <h2 style={{ marginTop: "15px" }}>GPA = {gpa.toFixed(2)}</h2>
      )}
    </div>
  );
}

export default GPAApp;
