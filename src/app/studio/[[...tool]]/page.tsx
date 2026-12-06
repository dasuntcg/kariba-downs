import {NextStudio} from 'next-sanity/studio'
import config from '../../../../sanity.config'
import {isSanityConfigured} from '@/sanity/env'

export {metadata, viewport} from 'next-sanity/studio'

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{maxWidth: '36rem', margin: '4rem auto', padding: '0 1.5rem', fontFamily: 'system-ui, sans-serif', lineHeight: 1.6}}>
        <h1 style={{fontSize: '1.5rem', marginBottom: '1rem'}}>Sanity isn’t connected yet</h1>
        <p>
          Create the Sanity project, then copy <code>.env.example</code> to <code>.env.local</code> and fill in the
          project ID and read token. Restart the dev server and the Studio will appear here.
        </p>
      </main>
    )
  }
  return <NextStudio config={config} />
}
