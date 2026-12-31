import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reading} from '../src/pinball/model.js';
import {chromium} from 'playwright';
test('zero, missing and disconnected readings',()=>{
 const h={states:{a:{state:'0'},b:{state:'unavailable'}}};
 assert.equal(reading(h,'a','power'),'0');
 assert.equal(reading(h,'b','power'),'—');
 assert.equal(reading(h,'c','power'),'—');
});
test('redraw, scroll and same content',async()=>{
 const b=await chromium.launch();
 try{
 const p=await b.newPage();
 await p.addScriptTag({path:'dist/pinball-card.js'});
 assert.deepEqual(await p.evaluate(()=>{
 const el=document.createElement('pinball-card');
 document.body.append(el);
 el.setConfig({machines:[{name:'Orbit',power:'sensor.w'}]});
 function update(state){el.hass={language:'en',states:{'sensor.w':{state}}}}
 update('1.001');
 const root=el.shadowRoot,card=root.querySelector('ha-card'),tile=root.querySelector('.tile');
 card.style.height='40px';card.style.overflow='auto';card.scrollTop=20;
 update('1.002');
 const same=tile===root.querySelector('.tile');
 update('25');
 return [same,card===root.querySelector('ha-card'),card.scrollTop,card.textContent.includes('25')];
 }),[true,true,20,true]);
 }finally{await b.close()}
});
