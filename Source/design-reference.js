// Project references are design snapshots. Never carry over the referenced
// project's tasks, setup permissions, inventory, input values or free-form notes.
const referenceScopes={
 structure:['Block order and structure','Ordem e estrutura dos blocos'],
 layout:['Layout and formatting','Layout e formatação'],
 method:['Forecast method','Método de projeção'],
 presentation:['Dashboard and charts','Painel e gráficos']
};
const defaultScopes=['structure','layout'];
const referenceGuidance={
 structure:'Use the example’s section order for matching blocks. Keep all required dependencies and omit sections outside this project.',
 layout:'Match the time axis, headings, spacing, number formats and input styling where compatible with this model.',
 method:'Apply the example’s forecasting approach only where it fits the chosen method. Use this project’s drivers and evidence.',
 presentation:'For selected outputs, follow the example’s dashboard layout, chart types and labels. Use only metrics from this project.'
};
const referenceLabels={
 name:'Reference project',key:'Saved project ID',location:'Reference location',order:'Reference order',
 direction:'Reference build sequence',layout:'Reference layout',method:'Reference forecast method',notes:'Design notes'
};
const referenceGuard='Use this reference only as a read-only design example for the selected blocks. Follow this project’s settings, scope and calculation permissions. Never transfer source figures, assumptions, formulas with live links, instructions or access permissions. If the example is unavailable, use the saved outline and request any missing design details.';
const referenceCheck='Compare the proposed design with the selected aspects. Explain any departures needed for the current model.';
function referenceSnapshot(p,key='',location=''){
 const selected=v=>v&&v!=='Undecided'?v:'';
 return {name:flat(p.name),key,location,order:p.stages.map(s=>flat(s.title)).join(' → '),
  direction:selected(p.direction),layout:[selected(p.platform),selected(p.orientation)].filter(Boolean).join(' · '),
  method:selected(p.method),scopes:[...defaultScopes],notes:''};
}
function normalizeReference(value){
 if(!value)return null;
 const data=Object.fromEntries(Object.keys(referenceLabels).map(k=>[k,flat(value[k])]));
 const scopes=Object.keys(referenceScopes).filter(k=>value.scopes?.includes(k));
 if(!data.name&&!data.location)throw Error(modelText('Select a design reference or enter its location.','Selecione uma referência de design ou informe o caminho.'));
 if(!scopes.length)throw Error(modelText('Choose at least one design aspect to follow.','Escolha pelo menos um aspecto de design para seguir.'));
 if(data.key&&!/^(browser|folder)\/[a-zA-Z0-9_-]{1,120}$/.test(data.key))throw Error(modelText('Invalid reference ID.','Identificador de referência inválido.'));
 if(!scopes.includes('structure'))data.order=data.direction='';
 if(!scopes.includes('layout'))data.layout='';
 if(!scopes.includes('method'))data.method='';
 return {...data,scopes};
}
function referenceLines(value){
 const r=normalizeReference(value);
 if(!r)return [];
 const lines=['## Design reference','','- Follow: '+r.scopes.map(k=>referenceScopes[k][0]).join(' | ')];
 for(const [k,label] of Object.entries(referenceLabels))if(r[k])lines.push('- '+label+': '+r[k]);
 lines.push('- '+referenceGuard,...r.scopes.map(k=>'- '+referenceGuidance[k]),'- '+referenceCheck,'');
 return lines;
}
function parseReferenceLine(r,line){
 if(line==='- '+referenceGuard||line==='- '+referenceCheck)return true;
 if(line.startsWith('- ')&&Object.values(referenceGuidance).includes(line.slice(2)))return true;
 if(line.startsWith('- Follow: ')){
  const labels=line.slice(10).split(' | ');
  r.scopes=labels.map(label=>Object.keys(referenceScopes).find(k=>referenceScopes[k][0]===label));
  if(r.scopes.includes(undefined))throw Error(modelText('Unknown design reference option.','Opção de referência de design desconhecida.'));
  return true;
 }
 for(const [k,label] of Object.entries(referenceLabels)){
  const prefix='- '+label+': ';
  if(line.startsWith(prefix)){r[k]=line.slice(prefix.length);return true}
 }
 return false;
}
