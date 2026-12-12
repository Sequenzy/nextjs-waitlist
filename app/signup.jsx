"use client";
import { useEffect, useRef, useState } from "react";

export default function Signup({ formId }) {
  const container = useRef(null);
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const [joined, setJoined] = useState(false);
  useEffect(() => {
    if (!formId) return;
    const node = container.current;
    const script = document.createElement("script");
    script.src =
      "https://api.sequenzy.com/api/v1/forms/" + formId + "/embed.js";
    script.onerror = () => setFailed(true);
    node.append(script);
    return () => {
      script.onerror = null;
      node.replaceChildren();
    };
  }, [formId, attempt]);
  if (formId)
    return (
      <>
        <div ref={container} />
        {failed && (
          <p role="alert">
            Could not load the waitlist.{" "}
            <button
              onClick={() => {
                setFailed(false);
                retry(attempt + 1);
              }}
            >
              Try again
            </button>
          </p>
        )}
        <noscript>Enable JavaScript to join the waitlist.</noscript>
      </>
    );
  return (
    <div aria-live="polite">
      {joined ? (
        <p className="success">
          Demo complete. No address was saved.{" "}
          <button onClick={() => setJoined(false)}>Try again</button>
        </p>
      ) : (
        <form
          method="post"
          onSubmit={(e) => {
            e.preventDefault();
            setJoined(true);
          }}
        >
          <div className="row">
            <input
              aria-label="Email address"
              type="email"
              required
              autoComplete="off"
              placeholder="you@example.com"
              maxLength={254}
            />
            <button>Join waitlist ↗</button>
          </div>
          <small>Interactive demo. Your email stays in this browser.</small>
        </form>
      )}
    </div>
  );
}
