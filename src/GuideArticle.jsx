import { ArrowLeft, Clock3, MapPin } from 'lucide-react'

function countWords(guide) {
  return `${guide.intro} ${guide.sections
    .flatMap((section) => section.paragraphs)
    .join(' ')}`
    .trim()
    .split(/\s+/).length
}

function GuideArticle({ guide, region, onClose }) {
  const wordCount = countWords(guide)
  const regionName = region === 'US' ? 'United States' : 'United Kingdom'
  const secondImage =
    guide.secondaryImage ||
    (guide.category === 'Vegetables'
      ? 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=1400&q=85'
      : 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1400&q=85')
  const secondImageAlt =
    guide.secondaryImageAlt ||
    (guide.category === 'Vegetables'
      ? 'Healthy green tomato plants growing in a garden'
      : 'A close view of green foliage in a flower garden')
  const thirdImage =
    guide.tertiaryImage ||
    (guide.category === 'Vegetables'
      ? 'https://images.unsplash.com/photo-1561136594-7f68413baa99?auto=format&fit=crop&w=1400&q=85'
      : 'https://images.unsplash.com/photo-1529313780224-1a12b68c0d8a?auto=format&fit=crop&w=1400&q=85')
  const thirdImageAlt =
    guide.tertiaryImageAlt ||
    (guide.category === 'Vegetables'
      ? 'Fresh tomatoes ready to harvest'
      : 'Colourful cut flowers arranged in a garden')

  return (
    <article id="full-guide" className="long-guide mt-12 overflow-hidden rounded-md border border-[#e2e4d9] bg-white" aria-labelledby="full-guide-title">
      <div className="relative h-[250px] sm:h-[390px]">
        <img className="h-full w-full object-cover" src={guide.image} alt={guide.imageAlt} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17281d]/70 via-transparent to-transparent" />
        <button
          className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#f8f7f1]/95 px-4 py-2.5 text-[11px] font-semibold text-[#344937] transition hover:bg-white sm:left-7 sm:top-7"
          onClick={onClose}
        >
          <ArrowLeft size={14} /> Back to guides
        </button>
        <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-8 sm:left-9">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#e1e9cf]">{guide.category} guide</span>
          <h2 id="full-guide-title" className="mt-2 max-w-[800px] font-display text-[32px] leading-[1.12] tracking-[-0.04em] sm:text-[48px]">{guide.title}</h2>
        </div>
      </div>

      <div className="grid gap-10 px-5 py-8 sm:px-9 sm:py-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-14 lg:px-14">
        <div>
          <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2 border-b border-[#e8e9e1] pb-5 text-[11px] text-[#788174]">
            <span className="inline-flex items-center gap-1.5"><Clock3 size={14} /> {guide.readTime}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> Growing in the {regionName}</span>
            <span>{wordCount.toLocaleString()} words</span>
          </div>
          <p className="guide-copy mb-8 text-[15px] leading-[1.9] text-[#536052]">{guide.intro}</p>

          {guide.sections.map((section, index) => (
            <div key={section.heading}>
              <section className="mb-8">
                <h3 className="mb-3 font-display text-[24px] leading-tight tracking-[-0.025em] text-[#2e4433] sm:text-[27px]">{section.heading}</h3>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="guide-copy mb-4 text-[14px] leading-[1.9] text-[#606b60]">{paragraph}</p>
                ))}
              </section>
              {index === 5 && (
                <figure className="my-9">
                  <img className="max-h-[390px] w-full rounded-[3px] object-cover" src={secondImage} alt={secondImageAlt} loading="lazy" />
                  <figcaption className="mt-2 text-[10px] text-[#8b9388]">A little regular care makes a big difference through the growing season.</figcaption>
                </figure>
              )}
              {index === 11 && (
                <figure className="my-9">
                  <img className="max-h-[390px] w-full rounded-[3px] object-cover" src={thirdImage} alt={thirdImageAlt} loading="lazy" />
                  <figcaption className="mt-2 text-[10px] text-[#8b9388]">Small, steady actions help turn a growing space into a productive garden.</figcaption>
                </figure>
              )}
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-[4px] bg-[#f0f2e9] p-5 lg:sticky lg:top-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#718365]">Quick reminder</p>
          <p className="mt-3 font-display text-[20px] leading-snug text-[#334737]">Your garden has its own rhythm.</p>
          <p className="mt-2 text-[11px] leading-[1.8] text-[#727c70]">Use local frost dates and weather, adapt the timing for your patch, and make changes gradually. Conditions vary across both the US and UK.</p>
          <button className="mt-4 text-[11px] font-semibold text-[#456046] underline underline-offset-4" onClick={onClose}>Explore other guides</button>
        </aside>
      </div>
    </article>
  )
}

export default GuideArticle
