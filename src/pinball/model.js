export function reading(h,id,kind){
 const entity=h.states?.[id], raw=entity?.state;
 if(!raw || ['unknown','unavailable'].includes(raw)) return '—';
 if(kind==='service'){
 const date=new Date(raw.slice(0,10)+'T12:00:00');
 return Number.isNaN(+date)?'—':date.toLocaleDateString(h.language,{dateStyle:'medium'});
 }
 if(!Number.isFinite(Number(raw)))return '—';
 return [Number(raw).toLocaleString(h.language,{maximumFractionDigits:kind==='score'?0:2}),entity.attributes?.unit_of_measurement].filter(Boolean).join(' ');
}
