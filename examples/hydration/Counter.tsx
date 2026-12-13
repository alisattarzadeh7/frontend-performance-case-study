import { useState } from 'react';

type Props = { label: string };

export default function Counter({ label }: Props) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>
        {label}: {count}
      </p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Increase {label}
      </button>
    </div>
  );
}
