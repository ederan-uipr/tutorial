// Ejecuta JS aislado en un iframe y captura logs/errores
export function runJsInSandbox(code: string, onLog: (line: string) => void, onError: (line: string) => void){
const iframe = document.createElement('iframe')
iframe.style.display = 'none'
document.body.appendChild(iframe)
const script = `
(function(){
const oldLog = console.log;
console.log = (...args) => { parent.postMessage({type:'js-log', payload: args.join(' ')}, '*'); oldLog(...args); };
try{ ${code} }catch(e){ parent.postMessage({type:'js-error', payload: e.toString()}, '*'); }
})();`
iframe.contentWindow!.document.open()
iframe.contentWindow!.document.write(`<script>${script}<\/script>`)
iframe.contentWindow!.document.close()
const handler = (ev: MessageEvent) => {
if(ev.data?.type==='js-log') onLog(ev.data.payload)
if(ev.data?.type==='js-error') onError(ev.data.payload)
}
window.addEventListener('message', handler, { once:false })
setTimeout(()=>{ window.removeEventListener('message', handler); iframe.remove() }, 100)
}