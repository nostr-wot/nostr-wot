'use client';
import {useCallback,useEffect,useEffectEvent,useRef,useState} from 'react';
import {finalizeEvent,generateSecretKey,getPublicKey,nip19,verifyEvent,type Event,type EventTemplate} from 'nostr-tools';
import {BunkerSigner} from 'nostr-tools/nip46';
import {Nip46Signer} from 'nostr-wot-sdk/signers';
import {QRCodeSVG} from 'qrcode.react';
import {Button,Card,Input,TextArea,Modal,AccordionList} from '@/components/ui';
import AnimatedWotLogo from '@/components/icons/AnimatedWotLogo';
import HeroAnimation from '@/components/HeroAnimation';
import {noteTemplate,profileTemplate,reactionTemplate,parseRelays} from '@/lib/labs/events';
import {uploadPhoto} from '@/lib/labs/blossom';
import {validate} from '@/lib/labs/validation';
import {detectDevice} from '@/lib/labs/device';
import {useIsClient} from '@/hooks/useBrowserState';
import {DEFAULT_RELAYS,getProfiles,imageURL,newest,parseMetadata,request,short,type Profile,type Session,type Signer,type Report} from './model';
import {Avatar,ProfileLinks,apps} from './shared';
import LabPeople from './LabPeople';
import {parseBunkerLink} from '@/lib/labs/bunker-link';
import {publishWithConfirmation} from '@/lib/labs/publish-confirmation';
import LabProfileMedia from './LabProfileMedia';
import LabFollowGraph from './LabFollowGraph';
import LabPublication from './LabPublication';
import LabReaction from './LabReaction';
import LabEventComposer from './LabEventComposer';
import LabArchive from './LabArchive';
import './labs.css';
import LabTour from './LabTour';
import {useProfileData} from '@/hooks/useProfileData';
import {getCachedProfile} from '@/lib/cache/profileCache';
const steps=['Perfil','Publicación','Reacción','Personas','Tu red','Archivo','Apps'];
const resumeKey='nostrwot-native-lab-resume-v1';
const introProfile={name:'Práctica LABITCONF',about:'Identidad temporal creada para realizar pruebas durante el laboratorio LABITCONF 2026.'};
const help=[
 ['Tu perfil en Nostr','Tu nombre, foto y portada se guardan en un evento firmado que otras apps pueden leer desde los relays.','Editás tu perfil','Aprobás la firma','Las apps lo leen'],
 ['Tu mensaje, firmado por vos','Revisás el mensaje, aprobás la firma y confirmás la publicación. Cada relay decide si lo acepta.','Escribís','Firmás','Publicás'],
 ['Reaccioná a una publicación','Un me gusta también es un evento firmado. La reacción apunta a la nota original y a su autor; revisás y aprobás antes de publicarla.','Leés la nota','Elegís tu reacción','Firmás y publicás'],
 ['Tu gente y tu red de confianza','Elegí personas y tocá Seguir seleccionados. Conservamos tu lista actual antes de publicar los nuevos contactos.','Vos','Personas que seguís','Su red'],
 ['Tu red de confianza','Las personas que seguís forman el primer nivel. Cargá el segundo nivel para ver a quiénes siguen y los caminos que los conectan.','Vos','Tus contactos','Sus contactos'],
 ['Tu archivo y los relays','Descargá tus eventos firmados y llevá una copia a otro relay, sin volver a firmarlos.','Tus relays','Archivo firmado','Otro relay'],
 ['Cómo entrar a otra app','Cada tarjeta abre el sitio en otra pestaña. Buscá allí Iniciar sesión: elegí la extensión o Nostr Connect si la app lo ofrece, seleccioná la misma identidad y aprobá el permiso. Abrir el sitio no conecta tu cuenta automáticamente.','Abrís la app','Elegís cómo entrar','Aprobás el acceso']
];

// A cancelled handshake may not have created the SDK subscription yet.
function closeSigner(signer?:Signer){try{void Promise.resolve(signer?.close?.()).catch(()=>{})}catch{}}
function browserSigner(){return (window as unknown as {nostr?:Signer}).nostr}
function downloadJSON(value:unknown,name:string){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export default function LabWorkshop(){
 const [session,setSession]=useState<Session>(),[step,setStep]=useState(0),[completed,setCompleted]=useState<number[]>([]),[busy,setBusy]=useState(false),[status,setStatus]=useState(''),[initialProfile,setInitialProfile]=useState<Profile>({}),[savedProfile,setProfileEvent]=useState<Event>(),[notes,setNotes]=useState<Event[]>([]),[savedFollows,setFollowing]=useState<Event>(),[profiles,setProfiles]=useState<Record<string,Profile>>({}),[relays,setRelays]=useState(DEFAULT_RELAYS),[relayInput,setRelayInput]=useState(DEFAULT_RELAYS.join('\n'));
 const [modal,setModal]=useState(''),[menu,setMenu]=useState(false),[edit,setEdit]=useState<Profile>({}),[photo,setPhoto]=useState<File>(),[banner,setBanner]=useState<File>(),[photoConsent,setPhotoConsent]=useState(false),[note,setNote]=useState(''),[pending,setPending]=useState<EventTemplate>(),[signed,setSigned]=useState<Event>(),[receipts,setReceipts]=useState<Report[]>([]),[published,setPublished]=useState(false),[tour,setTour]=useState(0),[extension,setExtension]=useState(false),[bunker,setBunker]=useState(''),[pairURI,setPairURI]=useState(''),[authURL,setAuthURL]=useState(''),[networkExtra,setNetworkExtra]=useState(true),[technicalText,setTechnicalText]=useState('Hola, LABITCONF'),[technicalEvent,setTechnicalEvent]=useState<Event>();
 const [bunkerError,setBunkerError]=useState(''),[pairCopied,setPairCopied]=useState(false);
 const current=useRef<Session|undefined>(undefined),requestEpoch=useRef(0),pairAbort=useRef<AbortController|undefined>(undefined),remote=useRef<Signer|undefined>(undefined),busyRef=useRef(false);
 const mergeProfiles=useCallback((p:Record<string,Profile>)=>setProfiles(old=>({...old,...p})),[]);
 function working(v:boolean){busyRef.current=v;setBusy(v)}
 const close=useCallback(()=>{if(!busyRef.current){setModal('');pairAbort.current?.abort();setPairURI('');closeSigner(remote.current);remote.current=undefined}},[]);
 function fail(e:unknown){setStatus(e instanceof Error?e.message:'No pudimos completar esta acción. Podés volver a intentar.')}
 function complete(n:number){setCompleted(old=>[...new Set([...old,n])])}
 function clearSession(){requestEpoch.current++;pairAbort.current?.abort();current.current?.dispose?.();closeSigner(current.current?.signer);current.current=undefined;setSession(undefined);setCompleted([]);setStep(0);setInitialProfile({});setProfileEvent(undefined);setNotes([]);setFollowing(undefined);setProfiles({});setMenu(false);setModal('');setPending(undefined);setSigned(undefined);try{localStorage.removeItem(resumeKey);localStorage.removeItem('nostrwot-lab-resume-v1')}catch{}}
 const [notesLoading,setNotesLoading]=useState(false),[notesError,setNotesError]=useState(false);
 const accountData=useProfileData();
 const client=useIsClient();
 const device=client?detectDevice(navigator):'desktop';
 const profileEvent=newest([savedProfile,accountData.profileEvent].filter((event):event is Event=>event!=null&&event.pubkey===session?.pubkey));
 const following=newest([savedFollows,accountData.followingEvent].filter((event):event is Event=>event!=null&&event.pubkey===session?.pubkey));
 const profile=profileEvent?parseMetadata(profileEvent):initialProfile;
 const remotePubkey=session?.mode==='local'?undefined:session?.pubkey;
 const {fetchProfile,reset:resetProfile}=accountData;
 useEffect(()=>{
  if(!remotePubkey)return;
  fetchProfile(remotePubkey);
  return resetProfile;
 },[remotePubkey,fetchProfile,resetProfile]);
 useEffect(()=>{
  const e=accountData.followingEvent,s=current.current;
  if(!e||!s||e.pubkey!==s.pubkey)return;
  const keys=[...new Set(e.tags.filter(t=>t[0]==='p'&&/^[a-f0-9]{64}$/.test(t[1])).map(t=>t[1]))];
  void getProfiles(keys,relays,p=>{if(current.current===s)mergeProfiles(p)}).catch(fail);
 },[accountData.followingEvent,relays,mergeProfiles]);
 function startSession(s:Session){
  const cached=s.mode==='local'?undefined:getCachedProfile(s.pubkey);
  current.current=s;
  setSession(s);
  setInitialProfile(s.mode==='local'?introProfile:cached?{...cached,display_name:cached.displayName}:{});
  try{if(localStorage.getItem('nostrwot-lab-workshop-tour-v2'))return}catch{}
  setTour(0);
  setModal('tour');
 }
 async function loadAccount(s:Session){if(s.mode==='local')return;setNotesLoading(true);setNotesError(false);try{await Promise.all(relays.map(async url=>{try{const r=await request(url,'read',{filter:{authors:[s.pubkey],kinds:[1],limit:30}});if(current.current!==s)return;if(r.status!=='complete')setNotesError(true);setNotes(old=>[...new Map([...old,...r.events].map(e=>[e.id,e])).values()].sort((a,b)=>b.created_at-a.created_at))}catch{if(current.current===s)setNotesError(true)}}))}finally{if(current.current===s)setNotesLoading(false)}}

 async function connect(mode:'local'|'extension',resume?:{pubkey:string;step:number;completed:number[];following?:Event;version?:number}){if(busyRef.current)return;working(true);const epoch=++requestEpoch.current;setStatus('');try{let signer:Signer,dispose:(()=>void)|undefined;if(mode==='local'){const secret=generateSecretKey();signer={getPublicKey:async()=>getPublicKey(secret),signEvent:async e=>finalizeEvent(e,secret)};dispose=()=>secret.fill(0)}else{const injected=browserSigner();if(!injected)throw Error('Instalá y desbloqueá Nostr WoT, o elegí Practicar sin instalar.');signer=injected}const pubkey=await signer.getPublicKey();if(epoch!==requestEpoch.current){dispose?.();return}if(!/^[a-f0-9]{64}$/.test(pubkey))throw Error('La clave pública recibida no es válida.');const s={signer,pubkey,mode,dispose};startSession(s);if(resume?.pubkey===pubkey&&resume.following?.pubkey===pubkey&&resume.following.kind===3&&verifyEvent(resume.following))setFollowing(resume.following);setStep(resume?.pubkey===pubkey&&resume.step>=0&&resume.step<steps.length?resume.step:0);setCompleted(resume?.pubkey===pubkey?resume.completed.filter(n=>n>=0&&n<steps.length):[]);if(mode==='local')localStorage.removeItem(resumeKey);void loadAccount(s).catch(fail)}catch(e){fail(e)}finally{working(false)}}
 const cancelPending = useEffectEvent(() => {
  requestEpoch.current++;
  pairAbort.current?.abort();
  current.current?.dispose?.();
  closeSigner(current.current?.signer);
 });
 const resume = useEffectEvent((saved: Parameters<typeof connect>[1]) => connect('extension', saved));
 useEffect(() => {
  let count = 0;
  const timer = setInterval(() => {
   const available = !!browserSigner();
   setExtension(available);
   if (available || ++count >= 15) clearInterval(timer);
  }, 250);
  let retry: ReturnType<typeof setTimeout> | undefined;
  try {
   const raw = localStorage.getItem(resumeKey);
   if (raw) {
    const saved = JSON.parse(raw);
    if (!saved.version || saved.version < 2) {
     if (saved.step >= 3) saved.step++;
     saved.completed = (saved.completed || []).map((n: number) => n >= 3 ? n + 1 : n);
    }
    if (!saved.version || saved.version < 3) {
     if (saved.step >= 2) saved.step++;
     saved.completed = (saved.completed || []).map((n: number) => n >= 2 ? n + 1 : n);
    }
    let tries = 0;
    const attempt = () => {
     if (current.current) return;
     if (browserSigner()) void resume(saved);
     else if (++tries < 12) retry = setTimeout(attempt, 250);
    };
    attempt();
   }
  } catch {
   // A missing or unreadable local session starts at the welcome screen.
  }
  return () => {
   clearInterval(timer);
   clearTimeout(retry);
   cancelPending();
  };
 }, []);
 useEffect(()=>{if(session?.mode==='extension')try{localStorage.setItem(resumeKey,JSON.stringify({pubkey:session.pubkey,step,completed,following,version:3}))}catch{}},[session,step,completed,following]);
 async function mobileConnect(create:boolean,value=bunker){
 let pointer:ReturnType<typeof parseBunkerLink>|undefined;
 if(!create){if(busyRef.current&&!pairURI)return;try{pointer=parseBunkerLink(value)}catch(e){setBunkerError(e instanceof Error?e.message:'Enlace Bunker inválido.');return}}
 setBunkerError('');setPairCopied(false);
 pairAbort.current?.abort();closeSigner(remote.current);remote.current=undefined;
 const abort=new AbortController();pairAbort.current=abort;const epoch=++requestEpoch.current;
 let signer:Signer|undefined,timer:ReturnType<typeof setTimeout>|undefined;const secret=generateSecretKey();let connected=false;
 working(true);setStatus('Esperando tu aprobación en el firmante…');setAuthURL('');if(!create)setPairURI('');
 try{
 const onauth=(url:string)=>{if(epoch!==requestEpoch.current)return;const safe=imageURL(url);if(safe)setAuthURL(safe)};
 if(create){
   const handle=Nip46Signer.startNostrConnect({relays,clientSecretKey:secret,perms:'get_public_key,sign_event',metadata:{name:'Nostr WoT · LABITCONF',url:location.origin},pairTimeoutMs:120000,onAuthChallenge:onauth});
   abort.signal.addEventListener('abort',handle.cancel,{once:true});
   setPairURI(handle.uri);
   try{signer=await handle.ready}finally{abort.signal.removeEventListener('abort',handle.cancel)}
 }
 else{if(!pointer)return;const bunkerSigner=BunkerSigner.fromBunker(secret,pointer,{onauth});signer=bunkerSigner;remote.current=signer;await Promise.race([bunkerSigner.connect(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('La conexión venció. Volvé a intentar.')),120000)})])}
 if(epoch!==requestEpoch.current||abort.signal.aborted)return;remote.current=signer;
 const pubkey=await signer.getPublicKey();if(epoch!==requestEpoch.current||abort.signal.aborted)return;if(!/^[a-f0-9]{64}$/.test(pubkey))throw Error('Clave pública inválida');
 const s:Session={pubkey,signer,mode:'mobile',dispose:()=>secret.fill(0)};connected=true;remote.current=undefined;setCompleted([]);setStep(0);setModal('');startSession(s);setStatus('');setPairURI('');localStorage.removeItem(resumeKey);void loadAccount(s).catch(fail)
 }catch(e){if(epoch===requestEpoch.current&&!abort.signal.aborted)fail(e)}finally{clearTimeout(timer);if(!connected){closeSigner(signer);secret.fill(0)}if(epoch===requestEpoch.current){remote.current=undefined;working(false)}}
 }

 function review(e:EventTemplate){setPending(e);setSigned(undefined);setReceipts([]);setPublished(false);setStatus('');setModal('publish')}
 async function sign(){if(!session||!pending)return;working(true);try{const s=current.current!,e=await s.signer.signEvent(pending);if(current.current!==s)return;if(!validate(e,pending,s.pubkey))throw Error('La firma no coincide con la acción solicitada.');setSigned(e)}catch(e){fail(e)}finally{working(false)}}
 async function publish(){
 if(!session||!signed||busyRef.current||published)return;
 const activeSession=session,event=signed;working(true);setPublished(true);setReceipts([]);
 try{await publishWithConfirmation(relays,url=>request(url,'publish',{event}),()=>{
  if(current.current!==activeSession)return;
  if(event.kind===0){setProfileEvent(event);complete(0)}
  else if(event.kind===3){
   setFollowing(old=>newest([...(old?[old]:[]),event]));complete(3);
   // Update the lists immediately while keeping publication receipts visible.
   setStatus('Lista de seguidos actualizada.');
  }else{complete(event.kind===7?2:1);if(event.kind===1)setNotes(n=>[event,...n.filter(e=>e.id!==event.id)])}
 },report=>{if(current.current===activeSession)setReceipts(old=>[...old,report])})
 }catch(e){if(current.current===activeSession)fail(e)}finally{if(current.current===activeSession)working(false)}
 }

 async function optimize(file:File){if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10e6)throw Error('Elegí JPG, PNG o WebP de hasta 10 MB.');const bitmap=await createImageBitmap(file);const scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d')!.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();return new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('No pudimos preparar la imagen.')),'image/webp',.85))}
 async function saveProfile(){if(!session)return;working(true);try{const fields={...edit};if((photo||banner)&&!photoConsent)throw Error('Autorizá subir las imágenes a Blossom.');if(photo)fields.picture=await uploadPhoto(await optimize(photo),session);if(banner)fields.banner=await uploadPhoto(await optimize(banner),session);const e=profileTemplate({...profile,banner:fields.banner},fields,profileEvent?.created_at||0);review(e)}catch(e){fail(e)}finally{working(false)}}
 function openEdit(){setEdit(profile);setPhoto(undefined);setBanner(undefined);setPhotoConsent(false);setStatus('');setModal('edit')}
 function reviewNote(){try{review(noteTemplate(note))}catch(e){fail(e)}}
 const profileName=String(profile.display_name||'').trim()||String(profile.name||'').trim()||(session?short(session.pubkey):'Mi perfil');
 const title=['Así te van a ver','Compartí algo con tu red','Reaccioná a una nota','Encontrá tu gente','Explorá tu red de confianza','Tu archivo, tus relays','Seguí usando tu identidad'][step];
 return <main lang="es" className="lab-native relative"><div className="absolute inset-0 overflow-hidden pointer-events-none"><HeroAnimation/></div><div className="relative max-w-6xl mx-auto px-4 sm:px-6">
 {!session?<><div className="flex justify-between items-center py-4"><Button as="link" href="/labs#talleres" variant="ghost" size="sm">← Talleres y materiales</Button><Button variant="outline" size="sm" onClick={()=>{setTour(0);setModal('tour')}}>Guía rápida</Button></div><section className="lab-step max-w-4xl mx-auto pb-10 space-y-8"><div className="text-center max-w-2xl mx-auto min-h-[calc(100svh-100px)] flex flex-col items-center justify-center py-8"><div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mb-5"><div className="flex items-center gap-2"><AnimatedWotLogo size={48}/><span className="font-semibold">Nostr WoT</span></div><span aria-hidden="true" className="text-gray-400">×</span><a href="https://www.labitconf.com/agenda" target="_blank" rel="noopener noreferrer" aria-label="Ver agenda de LABITCONF" className="rounded-lg bg-gray-950 px-4 py-3 border border-gray-700 hover:border-primary transition-colors"><img src="/labs/assets/labitconf/wordmark.png" alt="LABITCONF" width="971" height="114" className="w-40 sm:w-48 h-auto"/></a></div><p className="text-sm text-gray-600 dark:text-gray-300 mb-3">Taller presencial · León Acosta</p><h1 className="text-3xl sm:text-5xl font-bold tracking-tight">Probá Nostr.<br/>Hacé tuya tu identidad.</h1><p className="text-gray-600 dark:text-gray-300 mt-5 max-w-xl">En este taller vas a crear tu perfil, publicar una nota, seguir personas y explorar tu red de confianza. También vas a guardar tus eventos y descubrir otras apps.</p><div className="mt-5 rounded-xl border border-primary/25 bg-primary/5 px-5 py-4 w-full max-w-xl"><div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2"><time dateTime="2026-10-31T13:50:00-03:00" className="font-semibold">31 de octubre de 2026</time><p className="font-semibold">13:50–14:15 <span className="text-sm font-normal text-gray-600 dark:text-gray-300">(UTC−3)</span></p></div><p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Costa Salguero, Buenos Aires · Escenario Workshop</p><a href="https://www.labitconf.com/agenda" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm font-semibold underline underline-offset-4 text-gray-900 dark:text-white hover:text-primary">Ver agenda oficial ↗</a></div><a href="#participar" className="lab-scroll-cue mt-4 inline-flex flex-col items-center gap-2 px-5 py-3 rounded-xl focus-visible:outline-2 focus-visible:outline-primary text-gray-900 dark:text-white"><span className="text-sm font-semibold">Empezar la práctica</span><svg className="lab-scroll-arrow w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4v16m-7-7 7 7 7-7"/></svg></a></div><div id="participar" className="scroll-mt-8 min-h-[calc(100svh-96px)] flex flex-col justify-center"><h2 className="text-2xl font-bold text-center mb-3">Elegí cómo participar</h2><p className="text-center text-gray-600 dark:text-gray-300 mb-6">Usá tu identidad o probá con una cuenta temporal.</p><div data-lab-tour="choices" className="grid sm:grid-cols-3 gap-3">{[[extension?'Usar la extensión':'Instalar Nostr WoT','Tu identidad y tus permisos en el navegador.','PitchIdentityIcon','extension'],['Conectar con Nostr Connect','Vinculá tu firmante con un enlace o QR.','PitchNetworkGraph','mobile'],['Practicar sin instalar','Una identidad temporal para este taller.','PitchDocsIcon','local']].map(([label,text,art,action])=><Button key={String(label)} variant="outline" disabled={busy} className="!p-5 !flex !flex-col text-left items-start gap-3 h-full" onClick={()=>{
     if(action==='extension'){if(extension)void connect('extension');else setModal('install')}
     if(action==='mobile'){setStatus('');setModal('mobile');void mobileConnect(true)}
     if(action==='local')void connect('local')
    }}><img src={`/labs/assets/official/${art}.svg`} alt="" className="w-16 h-16 lab-illustration"/><strong className="text-lg">{String(label)}</strong><span className="text-sm text-gray-600 dark:text-gray-300 font-normal">{String(text)}</span></Button>)}</div></div><p role="status" className="text-sm text-center">{status}</p><div className="text-center"><Button variant="ghost" onClick={()=>setModal('install')}>Otros dispositivos e instalación →</Button></div></section></>:<div className="lab-session flex flex-col">
 <div className="flex items-center justify-between gap-3 py-3"><Button as="link" href="/labs" variant="ghost" size="sm">← Talleres</Button><div className="relative"><Button data-lab-tour="account" variant="outline" size="sm" aria-expanded={menu} onClick={()=>setMenu(!menu)}><span className="flex items-center gap-2"><Avatar profile={profile} size={28}/><span className="max-w-36 truncate">{profileName}</span>⌄</span></Button>{menu&&<Card className="absolute right-0 top-full mt-2 z-20 flex flex-col min-w-48 !p-2 shadow-lg">{[['Mi perfil','profile'],['Ajustes y relays','settings'],['Ver guía rápida','tour'],['Desconectar','disconnect']].map(([name,action])=><Button key={String(name)} variant="ghost" size="sm" disabled={busy} onClick={()=>{setMenu(false);if(action==='disconnect')clearSession();else{if(action==='tour')setTour(0);setModal(action)}}}>{String(name)}</Button>)}</Card>}</div></div>
 {session.mode==='local'&&<div className="flex justify-between items-center gap-3 bg-primary/10 border border-primary/30 rounded-xl px-3 py-1 text-xs mb-2"><p><strong>Identidad de prueba</strong><br/>LABITCONF · Se descarta al recargar o cerrar.</p><Button variant="outline" size="sm" disabled={busy} onClick={clearSession}>Descartar</Button></div>}
 <nav className="lab-step-tabs hidden md:flex items-end gap-1 shrink-0 relative z-10 -mb-px" aria-label="Pasos del laboratorio">{steps.map((label,i)=><button type="button" key={label} aria-current={step===i?'step':undefined} className={`lab-step-tab ${step===i?'is-active':''}`} disabled={busy} onClick={()=>setStep(i)}>{i+1}. {label}{completed.includes(i)?' ✓':''}</button>)}</nav>
 <Card key={step} className="lab-step md:!rounded-tl-none !p-4 sm:!p-5 flex flex-col min-h-0 flex-1 relative"><div className="flex justify-between items-start gap-3 mb-3"><h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2><Button data-lab-tour="help" variant="ghost" size="sm" aria-label={`Ayuda: ${title}`} className="shrink-0" onClick={()=>setModal('help')}>ⓘ</Button></div><div className="lab-content min-h-0 flex-1 overflow-auto"><div className={`lab-content-inner ${step===3?'lab-people-content':''}`}>
 {step===0&&<div className="max-w-xl mx-auto space-y-4"><Card padding="none" className="overflow-hidden"><LabProfileMedia profile={profile} onEdit={openEdit}/><div className="px-4 pb-4"><h3 className="text-xl font-bold mt-2">{profileName}</h3><p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{String(profile.about||'El mismo perfil te acompaña en distintas apps.')}</p>{profileEvent&&<div className="mt-3"><ProfileLinks pubkey={session.pubkey}/></div>}</div></Card><Button className="w-full" disabled={busy} onClick={openEdit}>Personalizar mi perfil</Button></div>}
 {step===1&&<LabPublication pubkey={session.pubkey} profile={profile} notes={notes} loading={notesLoading} loadError={notesError} note={note} onNote={setNote} busy={busy} onReview={reviewNote}/>}
 {step===2&&<LabReaction relays={relays} busy={busy} onReview={(event,emoji)=>review(reactionTemplate(event,emoji,relays[0]))}/>}
 {step===3&&<LabPeople key={session.pubkey} session={session} publishing={busy} relays={relays} following={following} onFollowing={e=>setFollowing(old=>newest([...(old?[old]:[]),e]))} profiles={profiles} onProfiles={mergeProfiles} onReview={review}/>}
 {step===4&&<LabFollowGraph session={session} following={following} profiles={profiles}/>}

 {step===5&&<LabArchive key={session.pubkey} session={session} relays={relays} onComplete={()=>complete(5)} onBusy={working}/>}
 {step===6&&<><p className="text-gray-600 dark:text-gray-300 text-sm mb-4">Abrí una app y elegí cómo ingresar desde su sitio.</p><div className="grid grid-cols-2 md:grid-cols-3 gap-3">{apps.map(([name,url,image,text])=><a key={name} href={url} target="_blank" rel="noopener noreferrer" className="block rounded-xl focus-visible:outline-2 focus-visible:outline-primary"><Card variant="interactive" className="h-full !p-3"><img src={`/labs/assets/apps/${image}`} alt="" className="w-8 h-8 rounded-lg object-contain"/><h3 className="font-semibold mt-1">{name} ↗</h3><p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">{text}</p></Card></a>)}</div></>}
 </div></div></Card><div data-lab-tour="navigation" className="flex items-center gap-3 py-3"><div className="flex-1">{step>0&&<Button variant="outline" disabled={busy} onClick={()=>setStep(step-1)}>Atrás</Button>}</div><span className="text-sm text-gray-600 dark:text-gray-300">{step+1} de {steps.length}</span><div className="flex-1 text-right">{step<steps.length-1&&<Button disabled={busy} onClick={()=>setStep(step+1)}>Continuar</Button>}</div></div>{status&&!modal&&<p role="status" className="text-sm pb-2">{status}</p>}</div>}
 </div>
 <Modal open={modal==='edit'} onClose={close} title="Personalizar mi perfil" closeLabel="Cerrar"><div className="p-5 overflow-auto space-y-4"><p className="text-sm text-gray-600 dark:text-gray-300">Elegí una foto, un nombre y una breve descripción.</p><LabProfileMedia profile={edit} photo={photo} banner={banner} onPhoto={setPhoto} onBanner={setBanner}/><Input id="lab-profile-name" label="Nombre" value={String(edit.display_name||edit.name||'')} onChange={e=>setEdit({...edit,name:e.target.value,display_name:e.target.value})}/><TextArea id="lab-profile-about" label="Sobre vos" rows={3} value={String(edit.about||'')} onChange={e=>setEdit({...edit,about:e.target.value})}/>{(photo||banner)&&<label className="text-sm flex gap-2"><input type="checkbox" checked={photoConsent} onChange={e=>setPhotoConsent(e.target.checked)}/>Autorizo subir estas imágenes a Blossom. Mi firmante pedirá una firma para cada subida.</label>}<Input id="lab-profile-website" label="Sitio web (opcional)" value={String(edit.website||'')} onChange={e=>setEdit({...edit,website:e.target.value})}/><Button disabled={busy} onClick={saveProfile}>{busy?'Preparando…':'Crear evento de perfil'}</Button><p role="status">{status}</p></div></Modal>
 <Modal open={modal==='publish'} onClose={close} title="Crear y publicar un evento" closeLabel="Cerrar" size="xl">{pending&&session&&<LabEventComposer template={pending} session={session} signed={signed} busy={busy} published={published} onSign={sign} onPublish={publish} onClose={close} receipts={receipts} status={status}/>}</Modal>
 <Modal open={modal==='profile'} onClose={close} title="Mi perfil" closeLabel="Cerrar" size="xl"><div className="p-5 overflow-auto grid md:grid-cols-[1fr_260px] gap-6"><div><div className="h-32 bg-primary/10 rounded-xl overflow-hidden">{imageURL(profile.banner)&&<img src={imageURL(profile.banner)} alt="Portada" className="w-full h-full object-cover"/>}</div><div className="relative -mt-7 px-4"><Avatar profile={profile} size={64}/><h3 className="font-bold text-xl mt-2">{profileName}</h3><p className="text-gray-600 dark:text-gray-300 text-sm my-3">{String(profile.about||'')}</p>{session&&<div className="my-3"><ProfileLinks pubkey={session.pubkey}/></div>}<Button variant="outline" onClick={openEdit}>Editar perfil</Button></div><h3 className="font-semibold my-4">Notas</h3>{notes.length?notes.map(e=><Card key={e.id} className="my-3"><p className="whitespace-pre-wrap break-words">{e.content}</p><Button as="link" external href={`https://njump.me/${nip19.neventEncode({id:e.id,author:e.pubkey})}`} variant="ghost" size="sm">Ver nota ↗</Button></Card>):<p className="text-gray-600 dark:text-gray-300 text-sm">Todavía no encontramos notas en tus relays.</p>}</div><aside><h3 className="font-semibold mb-3">Siguiendo</h3>{following?.tags.filter(t=>t[0]==='p'&&/^[a-f0-9]{64}$/.test(t[1])).map(t=><a key={t[1]} className="flex items-center gap-2 py-2" href={`https://njump.me/${nip19.npubEncode(t[1])}`} target="_blank" rel="noopener noreferrer"><Avatar profile={profiles[t[1]]||{}} size={32}/><span className="text-sm truncate">{String(profiles[t[1]]?.display_name||profiles[t[1]]?.name||short(t[1]))}</span>↗</a>)}</aside></div></Modal>
 <Modal open={modal==='settings'} onClose={close} title="Ajustes del laboratorio" closeLabel="Cerrar"><div className="p-5 overflow-auto space-y-4"><TextArea id="lab-relays" label="Relays" value={relayInput} onChange={e=>setRelayInput(e.target.value)} rows={3}/><Button disabled={busy} onClick={()=>{try{setRelays(parseRelays(relayInput));setStatus('Relays guardados')}catch(e){fail(e)}}}>Guardar relays</Button><Button variant="outline" onClick={()=>{setStatus('');setModal('technical')}}>Ejercicio: firmar y verificar</Button><p role="status">{status}</p></div></Modal>
 <Modal open={modal==='help'} onClose={close} title={help[step][0]} closeLabel="Cerrar"><div className="p-5 overflow-auto space-y-5"><p>{help[step][1]}</p><div className="grid grid-cols-3 gap-2 bg-primary/10 rounded-xl p-4">{help[step].slice(2).map((s,i)=><div key={s} className="text-center text-sm"><span className="block text-2xl text-primary mb-2">{['▤','✓','◎'][i]}</span>{s}{i<2?' →':''}</div>)}</div>{step===3&&<><p>Si Ana y Bruno, a quienes seguís, siguen a Carla, hay dos caminos que llegan a ella. Es una señal de tu red, no una garantía de confianza.</p><div className="p-4 bg-primary/5 rounded-xl text-center space-y-3"><p>Vos → Ana → Carla</p>{networkExtra&&<p>Vos → Bruno → Carla</p>}<Button variant="outline" size="sm" onClick={()=>setNetworkExtra(!networkExtra)}>{networkExtra?'Quitar':'Agregar'} el segundo camino</Button></div><p className="text-xs text-gray-600 dark:text-gray-300">Ejemplo ilustrativo; no consulta ni evalúa personas reales.</p></>}{step===6&&<><p>Con la extensión, elegí ese método en la app. En el teléfono, buscá Nostr Connect si está disponible. Tu clave permanece en tu firmante.</p>{session?.mode==='local'&&<p className="text-sm text-gray-600 dark:text-gray-300">Tu identidad de práctica vive en este laboratorio y no se transfiere al abrir otro sitio. Podés explorar las apps o ingresar con una identidad propia.</p>}<AccordionList items={[{question:'¿Cómo aparece mi perfil en otra app?',answer:'La app busca eventos de tu misma clave pública en los relays. El nombre, la foto y los seguidos pueden tardar en aparecer si consulta otros relays.'}]}/></>}{step===0&&<p className="text-sm text-gray-600 dark:text-gray-300">Las imágenes se suben a Blossom; el perfil guarda sus enlaces. Cambiar tu foto no crea otra identidad.</p>}</div></Modal>
 {modal==='tour'&&<LabTour index={tour} onIndex={setTour} onClose={()=>{try{localStorage.setItem(session?'nostrwot-lab-workshop-tour-v2':'nostrwot-lab-connection-tour-v2','seen')}catch{}setModal('')}} stops={session?[
 {target:'[data-lab-tour="navigation"]',title:'Un paso a la vez',description:'Vas a recorrer siete pasos: perfil, publicaciones, reacciones, personas, red de confianza, archivo y apps. Usá Atrás y Continuar; en computadora también podés elegir un paso en la barra superior. Avanzar no publica nada: antes vas a revisar y aprobar cada acción.'},
 {target:'[data-lab-tour="help"]',title:'Ayuda sobre esta pantalla',description:'Este botón explica lo que estás haciendo, qué pasa por detrás y qué permisos necesitás aprobar.'},
 {target:'[data-lab-tour="account"]',title:'Tu perfil y tu cuenta',description:'Desde acá podés ver tu perfil, tus notas y las personas que seguís, cambiar los relays o desconectarte. También podés repetir esta guía.'}
 ]:[
 {target:'[data-lab-tour="choices"]',title:'Elegí tu identidad',description:'Usá la extensión, conectá tu firmante del teléfono o probá con una identidad temporal. La práctica temporal se descarta al recargar.'}
 ]}/>}
 <Modal open={modal==='install'} onClose={close} title="Nostr WoT, donde estés" closeLabel="Cerrar"><div className="p-5 overflow-auto space-y-4"><p className="text-sm text-gray-600 dark:text-gray-300">{device==='desktop'?'Estás en una computadora.':'Estás en un dispositivo móvil.'} Elegí la opción de tu dispositivo en el sitio oficial.</p><div className="grid sm:grid-cols-3 gap-3">{['Computadora','Android','iPhone'].map((d,i)=><Card key={d} padding="sm"><img src={`/labs/assets/official/${['PitchIdentityIcon','PitchNetworkGraph','PitchShieldIcon'][i]}.svg`} alt="" className="w-14 h-14 mb-3 lab-illustration"/><h3 className="font-semibold">{d}</h3><p className="text-sm text-gray-600 dark:text-gray-300 my-3">{i===0?'Usá la extensión en tu navegador.':i===1?'Consultá la app y las opciones disponibles.':'Consultá el acceso y las invitaciones disponibles.'}</p><Button as="link" href="https://nostrwot.com/download" external variant="outline" size="sm">Ver opciones ↗</Button></Card>)}</div></div></Modal>
 <Modal centered open={modal==='mobile'} onClose={()=>{requestEpoch.current++;pairAbort.current?.abort();closeSigner(remote.current);remote.current=undefined;working(false);setStatus('');setAuthURL('');setPairURI('');setModal('')}} title="Conectar con Nostr Connect" closeLabel="Cancelar"><div className="p-5 overflow-auto space-y-4"><p>Usá Nostr Connect para aprobar las firmas desde un dispositivo de confianza.</p>{pairURI&&<><div className="relative bg-white p-4 pb-12 w-fit mx-auto rounded-xl"><QRCodeSVG value={pairURI} size={180}/><button type="button" title={pairCopied?'Enlace copiado':'Copiar enlace'} aria-label={pairCopied?'Enlace copiado':'Copiar enlace'} className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-lg text-gray-800 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-primary transition-colors" onClick={()=>navigator.clipboard.writeText(pairURI).then(()=>setPairCopied(true),()=>setBunkerError('No pudimos copiar el enlace.'))}>{pairCopied?<span className="text-emerald-700 text-xl">✓</span>:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>}</button><span role="status" className="sr-only">{pairCopied?'Enlace copiado':''}</span></div><div role="status" className="flex justify-center items-center gap-2 text-sm text-gray-600 dark:text-gray-300">{busy&&<span className="w-4 h-4 rounded-full border-2 border-primary/25 border-t-primary animate-spin motion-reduce:animate-none"/>}{busy?'Escaneá el QR y aprobá la conexión en tu firmante.':'Podés generar un nuevo QR o pegar un bunker.'}</div><div className="flex justify-center gap-3 flex-wrap"><Button as="link" href={pairURI} external>Abrir en mi firmante</Button></div></>}{!busy&&<Button variant="ghost" onClick={()=>void mobileConnect(true)}>Generar nuevo QR</Button>}<div className="border-t border-gray-200 dark:border-gray-700 pt-4"><form onSubmit={e=>{e.preventDefault();void mobileConnect(false)}}><label htmlFor="lab-bunker" className="block text-sm font-medium mb-2">O pegá un enlace Bunker de tu firmante</label><div className="flex items-start gap-2"><div className="min-w-0 flex-1"><Input id="lab-bunker" value={bunker} disabled={busy&&!pairURI} aria-invalid={!!bunkerError} aria-describedby={bunkerError?'lab-bunker-error':undefined} onChange={e=>{setBunker(e.target.value);setBunkerError('')}} onPaste={e=>{e.preventDefault();const value=e.clipboardData.getData('text').trim();setBunker(value);void mobileConnect(false,value)}} placeholder="bunker://…"/></div><Button type="submit" variant="outline" className="shrink-0 !px-3 !py-3" disabled={!bunker.trim()||(busy&&!pairURI)}>Conectar</Button></div>{bunkerError&&<p id="lab-bunker-error" role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">{bunkerError}</p>}{busy&&!pairURI&&<p role="status" className="mt-3 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"><span className="w-4 h-4 shrink-0 rounded-full border-2 border-primary/25 border-t-primary animate-spin motion-reduce:animate-none"/>{status}</p>}</form></div>{authURL&&<Button as="link" href={authURL} external>Autorizar en el firmante ↗</Button>}{!busy&&status&&<p role="status">{status}</p>}</div></Modal>
 <Modal open={modal==='technical'} onClose={close} title="Firmar y verificar, sin publicar" closeLabel="Cerrar"><div className="p-5 overflow-auto space-y-4"><TextArea id="lab-technical" label="Mensaje de prueba" value={technicalText} onChange={e=>setTechnicalText(e.target.value)}/><Button disabled={busy} onClick={async()=>{if(!session)return;working(true);try{const requested=noteTemplate(technicalText),e=await session.signer.signEvent(requested);if(!validate(e,requested,session.pubkey))throw Error('Firma inválida');setTechnicalEvent(e);setStatus('Firmado y verificado. No se publicó.')}catch(e){fail(e)}finally{working(false)}}}>Firmar</Button>{technicalEvent&&<><Button variant="outline" onClick={()=>setStatus(verifyEvent(JSON.parse(JSON.stringify({...technicalEvent,content:technicalText})))?'Firma válida':'Firma inválida: el contenido cambió')}>Verificar el texto actual</Button><Button variant="ghost" onClick={()=>downloadJSON(technicalEvent,'evento-firmado.json')}>Descargar evento</Button></>}<p role="status">{status}</p></div></Modal>
 </main>
}
