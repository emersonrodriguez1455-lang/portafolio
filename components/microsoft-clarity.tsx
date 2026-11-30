import Script from 'next/script'

/**
 * Microsoft Clarity: queda APAGADO mientras no exista la variable NEXT_PUBLIC_CLARITY_ID en Vercel.
 * Para no pesar en PCs o celulares de bajos recursos, el script se descarga recién cuando la persona
 * interactúa (scroll, toque, clic o tecla) o tras 15 s en la página. Clarity toma la página completa
 * al iniciar, así que los mapas de calor y las grabaciones no pierden nada.
 */
export function MicrosoftClarity() {
  const id = process.env.NEXT_PUBLIC_CLARITY_ID
  if (!id || !/^[a-z0-9]+$/i.test(id)) return null
  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(){var done=false,ev=['scroll','pointerdown','keydown','touchstart'];function load(){if(done)return;done=true;ev.forEach(function(e){removeEventListener(e,load,true)});(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${id}");}ev.forEach(function(e){addEventListener(e,load,{capture:true,passive:true,once:true})});setTimeout(load,15000);})();`}
    </Script>
  )
}
