export default function PageBanner({ title, subtitle, image }) {
  return (
    <section className="page-banner">
      <img alt={title} className="page-banner-image" src={image} />
      <div className="page-banner-overlay" />
      <div className="shell page-banner-content">
        <p className="page-banner-kicker">Immersive Interface</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
