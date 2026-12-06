import { Fragment, type ElementType } from 'react';

/**
 * Überschrift mit Wort-Masken für Einblendungen. Text bleibt echtes HTML; Abschnitte in
 * _Unterstrichen_ werden kursiv in der Serifenschrift gesetzt, „|“ erzwingt einen Zeilenumbruch.
 */
export function Split({
  text,
  as: Tag = 'h2',
  className,
  id,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  const lines = text.split('|');
  return (
    <Tag className={className} id={id} data-reveal="words">
      {lines.map((line, li) => (
        <Fragment key={li}>
          {line
            .trim()
            .split(/(_[^_]+_)/)
            .filter(Boolean)
            .map((chunk, ci) => {
              const em = chunk.startsWith('_') && chunk.endsWith('_');
              const raw = em ? chunk.slice(1, -1) : chunk;
              const words = raw.split(/\s+/).filter(Boolean);
              const lead = /^\s/.test(raw) ? ' ' : '';
              const trail = /\s$/.test(raw) ? ' ' : '';
              const body = words.map((w, wi) => (
                <Fragment key={wi}>
                  <span className="w">
                    <span className="wi">{w}</span>
                  </span>
                  {wi < words.length - 1 ? ' ' : ''}
                </Fragment>
              ));
              return (
                <Fragment key={ci}>
                  {lead}
                  {em ? <em className="accent">{body}</em> : body}
                  {trail}
                </Fragment>
              );
            })}
          {li < lines.length - 1 ? <br /> : null}
        </Fragment>
      ))}
    </Tag>
  );
}
