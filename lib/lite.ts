/**
 * Modo lite: menos blur, menos 3D y menos capas. El diseño completo
 * no cambia: lite solo se enciende con ?lite=1, o si el usuario pidió
 * ahorrar datos (Save-Data) o reducir movimiento en el sistema.
 * ?lite=0 fuerza siempre la calidad completa.
 */
export const LITE_BOOT = `(function(){try{var q=new URLSearchParams(location.search).get("lite");var n=navigator;var c=n.connection||n.mozConnection||n.webkitConnection;var lite=q==="1"||(q!=="0"&&(!!(c&&c.saveData)||matchMedia("(prefers-reduced-motion: reduce)").matches));if(lite)document.documentElement.classList.add("lite")}catch(e){}})();`

export function isLite(): boolean {
  return typeof document !== 'undefined' && document.documentElement.classList.contains('lite')
}
