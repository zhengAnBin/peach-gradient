import * as React from 'react';
import { createRoot } from 'react-dom/client';
import PeachGradient from './PeachGradient';

const original = '#f9caae';
const speeds = [0.25, 0.5, 1, 1.5, 2];
function Demo() {
  const [color,setColor] = React.useState(original);
  const [speed,setSpeed] = React.useState(1);
  const [paused,setPaused] = React.useState(matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hide,setHide] = React.useState(false);
  React.useEffect(() => {
    let id: number;
    function show() {
      setHide(false);
      clearTimeout(id);
      id = window.setTimeout(() => setHide(true), 2800);
    }
    function key(e: KeyboardEvent) {
      if(e.code === 'Space' && e.target === document.body){e.preventDefault(); setPaused(p=>!p);}
      if(e.key==='Escape') { (document.activeElement as HTMLElement)?.blur(); setHide(true); }
      else show();
    }
    show();
    window.addEventListener('keydown',key);
    window.addEventListener('pointermove', show);
    window.addEventListener('pointerdown', show);
    return () => {clearTimeout(id); window.removeEventListener('keydown',key);window.removeEventListener('pointermove',show);window.removeEventListener('pointerdown',show)};
  },[]);
  const toggle = paused?'播放':'暂停';
  return <>
    <PeachGradient speed={speed} color={color} paused={paused} respectReducedMotion={false}/>
    <div role="group" aria-label="预览控制" className={hide?'bar idle':'bar'}>
      <button aria-label={toggle} title={toggle} onClick={()=>setPaused(!paused)}>
        <svg viewBox="0 0 20 20" width="19" height="19" fill="currentColor">{paused?<path d="M5 3 Q5 1.9 6.1 2.6 L17 9.2 Q18.2 10 17 10.8 L6.1 17.4 Q5 18.1 5 17Z"/>:<><rect x="4.7" y="3.3" width="3.7" height="13.4" rx="1"/><rect x="11.6" y="3.3" width="3.7" height="13.4" rx="1"/></>}</svg>
      </button>
      <button className="speed" title="切换速度" aria-label="切换速度" onClick={()=>setSpeed(speeds[(speeds.indexOf(speed)+1)%speeds.length])}>{speed}×</button>
      <i/>
      <label title="更换渐变颜色"><span style={{background:color}}/>{color.toUpperCase()}<input type="color" aria-label="渐变颜色" value={color} onChange={e=>setColor(e.target.value)}/></label>
      <button title="恢复默认" aria-label="恢复默认" onClick={()=>{setColor(original);setSpeed(1);setPaused(false)}}><svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 4v5h5M4 9a8.4 8.4 0 1 1 .35 7"/></svg></button>
    </div>
  </>;
}
createRoot(document.getElementById('root')!).render(<Demo/>);
