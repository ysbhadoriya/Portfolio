/**
 * Accessible SplitText component:
 * - Screen readers read the full `text` via aria-label on the heading/wrapper.
 * - Visual words are wrapped in overflow-hidden masks with class `split-word` for GSAP staggered reveals.
 */
const SplitText = ({ text, as: Tag = "span", className = "" }) => {
  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "top",
            marginRight: index < words.length - 1 ? "0.26em" : 0,
          }}
        >
          <span
            className="split-word"
            style={{
              display: "inline-block",
              willChange: "transform, opacity",
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
