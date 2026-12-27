import { notFound } from 'next/navigation'

/* With three root layouts there is no single place for a 404, so every unknown
   address lands here and gets the site's own not-found page. */
export default function Rest() {
  notFound()
}
