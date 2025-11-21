import { useEffect, useState, type ReactElement } from 'react';

type CounterAnimationType = {
  target: number;
  speed?: number;
};

function CounterAnimation({ target, speed = 2 }: CounterAnimationType): ReactElement {
  const [count, setCount] = useState<number>(0);
  const [first, setFirst] = useState<boolean>(true);

  useEffect(() => {
    if (first) {
      updateCount();
    } else setFirst((prevState) => !prevState);
  }, []);

  const updateCount = () => {
    let start = 0;
    const incrementTime = (speed / target) * 1000;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === target) clearInterval(timer);
    }, incrementTime);
  };

  return <span className='counter-animation'>{count}</span>;
}

export default CounterAnimation;
