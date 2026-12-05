/** Gestructureerde data als <script type="application/ld+json">. Staat na prerendering in de HTML. */
export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
