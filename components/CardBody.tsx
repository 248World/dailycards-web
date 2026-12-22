import { Card } from '@/lib/types';

export default function CardBody({ card }: { card: Card }) {
  return (
    <>
      <span className="tag">{card.tag}</span>
      <h2 id="card-title">{card.title}</h2>
      {card.intro && <p>{card.intro}</p>}
      {card.code && <pre>{card.code}</pre>}
      {card.items?.map((it, i) => (
        <div key={i} className={`box ${it.tone ?? ''}`}>
          <b>{it.head}</b>
          <span>{it.body}</span>
        </div>
      ))}
      {card.note && <p>{card.note}</p>}
      {card.sources && <p style={{ fontSize: 13 }}>Sources: {card.sources}</p>}
    </>
  );
}
