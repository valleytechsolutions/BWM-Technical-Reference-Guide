import React,{useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';
import './professional.css';
import './theme.css';
import './brand.css';
import {ThemeSwitch} from './Theme.jsx';
import {safeSourceURL} from './hardware-links.mjs';
import WiringPlanner,{initialPair} from './WiringPlanner.jsx';
import {planRoute} from './planner-project.mjs';
import {version} from '../package.json';

const guide='https://valleytech-black-wire-guide.pages.dev/';
const catalog={boards:[],makerParts:[]};
// The build embeds this mark in the document. Never request a sibling asset.
const mark=document.querySelector('link[rel="icon"]').href;
document.documentElement.style.setProperty('--bw-mark','url("'+mark+'")');

function SourceLink({url,children}){
  if(!safeSourceURL(url)||new URL(url).protocol!=='https:')return null;
  return <a href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function OfflineWiring(){
  const [pair,setPair]=useState(initialPair);
  const protocols=useRef(null);
  return <>
    <header className="offline-head">
      <div className="offline-brand">
        <img src={mark} alt="" width="46" height="50"/>
        <div><strong>Black Wire</strong><span>Technical Reference Guide</span></div>
      </div>
      <div className="offline-mode">Offline · {version}</div>
      <ThemeSwitch/>
    </header>
    <main>
      <WiringPlanner pair={pair} setPair={setPair} catalog={catalog}
        SourceLink={SourceLink} onProtocols={()=>protocols.current.showModal()}/>
    </main>
    <dialog className="offline-protocols" ref={protocols} aria-labelledby="protocols-title">
      <form method="dialog"><button className="secondary-button" autoFocus>Close</button></form>
      <h2 id="protocols-title">Wiring &amp; protocols</h2>
      <p>Disconnect power before changing connections. Check the exact board, module and pin markings. All signal lines here use 3.3 V logic. Follow the power instructions for the selected hardware.</p>
      <h3>I²C · shared data and clock</h3>
      <p>Match SDA to SDA and SCL to SCL. Check addresses and the combined pull-ups on the bus. A shared address can prevent two devices from working together.</p>
      <h3>SPI · clock and data</h3>
      <p>Match SCK to clock. MOSI or COPI carries data from the board. MISO or CIPO returns data to the board. Each selected peripheral needs a separate chip select.</p>
      <h3>UART · serial data</h3>
      <p>Connect TX to RX in each direction and share ground. Set both ends to the same baud rate. Keep RS-232 voltage levels off these pins.</p>
      <SourceLink url={guide+'?tab=wiring'}>Open the full protocol library online ↗</SourceLink>
    </dialog>
    <div className="offline-links">
      <p>Planning and SVG export work offline. Manufacturer links and the full guide need internet access.</p>
      <SourceLink url={guide+planRoute(pair[0],pair.slice(1))}>Open this selection online ↗</SourceLink>
    </div>
  </>;
}

createRoot(document.getElementById('root')).render(<OfflineWiring/>);
