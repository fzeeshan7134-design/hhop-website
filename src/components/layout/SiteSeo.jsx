import { useEffect } from 'react'
import { useMatches } from 'react-router'

const siteName = 'Helping Hands of Peel'

function SiteSeo() {
  const matches = useMatches()
  const currentRoute = matches[matches.length - 1]
  const title = currentRoute?.handle?.title ?? siteName
  const description = currentRoute?.handle?.description

  useEffect(() => {
    document.title = title === siteName ? siteName : `${title} | ${siteName}`

    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [description, title])

  return null
}

export default SiteSeo
