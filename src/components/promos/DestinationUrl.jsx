import React from 'react'

export default function DestinationUrl({ destinationUrl, setDestinationUrl }) {
  return (
    <div className="elv-mt-8">
      <h3 className="elv-text-default elv-mb-2" style={{ fontSize: '18px', fontWeight: 700 }}>Destination URL</h3>
      <p className="elv-text-subtle elv-mb-4" style={{ fontSize: '14px' }}>
        The CTA text on your placements will be <strong>"Visit Website"</strong> and link to the Destination URL below.
      </p>
      <div className="elv-mb-2">
        <input
          type="url"
          className="elv-input elv-w-full"
          value={destinationUrl}
          onChange={(e) => setDestinationUrl(e.target.value)}
          placeholder="https://www.example.com"
        />
      </div>
      <div className="elv-flex elv-gap-2 elv-items-center elv-text-subtle" style={{ fontSize: '13px' }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="elv-shrink-0" role="img" aria-label="Info">
          <path fillRule="evenodd" clipRule="evenodd" d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14ZM8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16ZM9 5V4H7V5H9ZM9 12V6H7V12H9Z" fill="currentColor" />
        </svg>
        <span>After activation, you can customize your Destination URLs in the Manage tab.</span>
      </div>
    </div>
  )
}
