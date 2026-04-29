export default function PageBanner({ title, subtitle, image, kicker, accent = "blue" }) {
  return (
    <section className={`page-banner is-${accent}`}>
      {image ? <img alt={title} className="page-banner-image" src={image} /> : null}
      <div className="page-banner-overlay" />
      <div className="shell page-banner-content">
        <p className="page-banner-kicker">{kicker || "Immersive Interface"}</p>
        <h1>{title || "内容页"}</h1>
        <p>{subtitle || ""}</p>
      </div>
    </section>
  );
}
