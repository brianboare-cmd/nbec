const quotes = [
  { text: "Engineering is the art of directing the great sources of power in nature for the use and convenience of humankind.", author: "Thomas Tredgold" },
  { text: "To engineer is human; to create, divine.", author: "John Dryden" },
  { text: "Engineering is the closest thing to magic that exists in the world.", author: "Elon Musk" },
];

const QuotesSection = () => {
  return (
    <section className="py-16 bg-section-bg overflow-hidden">
      <div className="container mb-8">
        <h2 className="section-heading text-center">
          What Industry Leaders <span className="text-secondary">Say</span>
        </h2>
      </div>
      <div className="flex animate-marquee whitespace-nowrap">
        {[...quotes, ...quotes].map((quote, i) => (
          <div key={i} className="inline-flex items-center gap-8 mx-12 shrink-0">
            <blockquote className="text-foreground/80 italic text-lg">
              "{quote.text}"
            </blockquote>
            <span className="text-secondary font-semibold text-sm">— {quote.author}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuotesSection;
