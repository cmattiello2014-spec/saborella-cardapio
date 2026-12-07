(() => {
 const open=el('button','Fechar conta da mesa');
 $('newLocal').after(open);
 const overview=el('div',undefined,'bill-overview'), grid=el('div',undefined,'bill-grid'), notice=el('p'), reload=el('button','Atualizar mesas');let listVersion=0,detailVersion=0;
 overview.append(el('h3','Mesas em aberto'),notice,grid,reload);reload.className='bill-reload';notice.setAttribute('role','status');
 const dialog=document.createElement('dialog');
 const title=el('h2','Fechar conta da mesa'), label=el('label','N�mero da mesa'), table=el('input'), find=el('button','Consultar mesa'), details=el('div'), back=el('button','Voltar');
 dialog.className='table-bill';title.id='bill-title';dialog.setAttribute('aria-labelledby',title.id);const search=el('div',undefined,'bill-search');search.append(label,find);back.className='bill-back'; table.inputMode='numeric';label.append(table);dialog.append(title,overview,search,details,back);document.body.append(dialog);
 async function loadTables(){const version=++listVersion;notice.textContent='Consultando mesas...';grid.replaceChildren();reload.disabled=true;try{const result=await api('/api/admin/table');if(version!==listVersion||!dialog.open)return;const tables=result.tables||[];notice.textContent=tables.length?tables.length+' mesa(s) em aberto. Selecione para consultar a conta.':'Nenhuma mesa em aberto.';for(const t of tables){const b=el('button',undefined,'bill-table-card');b.type='button';b.append(el('strong','Mesa '+t.number),el('span',t.count+' pedido(s)'),el('b',money(t.totalCents)));b.onclick=()=>{table.value=t.number;void find.onclick()};grid.append(b)}}catch(e){if(version===listVersion)notice.textContent=e.message}finally{if(version===listVersion)reload.disabled=false}}
 open.onclick=()=>{table.value='';details.replaceChildren();find.disabled=false;dialog.showModal();void loadTables()};reload.onclick=loadTables;dialog.addEventListener('close',()=>{listVersion++;detailVersion++});
 back.onclick=()=>dialog.close();
 table.oninput=()=>{detailVersion++;details.replaceChildren();find.disabled=false};
 find.onclick=async()=>{
  const number=table.value.trim(),version=++detailVersion;details.replaceChildren();find.disabled=true;
  try{
   const result=await api('/api/admin/table?table='+encodeURIComponent(number));
   if(!dialog.open||version!==detailVersion||number!==table.value.trim())return;
   if(!result.orders.length){details.append(el('p','Nenhum pedido em aberto nesta mesa.'));return}
   const groups=new Map();let total=0;
   for(const order of result.orders){
    const name=order.address.name.trim(),key=name.toLocaleLowerCase('pt-BR');
    if(!groups.has(key))groups.set(key,{name,orders:[]});
    groups.get(key).orders.push(order);total+=order.totalCents;
   }
   for(const group of groups.values()){
    const card=el('section',undefined,'bill-client'),heading=el('h3');heading.append(el('small','CLIENTE:'),document.createTextNode(group.name));card.append(heading);details.append(card);let subtotal=0;
    for(const order of group.orders){
     card.append(el('small','#'+order.id.slice(0,8).toUpperCase()+' � '+new Date(order.createdAt).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})));
     const list=el('ul');for(const item of order.items){const row=el('li');row.append(el('span',item.quantity+' � '+item.name),el('b',money(item.lineCents)));list.append(row)}
     card.append(list);subtotal+=order.totalCents;
    }
    const sub=el('p',undefined,'bill-sub');sub.append(el('span','Subtotal'),el('b',money(subtotal)));card.append(sub);
   }
   const pay=el('select'), payLabel=el('label','Pagamento recebido');
   for(const [value,text] of [['','Selecione'],['pix','PIX'],['cash','Dinheiro'],['credit','Cr�dito'],['debit','D�bito']])pay.add(new Option(text,value));
   payLabel.append(pay);const confirm=el('button','Confirmar recebimento e fechar mesa');confirm.disabled=true;pay.onchange=()=>confirm.disabled=!pay.value;
   const sum=el('div',undefined,'bill-total');sum.append(el('span','Total da mesa '+number),el('strong',money(total)));confirm.className='bill-confirm';details.append(sum,payLabel,confirm);
   confirm.onclick=async()=>{confirm.disabled=true;try{await post('table',{table:number,ids:result.orders.map(o=>o.id),method:pay.value});if(version===detailVersion&&dialog.open)details.replaceChildren(el('p','Conta da mesa '+number+' fechada.'));if(dialog.open)await loadTables();await refresh()}catch(e){if(version===detailVersion&&dialog.open)details.replaceChildren(el('p',e.message))}};
  }catch(e){if(version===detailVersion)details.append(el('p',e.message))}finally{if(version===detailVersion)find.disabled=false}
 };
})();
