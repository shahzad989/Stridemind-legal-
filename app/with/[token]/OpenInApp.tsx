'use client';

import { useEffect, useRef, useState } from 'react';

// The link that hands the invite to the app.
//
// WHY a line appears when nothing happens: a web page cannot ask whether the
// app is installed. On an iPhone without it, the button only brings up an error
// from the browser, and most people opening an invite are new. If the page is
// still in front two seconds after the tap, they are pointed at the store.
export default function OpenInApp({ href }: { href: string }) {
  const [stillHere, setStillHere] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div>
      <a
        href={href}
        onClick={() => {
          clearTimeout(timer.current);
          timer.current = setTimeout(() => {
            if (document.visibilityState === 'visible') setStillHere(true);
          }, 2000);
        }}
        className="mx-auto flex min-h-[48px] w-fit items-center px-4 font-display text-[17px] text-brand underline underline-offset-4"
      >
        I already have Stridemind
      </a>
      <p role="status" className={stillHere ? 'mt-1 text-center text-base text-gray-700' : ''}>
        {stillHere ? 'If nothing opened, you may not have the app yet. The green button above will get it for you.' : ''}
      </p>
    </div>
  );
}
