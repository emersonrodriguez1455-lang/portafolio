/**
 * Modo lite: menos blur, menos 3D y menos capas para PCs y celulares de bajos recursos.
 *
 * Se activa solo, antes de pintar, si:
 *   - hardwareConcurrency <= 4, o
 *   - deviceMemory <= 4, o
 *   - navigator.connection.saveData, o
 *   - prefers-reduced-motion: reduce
 *
 * Forzar en la URL:
 *   ?lite=1  siempre lite
 *   ?lite=0  siempre calidad completa
 *
 * Si deviceMemory no existe (Firefox/Safari), no se usa esa señal.
 */
export const LITE_BOOT = `(function(){try{var q=new URLSearchParams(location.search).get("lite");var n=navigator;var c=n.connection||n.mozConnection||n.webkitConnection;var lite=q==="1"||(q!=="0"&&((n.hardwareConcurrency>0&&n.hardwareConcurrency<=4)||(n.deviceMemory>0&&n.deviceMemory<=4)||!!(c&&c.saveData)||matchMedia("(prefers-reduced-motion: reduce)").matches));if(lite)document.documentElement.classList.add("lite")}catch(e){}})();`

export function isLite(): boolean {
  return typeof document !== 'undefined' && document.documentElement.classList.contains('lite')
}
