"use client";
import { useState } from "react";
import Typist from "./Typist";

export default function Typable({
  id,
  text,
  speed = 26,
  jitter = 40,
  as = "p",
  className,
}: {
  id: string;            
  text: string;
  speed?: number;
  jitter?: number;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}) {
  const [done, setDone] = useState(false);

  const Tag = as as any;

  if (done) return <Tag className={className}>{text}</Tag>;

  return (
    <Tag className={className}>
      <Typist
        text={text}
        speed={speed}
        jitter={jitter}
        start
        onDone={() => setDone(true)}
      />
    </Tag>
  );
}
