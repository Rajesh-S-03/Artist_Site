import { useEffect, useState, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import logo from '../../assets/garts-logo.webp';
import './Navbar.css';
const links = [['/','Home'],['/about','About'],['/artworks','Artworks'],['/art-journey','Art Journey'],['/academy','G-Art Academy'],['/contact','Contact']];
export default function Navbar(){
 const [open,setOpen]=useState(false); const {pathname}=useLocation(); const toggle=useRef(null);
 useEffect(()=>setOpen(false),[pathname]);
 useEffect(()=>{if(!open)return; const close=e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus();}};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[open]);
 return <header className="ga-header"><div className="ga-nav-inner"><Link to="/" className="ga-brand" aria-label="G-Arts home" onClick={()=>setOpen(false)}><img src={logo} alt="G-Arts" width="58" height="58"/></Link><button ref={toggle} className="ga-toggle" type="button" aria-expanded={open} aria-controls="ga-navigation" onClick={()=>setOpen(v=>!v)}>{open?'Close':'Menu'}{open?<X size={22}/>:<Menu size={22}/>}</button><nav id="ga-navigation" aria-label="Main navigation" className={`ga-nav ${open?'ga-open':''}`}>{links.map(([path,label])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)} className={({isActive})=>`ga-link ${isActive?'ga-active':''} ${path==='/contact'?'ga-contact':''}`}>{label}{path==='/contact'&&<ArrowUpRight size={16}/>}</NavLink>)}</nav></div></header>;
}
