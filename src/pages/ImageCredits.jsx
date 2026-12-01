import { Breadcrumbs, usePageTitle } from '../components/ui';
import { imageCredits } from '../data/imageCredits';

export default function ImageCredits() {
  usePageTitle('Image Credits');
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Image Credits' }]} />
      <h1 className="text-3xl font-bold text-gray-900">Image credits</h1>
      <p className="mt-2 max-w-3xl text-gray-700">
        Product photos on this demo site are openly licensed images found through Openverse. They come from Wikimedia
        Commons, Flickr and WordPress Photos. They are <strong>representative photos</strong>, not pictures of the actual
        items. Images were resized for the web and not changed in any other way. Thank you to the photographers below.
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {imageCredits.map((img) => (
          <li key={img.id} className="flex gap-4 rounded-lg border border-gray-200 p-3">
            <img src={img.file} alt="" loading="lazy" className="h-20 w-24 shrink-0 rounded bg-gray-100 object-cover" />
            <div className="min-w-0 text-sm">
              <p className="font-semibold text-gray-900">
                <a href={img.source} target="_blank" rel="noopener noreferrer" className="hover:text-brand-700 hover:underline">
                  {img.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
              <p className="text-gray-700">By {img.creator || 'unknown author'}</p>
              <p className="text-gray-700">
                License:{' '}
                {img.licenseUrl ? (
                  <a href={img.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline">
                    {img.license}
                  </a>
                ) : (
                  img.license
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
