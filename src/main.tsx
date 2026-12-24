import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Guide} from './Guide';
import {Journey,load} from './journey';
import './style.css';
const key='aiversioncontrol.hunt.v4',oldKey='aiversioncontrol.hunt.v3';
function initial(){try{return load(localStorage.getItem(key),localStorage.getItem(oldKey));}catch{return load(null,null);}}
function CopyButton({text,label='Copy'}:{text:string;label?:string}){
  const [status,set]=useState('');
  return <><button type="button" className="avc-btn" onClick={async()=>{try{await navigator.clipboard.writeText(text);set('Copied.');}catch{set('Copy was blocked. Select and copy the text above.');}}}>{label}</button><span className="avc-copy-status" role="status">{status}</span></>;
}
function App(){
  const [j,set]=useState<Journey>(initial),[problem,failed]=useState(false);
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(j));failed(false);}catch{failed(true);}},[j]);
  return <Guide j={j} write={set} storageCopy={problem?'This browser blocked storage. Progress lasts only while this page is open.':'Progress stays in this browser.'} CopyButton={CopyButton} sampleHref="https://github.com/gisc/aiversioncontrol/blob/main/samples/workshop-operations-brief.pdf" sampleImage="./samples/workshop-operations-brief.png"/>;
}
createRoot(document.getElementById('root')!).render(<App/>);
