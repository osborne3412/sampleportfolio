import { Fragment } from "react";

const TODO_PATTERN = /(\[TODO:[^\]]*\])/g;

/**
 * Renders plain copy, highlighting any "[TODO: …]" fragments as amber
 * placeholder chips so unfinished content is impossible to miss.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(TODO_PATTERN);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("[TODO:") ? (
          <mark key={index} className="todo-mark">
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
