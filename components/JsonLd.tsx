/** Structured data as a script tag. `<` is escaped so a stray "</script>" in
 *  any string can never close the tag early. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
