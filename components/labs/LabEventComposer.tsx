'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import {getEventHash,type Event,type EventTemplate} from 'nostr-tools';
import {Button} from '@/components/ui';
import {useMediaQuery} from '@/hooks/useBrowserState';
import type {Report,Session} from './model';

type Props={template:EventTemplate;session:Session;signed?:Event;busy:boolean;published:boolean;onSign:()=>void;onPublish:()=>void;onClose:()=>void;receipts:Report[];status:string};
export default function LabEventComposer(props:Props){
 const {template,session}=props;
 const event=useMemo(()=>{const unsigned={...template,pubkey:session.pubkey};return {...unsigned,id:getEventHash(unsigned)}},[template,session.pubkey]);
 return <EventDetails key={event.id} {...props} event={event}/>;
}

function EventDetails({template,session,signed,busy,published,onSign,onPublish,onClose,receipts,status,event}:Props&{event:EventTemplate&{pubkey:string;id:string}}){
 const [revealed,setVisible]=useState(1),[expanded,setExpanded]=useState(false);
 const [explanation,setExplanation]=useState<{index:number;signature?:string;visible:number}>();
 const prefersReducedMotion=useMediaQuery('(prefers-reduced-motion: reduce)');
 const fieldList=useRef<HTMLDivElement>(null);
 const type=({0:'perfil',1:'nota',3:'lista de seguidos',7:'reacción'} as Record<number,string>)[template.kind]||'evento';
 const fields=useMemo(()=>[
  {key:'pubkey',title:'Quién lo crea',text:'Tu clave pública identifica al autor. Tu clave privada nunca se incluye en el evento.',value:event.pubkey},
  {key:'created_at',title:'Cuándo se crea',text:'La fecha se guarda como segundos desde 1970. Todas las apps pueden interpretar el mismo momento.',value:event.created_at},
  {key:'kind',title:'Qué tipo de evento es',text:`El número ${event.kind} indica que es una ${type}. Así las apps saben cómo mostrarlo.`,value:event.kind},
  {key:'tags',title:'A qué está conectado',text:event.kind===3?'Cada etiqueta p contiene la clave pública de una persona que seguís. Conservamos los contactos anteriores.':event.kind===7?'La etiqueta e apunta a la nota; p identifica a su autor y k indica el tipo de nota.':'Las etiquetas agregan contexto, como el tema del taller. Si no hace falta ninguna, esta lista queda vacía.',value:event.tags},
  {key:'content',title:'Qué contiene',text:event.kind===0?'El nombre, la biografía y las imágenes del perfil se guardan como texto JSON.':event.kind===3?'El contenido anterior de tu lista se conserva. Los contactos están en las etiquetas.':event.kind===7?'Un + significa «Me gusta». También se puede reaccionar con un emoji.':'Este es el texto de tu publicación, tal como lo escribiste.',value:event.content},
  {key:'id',title:'La huella del evento',text:'Calculamos el identificador a partir de los campos anteriores. Si cambia uno, cambia esta huella. Todavía no está firmado ni publicado.',value:event.id},
 ],[event,type]);
 const visible=prefersReducedMotion?fields.length:revealed;
 const explained=explanation?.signature===signed?.sig&&explanation?.visible===visible?explanation.index:undefined;
 function explain(index?:number){
  setExplanation(index===undefined?undefined:{index,signature:signed?.sig,visible});
 }
 useEffect(()=>{
  const el=fieldList.current;
  if(el&&!expanded)el.scrollTo({top:el.scrollHeight,behavior:prefersReducedMotion?'auto':'smooth'});
 },[visible,signed,expanded,prefersReducedMotion]);
 useEffect(()=>{
  if(visible>=fields.length)return;
  const timer=setTimeout(()=>{setVisible(visible+1);setExplanation(undefined)},1500);
  return()=>clearTimeout(timer);
 },[visible,fields.length]);
 const assembled=visible>=fields.length,current=fields[explained??Math.min(visible-1,fields.length-1)],accepted=receipts.some(r=>r.status==='accepted');
 return <div className="p-4 sm:p-6 overflow-auto min-h-0"><ol className="flex gap-4 text-sm mb-5 text-gray-600 dark:text-gray-300" aria-label="Proceso de publicación">{['Crear evento','Firmar','Publicar'].map((label,i)=><li key={label} className={(published?2:signed?2:assembled?1:0)===i?'font-semibold text-gray-900 dark:text-white':''}>{i+1}. {label}</li>)}</ol><div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-5">
 <div className="space-y-4"><p className="text-sm text-gray-600 dark:text-gray-300">Tu {type}, en el formato que entienden las apps Nostr.</p><div key={signed&&explained===undefined?'signed':current.key} className="lab-step rounded-xl bg-primary/10 border border-primary/25 p-4" aria-live="polite"><span className="text-xs font-mono text-gray-600 dark:text-gray-300">{signed&&explained===undefined?'sig':current.key}</span><h3 className="text-xl font-semibold mt-2">{signed&&explained===undefined?(published?'Tu evento está firmado':'Tu firma está verificada'):current.title}</h3><p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{signed&&explained===undefined?(published?'La firma permite que las apps verifiquen quién creó el evento y que nadie cambió su contenido.':'La firma demuestra que autorizaste este evento y que su contenido no fue modificado. Ahora podés enviarlo a los relays.'):current.text}</p></div>
 {assembled&&!signed&&<div className="space-y-3"><p className="text-sm text-gray-600 dark:text-gray-300">{session.mode==='local'?'La identidad temporal de esta práctica firmará el evento.':'Tu firmante te pedirá autorizar la firma. La clave privada permanece allí.'}</p><Button disabled={busy} onClick={onSign}>{busy?'Esperando firma…':session.mode==='local'?'Firmar con identidad de prueba':'Pedir firma'}</Button></div>}
 {signed&&!published&&<div className="space-y-3"><Button disabled={busy} onClick={onPublish}>Publicar evento</Button></div>}
 {published&&<div role="status" className="space-y-3"><div className={`rounded-xl border p-4 ${accepted?'border-emerald-500/40 bg-emerald-500/10':'border-amber-500/40 bg-amber-500/10'}`}><h3 className={`text-xl font-bold ${accepted?'text-emerald-800 dark:text-emerald-300':'text-amber-800 dark:text-amber-300'}`}>{accepted?'Evento publicado ✓':busy?'Enviando a los relays…':'Sin confirmación de publicación'}</h3><p className="mt-2 text-sm text-gray-700 dark:text-gray-200">{accepted?'Al menos un relay aceptó tu evento. Podés continuar la práctica cuando terminen las respuestas.':busy?'Estamos esperando las respuestas de los relays.':'Ningún relay confirmó la recepción. Podés cerrar y volver a intentarlo.'}</p></div>{receipts.map(r=><div key={r.url} className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-xs break-words"><strong className="text-gray-900 dark:text-gray-100">{r.url}</strong><p className={`mt-1 font-semibold ${r.status==='accepted'?'text-emerald-800 dark:text-emerald-300':r.status==='rejected'?'text-red-700 dark:text-red-300':'text-amber-800 dark:text-amber-300'}`}>{r.status==='accepted'?'✓ Aceptado':r.status==='rejected'?'✕ Rechazado':'Sin confirmación'}</p>{r.message&&<p className="mt-1 text-gray-600 dark:text-gray-300">{r.message}</p>}</div>)}</div>}
 {status&&<p role="status" className="text-sm">{status}</p>}
 </div>
 <div className="min-w-0 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-950 p-4"><div className="flex justify-between gap-3 mb-3 text-xs text-gray-600 dark:text-gray-300"><span>Evento Nostr</span><span>{signed?'Firmado':assembled?'Listo para firmar':'Creando…'}</span></div><div ref={fieldList} className={`font-mono text-xs overflow-auto space-y-3 md:max-h-[55svh] ${expanded?'max-h-none':'h-36 md:h-auto'}`} aria-label="Campos del evento">{fields.slice(0,visible).map((field,i)=><div key={field.key} className={`lab-step rounded-lg p-2 ${!signed&&i===visible-1?'bg-primary/10 border border-primary/30':'border border-transparent'}`}><button type="button" className="font-semibold text-gray-900 dark:text-gray-100 underline decoration-primary/40 underline-offset-4" onClick={()=>explain(i)} aria-label={`Explicar ${field.key}`}>{field.key}</button><pre className="mt-1 whitespace-pre-wrap break-all text-gray-600 dark:text-gray-300">{JSON.stringify(field.value,null,field.key==='tags'?0:2)}</pre></div>)}{signed&&<div className="lab-step rounded-lg bg-primary/10 border border-primary/30 p-2"><button type="button" className="font-semibold underline underline-offset-4" onClick={()=>explain(undefined)}>sig</button><pre className="mt-1 whitespace-pre-wrap break-all text-gray-600 dark:text-gray-300">{JSON.stringify(signed.sig)}</pre></div>}</div><div className="flex justify-end mt-3 pt-2 border-t border-gray-200 dark:border-gray-700"><Button variant="ghost" size="sm" aria-expanded={expanded} onClick={()=>{const next=!expanded;setExpanded(next);explain();if(next){setVisible(fields.length);fieldList.current?.scrollTo({top:0,behavior:'instant'})}}}>{expanded?'Ver sección actual':'Mostrar evento completo'}</Button></div></div>
 </div>{published&&<div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-5"><Button size="lg" className="w-full !font-bold" disabled={busy} onClick={onClose}>{busy?'Esperando respuestas…':'Cerrar'}</Button></div>}</div>;
}
