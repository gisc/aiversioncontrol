import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Guide} from './Guide';
import './style.css';
const key='aiversioncontrol.hunt.v3';
const empty=[0,0,0,0,0,0,0];
function initial(){try{const data=JSON.parse(localStorage.getItem(key)||'null');return Array.isArray(data)&&data.length===7&&data.every(x=>Number.isInteger(x)&&x>=0&&x<=1)?data:empty;}catch{return empty;}}
function CopyButton({text,label='Copy'}:{text:string;label?:string}){
  const [status,set]=useState('');
  return <><button type="button" className="avc-btn" onClick={async()=>{try{await navigator.clipboard.writeText(text);set('Copied.');}catch{set('Copy was blocked. Select and copy the text above.');}}}>{label}</button><span className="avc-copy-status" role="status">{status}</span></>;
}
function App(){
  const [done,set]=useState(initial),[problem,failed]=useState(false);
  return <Guide done={done} write={values=>{set(values);try{localStorage.setItem(key,JSON.stringify(values));failed(false);}catch{failed(true);}}} storageCopy={problem?'This browser blocked storage. Progress lasts only while this page is open.':'Progress stays in this browser.'} CopyButton={CopyButton} sampleHref="./samples/workshop-operations-brief.pdf" sampleImage="./samples/workshop-operations-brief.png"/>;
}
createRoot(document.getElementById('root')!).render(<App/>);
