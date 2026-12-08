import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/avenueData';

export function MapSection() {
  const embedUrl =
    'https://maps.google.com/maps?q=5MFR%2BVX%20Burewala%2C%20Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed';

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#FFCC27] bg-[#056D7C] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#044F5A] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
          <div>
            <p className="font-display text-base font-extrabold text-[#FFCC27]">
              Google Maps Location
            </p>
            <p className="text-xs font-medium text-white/85">
              Plus Code: {BUSINESS_INFO.plusCode}
            </p>
          </div>
        </div>
        <a
          href={BUSINESS_INFO.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#FFCC27] px-3.5 py-1.5 text-xs font-extrabold text-[#07292E] transition-colors hover:bg-white"
        >
          <span>Open in Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="relative min-h-[340px] flex-1 bg-[#042A30]">
        <iframe
          title="Avenue Cafe Burewala Google Map"
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[340px] w-full border-0"
        />
      </div>

      <div className="border-t border-white/15 bg-[#044F5A] px-5 py-3 text-xs text-white/90">
        {BUSINESS_INFO.fullAddress}
      </div>
    </div>
  );
}
