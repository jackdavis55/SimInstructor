import { ArrowUpRight, ChevronDown, List } from "lucide-react";

type SectionLink = { id: string; title: string };

function SectionLinks({ sections }: { sections: SectionLink[] }) {
  return (
    <nav aria-label="Table of contents">
      <ul className="toc-links">
        {sections.map(({ id, title }) => (
          <li key={id}><a href={`#${id}`}>{title}</a></li>
        ))}
      </ul>
    </nav>
  );
}

export function ArticleToc({ sections }: { sections: SectionLink[] }) {
  return (
    <aside className="toc">
      <div className="toc-desktop">
        <p className="toc-title"><List size={17} aria-hidden="true" /> On this page</p>
        <SectionLinks sections={sections} />
        <a className="toc-programme" href="#simulator-training-support">
          Simulator Instructor Training <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <details className="toc-mobile">
        <summary className="toc-title">
          <List size={17} aria-hidden="true" /> On this page <ChevronDown className="toc-chevron" size={18} aria-hidden="true" />
        </summary>
        <SectionLinks sections={sections} />
      </details>
    </aside>
  );
}
