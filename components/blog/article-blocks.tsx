function InlineText({ text }: { text: string }) {
  return text.split("**").map((part, index) =>
    index % 2 ? <strong key={index}>{part}</strong> : part,
  );
}

export function ArticleBlocks({ blocks }: { blocks: string[] }) {
  return blocks.map((text) => {
    if (text.startsWith("> ")) {
      return <blockquote key={text}><p>{text.slice(2)}</p></blockquote>;
    }
    if (text.startsWith("- ")) {
      return (
        <ul key={text}>
          {text.split("\n").map((item) => <li key={item}>{item.slice(2)}</li>)}
        </ul>
      );
    }
    return <p key={text}><InlineText text={text} /></p>;
  });
}
