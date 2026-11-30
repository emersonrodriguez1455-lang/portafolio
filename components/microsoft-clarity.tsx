import Script from 'next/script'

/**
 * Microsoft Clarity: queda APAGADO mientras no exista la variable NEXT_PUBLIC_CLARITY_ID en Vercel.
 * Se carga con lazyOnload para no pesar en PCs o celulares de bajos recursos.
 */
export function MicrosoftClarity() {
  const id = process.env.NEXT_PUBLIC_CLARITY_ID
  if (!id || !/^[a-z0-9]+$/i.test(id)) return null
  return (
    <Script id="microsoft-clarity" strategy="lazyOnload">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,r);})(window,document,"clarity","script","${id}");`}
    </Script>
  )
}
