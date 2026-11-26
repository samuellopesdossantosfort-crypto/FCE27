const memory=new Map();
export const repository={
 slots(){try{return typeof window!=='undefined'&&window.FCE27?JSON.parse(window.FCE27.listSlots()):[...memory.values()].map(x=>({id:x.id,label:x.saveName,club:x.club,updated:Date.now()})).sort((a,b)=>b.updated-a.updated)}catch(e){console.error('Falha ao ler slots',e);return[]}},
 load(id){try{const raw=typeof window!=='undefined'&&window.FCE27?window.FCE27.loadCareer(id):memory.get(id)?.payload;if(!raw)return null;const c=JSON.parse(raw);return validate(c)?c:null}catch(e){console.error('Save inválido',e);return null}},
 save(c){try{const payload=JSON.stringify(c);if(payload.length>950000)throw Error('A carreira excedeu o limite seguro de armazenamento.');if(typeof window!=='undefined'&&window.FCE27){if(!window.FCE27.saveCareer(c.id,c.saveName||c.player.name,payload))throw Error('O Android não aceitou o salvamento.');}else memory.set(c.id,{id:c.id,saveName:c.saveName,club:c.club,payload});return true}catch(e){throw e}},
 remove(id){return typeof window!=='undefined'&&window.FCE27?window.FCE27.deleteCareer(id):memory.delete(id)},
 export(c){return JSON.stringify({game:'FCE27',schema:1,exported:new Date().toISOString(),career:c})},
 import(text){let o;try{o=JSON.parse(text)}catch{throw Error('O texto não é um backup JSON válido.')}const c=o?.career;if(o?.game!=='FCE27'||o.schema!==1||!validate(c))throw Error('Backup incompatível ou incompleto.');c.id=`imp_${Date.now().toString(36)}`;c.saveName=(c.saveName||c.player.name).slice(0,35)+' (importada)';this.save(c);return c}
};
function validate(c){return!!c&&c.schema===1&&typeof c.id==='string'&&c.player&&typeof c.player.name==='string'&&c.player.attributes&&Array.isArray(c.calendar?.fixtures)&&c.stats&&typeof c.seed==='number'}
