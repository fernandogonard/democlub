function PageBanner({ eyebrow, title, description }) {
  return (
    <section className="page-banner">
      <div className="container page-banner__content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

export default PageBanner
