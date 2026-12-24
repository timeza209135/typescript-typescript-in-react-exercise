import { useState, type ChangeEvent, type FormEvent } from "react";

const TodoApp = () => {
  // TODO1: กำหนด Type ให้ state
  // todos เป็น array ของ string ต้องระบุ type เพราะเริ่มจาก array ว่าง
  const [todos, setTodos] = useState<string[]>([]);
  // input เก็บข้อความที่กำลังพิมพ์ เป็น string
  const [input, setInput] = useState<string>("");

  // TODO2: ใส่ type ให้ event
  // event จาก onChange ของ <input> ทำให้รู้ว่า e.target.value เป็น string
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  // TODO3: ใส่ type ให้ event
  // event จาก onSubmit ของ <form>
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    // กันไม่ให้หน้าเว็บรีเฟรชตอนกด submit
    e.preventDefault();
    setTodos([...todos, input]);
    setInput("");
  };

  return (
    <div>
      <h1>Todo App ✅</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={input} onChange={handleChange} />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
};

// TODO4: Render ออกมาใน App.tsx
export default TodoApp;
