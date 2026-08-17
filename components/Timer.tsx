"use client";

import { useEffect, useRef, useState } from "react";

export default function Timer({
  seconds,
  onExpire,
  disabled,
}: {
  seconds: number;
  onExpire: () => void;
  disabled?: boolean;
}) {
  const [t, setT] = useState(seconds);
  const expiredRef = useRef(false);

  useEffect(() => {
    if (disabled) return;

    setT(seconds);
    expiredRef.current = false;

    const id = setInterval(() => {
      setT((prev) => {
        if (prev <= 1) {
          clearInterval(id);

          // ✅ prevent multiple calls
          if (!expiredRef.current) {
            expiredRef.current = true;

            // ✅ delay execution (fixes your error)
            setTimeout(() => {
              onExpire();
            }, 0);
          }

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [seconds, disabled, onExpire]);

  return (
    <div className="mb-4">
      <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-white transition-all duration-1000"
          style={{ width: `${(t / seconds) * 100}%` }}
        />
      </div>

      <div className="text-right text-xs mt-1 opacity-60">
        {t}s
      </div>
    </div>
  );
}