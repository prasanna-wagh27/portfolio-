import { Fragment } from "react";

/** Renders `**bold**` spans inside a plain string. Nothing else is parsed. */
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
