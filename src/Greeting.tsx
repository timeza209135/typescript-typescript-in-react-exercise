// Exercise1.tsx
import { useState } from "react";

// TODO1:  ประกาศ Type ด้วย type หรือ inerface
// กำหนดว่า Greeting ต้องรับ name เป็น string และ age เป็น number
type GreetingProps = {
  name: string;
  age: number;
};

// TODO2: กำหนด Type ให้ props
// ใส่ GreetingProps ให้ props ถ้าส่งค่าไม่ครบหรือผิดชนิดจะเห็น error ทันที
const Greeting = (props: GreetingProps) => {
  // TODO3: กำหนด Type ให้ useState
  // count เป็น number และเริ่มต้นที่ 0 เพื่อให้ count + 1 คำนวณได้
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <h1>
        Hello {props.name}, you are {props.age} years old 👋
      </h1>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </div>
  );
};

// TODO4 : Render ออกมาใน App.tsx
export default Greeting;
