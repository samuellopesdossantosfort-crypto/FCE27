import test from 'node:test';
import assert from 'node:assert/strict';

const root={innerHTML:'',onclick:null,onchange:null,onsubmit:null};
const toast={textContent:'',classList:{add(){},remove(){}}};
const form={id:'createForm',requestSubmit(){root.onsubmit?.({target:form,preventDefault(){}})}};
globalThis.document={
  querySelector(selector){if(selector==='#app')return root;if(selector==='#toast')return toast;if(selector==='#createForm')return form;if(selector==='.screen')return{scrollTo(){}};return null},
  documentElement:{style:{setProperty(){}}},
  body:{style:{},classList:{toggle(){}}}
};
globalThis.window={addEventListener(){},scrollTo(){}};
globalThis.FormData=class{constructor(){this.data={name:'Ana Teste',age:'18',height:'170',number:'9',position:'Centroavante',club:'Aurora FC',difficulty:'Normal',style:'Finalizador',foot:'Direito'}}get(name){return this.data[name]}entries(){return Object.entries(this.data)}};

const {repository}=await import('../../app/src/main/assets/game/js/storage.js');
await import('../../app/src/main/assets/game/js/app.js');
const click=(dataset)=>root.onclick({target:{closest:()=>({dataset})}});

test('interface cria uma carreira, abre agenda e mantém o save carregável',()=>{
  click({act:'new'});
  assert.match(root.innerHTML,/Sua carreira começa aqui/);
  root.onsubmit({target:form,preventDefault(){}});
  assert.match(root.innerHTML,/Confirmar atleta/);
  click({act:'confirm-create'});
  assert.match(root.innerHTML,/Olá, Ana/);
  click({go:'calendar'});
  assert.match(root.innerHTML,/Agenda e calendário/);
  const slots=repository.slots();
  assert.equal(slots.length,1);
  assert.equal(repository.load(slots[0].id).player.name,'Ana Teste');
});
