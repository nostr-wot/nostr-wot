'use client';
import {useEffect,useRef,useState} from 'react';
import {imageURL,type Profile} from './model';
function usePreview(file?:File){
 const [preview,setPreview]=useState<{file:File;url:string}>();
 useEffect(()=>{
  if(!file)return;
  let url:string|undefined;
  const frame=window.requestAnimationFrame(()=>{
   url=URL.createObjectURL(file);
   setPreview({file,url});
  });
  return()=>{
   window.cancelAnimationFrame(frame);
   if(url)URL.revokeObjectURL(url);
  };
 },[file]);
 return preview?.file===file?preview?.url:undefined;
}
export default function LabProfileMedia({profile,photo,banner,onPhoto,onBanner,onEdit}:{profile:Profile;photo?:File;banner?:File;onPhoto?:(file?:File)=>void;onBanner?:(file?:File)=>void;onEdit?:()=>void}){
 const photoInput=useRef<HTMLInputElement>(null),bannerInput=useRef<HTMLInputElement>(null);
 const photoPreview=usePreview(photo),bannerPreview=usePreview(banner);
 const picture=photoPreview||imageURL(profile.picture),cover=bannerPreview||imageURL(profile.banner);
 return <div className="relative pb-3"><button type="button" aria-label={cover?'Cambiar portada':'Agregar portada'} onClick={()=>onBanner?bannerInput.current?.click():onEdit?.()} className="group relative block w-full h-32 sm:h-40 overflow-hidden rounded-t-xl bg-primary/10 border-b border-primary/20 focus-visible:outline-2 focus-visible:outline-primary">{cover?<img src={cover} alt="Vista previa de la portada" className="h-full w-full object-cover"/>:<div className="flex items-center justify-center gap-3 h-full text-gray-600 dark:text-gray-300"><img src="/labs/assets/official/PitchNetworkGraph.svg" alt="" className="w-16 h-16 opacity-60 lab-illustration"/><span className="text-sm">Tu portada</span></div>}<span className="absolute top-3 right-3 rounded-full px-3 py-2 text-xs bg-gray-950/85 text-white group-hover:bg-gray-950 transition-colors">✎ {cover?'Cambiar':'Agregar'} portada</span></button><button type="button" aria-label={picture?'Cambiar foto de perfil':'Agregar foto de perfil'} onClick={()=>onPhoto?photoInput.current?.click():onEdit?.()} className="group relative -mt-10 ml-4 block w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 bg-gray-100 dark:bg-gray-900 focus-visible:outline-2 focus-visible:outline-primary">{picture?<img src={picture} alt="Vista previa de la foto de perfil" className="w-full h-full rounded-full object-cover"/>:<svg viewBox="0 0 64 64" aria-hidden="true" className="w-full h-full p-3 text-primary dark:text-indigo-200"><circle cx="32" cy="22" r="11" fill="currentColor" opacity=".35"/><path d="M10 57c0-14 9-22 22-22s22 8 22 22" fill="currentColor" opacity=".35"/></svg>}<span aria-hidden="true" className="absolute -bottom-1 -right-1 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white border-2 border-white dark:border-gray-800 group-hover:scale-110 transition-transform">+</span></button>{onPhoto&&<input ref={photoInput} className="hidden" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Elegir foto de perfil" onChange={e=>onPhoto(e.target.files?.[0])}/>} {onBanner&&<input ref={bannerInput} className="hidden" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Elegir portada" onChange={e=>onBanner(e.target.files?.[0])}/>}</div>
}
