/**
 * Arranque sin esperar a React:
 * - `js` marca que hay JavaScript (sin él, todo el contenido se ve).
 * - `calma` apaga el movimiento si el sistema lo pide o si la persona lo pausó.
 * - `liviano` apaga solo E2, E4 y E6 en equipos con pocos núcleos, poca memoria o ahorro de datos.
 *   E1 queda en su versión corta. No usa `calma`, porque esa clase apaga todo.
 */
export const LITE_BOOT = `(function(){try{var d=document.documentElement;d.classList.add("js");var pausa=false;try{pausa=localStorage.getItem("movimiento")==="pausado"}catch(e){}var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduce||pausa)d.classList.add("calma");var n=navigator;var c=n.connection||n.mozConnection||n.webkitConnection;var liviano=(n.hardwareConcurrency&&n.hardwareConcurrency<=4)||(n.deviceMemory&&n.deviceMemory<=4)||!!(c&&c.saveData);if(liviano)d.classList.add("liviano")}catch(e){}})();`
