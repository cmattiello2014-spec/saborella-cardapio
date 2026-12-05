const acaiPhotoStyle=document.createElement('style');acaiPhotoStyle.textContent='.food.acai-photo{background: url("https://upload.wikimedia.org/wikipedia/commons/e/e1/Acai_bowl_-_A%C3%A7a%C3%AD_na_tigela.jpg") center / cover no-repeat}';document.head.append(acaiPhotoStyle);

const categories=[{name:'Lanches',className:'burger'},{name:'Porções',className:'fries'},{name:'Sorvetes',className:'ice'},{name:'Bebidas',className:'drink'},{name:'Açaí',className:'acai-icon'},{name:'Drink de Verão',className:'drink'}];
const menuRows=[
 ['Lanches','Cachorro quente','Pão, 2 salsichas, molho, frango, bacon e batata palha.',26,'sand-0'],
 ['Lanches','X-cachorro','Pão, 2 salsichas, molho, hambúrguer artesanal, frango, bacon, presunto, mussarela e batata palha.',30,'sand-1'],
 ['Lanches','X-salada','Pão, hambúrguer artesanal, presunto, mussarela, tomate e alface.',26,'sand-2'],
 ['Lanches','X-bacon','Pão, hambúrguer artesanal, bacon, presunto, mussarela, tomate e alface.',30,'sand-3'],
 ['Lanches','X-bacon com frango','Pão, hambúrguer artesanal, bacon, frango, presunto, mussarela, tomate e alface.',30,'sand-4'],
 ['Lanches','X-bacon com ovo','Pão, hambúrguer artesanal, bacon, ovo, presunto, mussarela, tomate e alface.',30,'sand-5'],
 ['Lanches','X-bacon com calabresa','Pão, hambúrguer artesanal, bacon, calabresa, presunto, mussarela, tomate e alface.',30,'sand-6'],
 ['Lanches','X-frango','Pão, hambúrguer artesanal, frango, presunto, mussarela, tomate e alface.',28,'sand-7'],
 ['Lanches','X-calabresa','Pão, hambúrguer artesanal, calabresa, presunto, mussarela, tomate e alface.',28,'sand-8'],
 ['Lanches','X-vegetariano','Pão, ovo, mussarela, batata palha, tomate e alface.',26,'sand-9'],
 ['Lanches','X-Egg','Pão, hambúrguer artesanal, ovo, presunto, mussarela, tomate e alface.',28,'sand-10'],
 ['Lanches','X-hambúrguer','Pão, hambúrguer artesanal, presunto e mussarela.',22,'sand-11'],
 ['Lanches','X-hambúrguer com salsicha','Pão, hambúrguer artesanal, salsicha, presunto e mussarela.',24,'sand-12'],
 ['Lanches','X-tudo','Pão, hambúrguer artesanal, 2 salsichas, bacon, frango, calabresa, ovo, presunto, mussarela, tomate e alface.',38,'sand-13'],
 ['Lanches','X-Saborella','Pão, hambúrguer artesanal, bacon, frango, ovo, duas salsichas, calabresa, carne, cebola, presunto, mussarela, tomate e alface.',40,'sand-14'],
 ['Porções','Batata simples','Porção de batata frita — 300 g.',26,'portion-0'],
 ['Porções','Batata completa','Porção de batata completa — 700 g.',37,'portion-1'],
 ['Porções','Calabresa com cebola','Porção de calabresa com cebola — 500 g.',35,'portion-2'],
 ['Porções','Alcatra com cebola','Porção de alcatra com cebola — 500 g.',48,'portion-3'],
 ['Porções','Posta de peixe','Porção de posta de peixe — 500 g.',40,'portion-4'],
 ['Porções','Filé de peixe','Porção de filé de peixe — 500 g.',50,'portion-5'],
 ['Porções','Porção de frios','Consulte a disponibilidade e o valor.',null,'portion-6'],
 ['Adicionais','Batata palha','Adicional para seu lanche.',2,'portion-7'],
 ['Adicionais','Salsicha','Adicional para seu lanche.',2,'portion-8'],
 ['Adicionais','Cheddar','Adicional para seu lanche.',4,'extra-cheddar'],
 ['Adicionais','Catupiry','Adicional para seu lanche.',4,'extra-catupiry'],
 ['Bebidas','Refrigerante lata','Escolha o sabor.',6,'','Refrigerantes'],
 ['Bebidas','Coca-Cola KS','Garrafa KS.',5,'','Refrigerantes'],
 ['Bebidas','Coca, Fanta ou Sprite 220 ml','Escolha o sabor.',3.5,'','Refrigerantes'],
 ['Bebidas','Refrigerante 1 L','Coca-Cola.',10,'','Refrigerantes'],
 ['Bebidas','Refrigerante 600 ml','Escolha o sabor.',6,'','Refrigerantes'],
 ['Bebidas','Refrigerante 2 L','Escolha o sabor.',15,'','Refrigerantes'],
 ['Bebidas','Refrigerante Rio Branco 2 L','Garrafa de 2 litros.',10,'','Refrigerantes'],
 ['Bebidas','Conti 269 ml','Lata.',3,'','Cervejas em lata'],
 ['Bebidas','Brahma 269 ml','Lata.',4,'','Cervejas em lata'],
 ['Bebidas','Skol 269 ml','Lata.',4,'','Cervejas em lata'],
 ['Bebidas','Original 269 ml','Lata.',4.5,'','Cervejas em lata'],
 ['Bebidas','Brahma 0','Sem álcool.',4,'','Cervejas em lata'],
 ['Bebidas','Amstel 350 ml','Lata.',5.5,'','Cervejas em lata'],
 ['Bebidas','Conti 300 ml','Garrafa.',3.5,'','Cervejas 300 ml'],
 ['Bebidas','Brahma 300 ml','Garrafa.',4,'','Cervejas 300 ml'],
 ['Bebidas','Skol 300 ml','Garrafa.',4,'','Cervejas 300 ml'],
 ['Bebidas','Original 300 ml','Garrafa.',4.5,'','Cervejas 300 ml'],
 ['Bebidas','Antarctica 300 ml','Garrafa.',4,'','Cervejas 300 ml'],
 ['Bebidas','Heineken Long Neck','Garrafa long neck.',10,'','Long neck'],
 ['Bebidas','Skol 600 ml','Garrafa.',9,'','Cervejas 600 ml'],
 ['Bebidas','Brahma 600 ml','Garrafa.',9,'','Cervejas 600 ml'],
 ['Bebidas','Antarctica 600 ml','Garrafa.',9,'','Cervejas 600 ml'],
 ['Bebidas','Original 600 ml','Garrafa.',11,'','Cervejas 600 ml'],
 ['Bebidas','Bally','Energético.',10,'','Energéticos'],
 ['Bebidas','Monster','Energético.',10,'','Energéticos'],
 ['Bebidas','Red Bull','Energético.',13,'','Energéticos'],
 ['Bebidas','Red Horse 2 L','Energético de 2 litros.',15,'','Energéticos'],
 ['Bebidas','Água com gás','Água mineral.',3.5,'','Águas'],
 ['Bebidas','Água sem gás','Água mineral.',3.5,'','Águas'],
 ['Bebidas','Água Limoneto','Água saborizada.',5,'','Águas'],
 ['Bebidas','Suco de laranja 400 ml','Suco natural.',10,'','Sucos naturais'],
 ['Bebidas','Suco de maracujá','Polpa com água ou leite.',10,'','Sucos naturais'],
 ['Bebidas','Suco de abacaxi','Polpa com água ou leite.',10,'','Sucos naturais'],
 ['Bebidas','Suco de abacaxi com hortelã','Polpa com água ou leite.',10,'','Sucos naturais'],
 ['Bebidas','Suco de frutas vermelhas','Polpa com água ou leite.',10,'','Sucos naturais'],
 ['Bebidas','Suco de uva','Polpa com água ou leite.',10,'','Sucos naturais'],
 ['Bebidas','Suco de acerola','Polpa com água ou leite.',10,'','Sucos naturais'],
 ['Sorvetes','Picolé de frutas','Escolha o sabor.',1.5,'','Picolés'],
 ['Sorvetes','Picolé de leite','Escolha o sabor.',1.5,'','Picolés'],
 ['Sorvetes','Picolé Skimo','Picolé Skimo.',5,'','Picolés'],
 ['Sorvetes','Moreninha','Escolha o sabor.',6,'','Picolés'],
 ['Sorvetes','Milkshake 300 ml','Escolha o sabor.',11,'','Milkshakes'],
 ['Sorvetes','Milkshake 500 ml','Escolha o sabor.',16,'','Milkshakes'],
 ['Sorvetes','Casquinha 1 sabor','Uma bola de sorvete.',4.5,'','Casquinhas e copos'],
 ['Sorvetes','Casquinha 2 sabores','Duas bolas de sorvete.',7,'','Casquinhas e copos'],
 ['Sorvetes','Copo 1 sabor','Sorvete no copo.',4.5,'','Casquinhas e copos'],
 ['Sorvetes','Copo 2 sabores','Sorvete no copo.',7,'','Casquinhas e copos'],
 ['Sorvetes','Copo 3 sabores','Sorvete no copo.',9,'','Casquinhas e copos'],
 ['Sorvetes','Copo 4 sabores','Sorvete no copo.',11,'','Casquinhas e copos'],
 ['Sorvetes','Pote 1 litro','Sorvete em pote.',28,'','Potes'],
 ['Sorvetes','Pote 2 litros','Sorvete em pote.',45,'','Potes'],
 ['Sorvetes','Pote 5 litros','Sorvete em pote.',65,'','Potes'],
 ['Sorvetes','Pote 10 litros','Sorvete em pote.',115,'','Potes'],
 ['Sorvetes','Cestinha de 2 sabores','Sorvete na cestinha.',9,'','Cestinhas e sundaes'],
 ['Sorvetes','Cestinha de 3 sabores','Sorvete na cestinha.',12,'','Cestinhas e sundaes'],
 ['Sorvetes','Sundae de 2 sabores','Sorvete sundae.',9,'','Cestinhas e sundaes'],
 ['Sorvetes','Sundae de 3 bolas','Sorvete sundae.',12,'','Cestinhas e sundaes'],
 ['Sorvetes','Vaca preta','Especial da Saborella.',14,'','Especiais']
];
const drinkPhotos=['drink-0','drink-1','drink-2','drink-3','drink-4','drink-5','drink-6','drink-7','drink-8','drink-9','drink-10','drink-14','drink-12','drink-7','drink-8','drink-9','drink-10','drink-11','drink-13','drink-9','drink-8','drink-11','drink-10','other-0','other-1','other-2','other-3','drink-15','other-4','other-5','other-6','other-8','other-8','other-8','other-7','other-7','other-7'];
const icePhotos=['ice-0','ice-1','ice-2','ice-3','ice-4','ice-5','ice-6','ice-7','ice-8','ice-9','ice-10','ice-11','ice-12','ice-13','ice-14','ice-14','ice-15','ice-15','extra-2','extra-2','extra-3'];
const items=menuRows.map((r,i)=>({id:101+i,cat:r[0],name:r[1],desc:r[2],price:r[3],photo:r[4]||(r[0]==='Bebidas'?drinkPhotos[i-26]:icePhotos[i-63]),group:r[5]||''}));
const iceFlavors=["Leite condensado","Sensação","Brigadeiro","Nata","Milho","Laka","Amendoim","Pistache","Chiclete","Prestígio","Ninho trufado","Mamão","Ferrero","Kit Kit","Petit gateau","Morango trufado zero","Paçoquinha","Castanha","Cocada cremosa","Romeu e Julieta","Passas ao rum","Chocomenta","Torta de limão","Torta alemã","Flocos","Banoffe","Ovomaltine","Favo de mel","Ouro branco","Pudim","Açaí","Abacaxi","Alfajor","Negresco","Iogurte com amarena","Cupuaçu","Abacate (italiana)","Baunilha (italiana)","Açaí (italiana)"];
const isShake=p=>p.cat==='Sorvetes'&&/^Milkshake (300|500) ml$/.test(p.name);
const flavorLimit=p=>isShake(p)?(p.name.includes('300')?2:3):p.cat==='Sorvetes'?({"Pote 1 litro":9,"Pote 2 litros":18,"Pote 5 litros":48,"Pote 10 litros":90,"Vaca preta":2})[p.name]||Number(p.name.match(/\b([1-4])\s+(?:sabores?|bolas?)\b/i)?.[1]||0):0;
const toppings=['Chocolate','Morango','Leite condensado','Abacaxi','Maracujá','Kiwi','Limão','Menta','Groselha','Pistache','Caramelo','Uva','Sem cobertura'];
const shakeExtras=['Ovomaltine','Floco de Arroz'];
let pendingIce=null;
function iceStep(title,options,attribute){const {id,f}=pendingIce;const p=items.find(x=>x.id===id);$('productDetail').innerHTML='<div class="detail custom-detail"><h3>'+title+'</h3><p>'+p.name+' · '+f.map(i=>iceFlavors[i]).join(', ')+'</p><div class="extras-panel" style="max-height:55vh;overflow:auto;display:grid;gap:8px">'+options.map((t,i)=>'<button type="button" class="btn full" data-'+attribute+'="'+i+'">'+t.toUpperCase()+'</button>').join('')+'</div></div>';$('productDetail').querySelector('button').focus()}
function nextIce(p,f){pendingIce={id:p.id,f,extra:null};if(isShake(p))iceStep('Qual acompanhamento?',shakeExtras,'shake-extra');else iceStep('Qual cobertura?',toppings,'topping')}
const chosenFlavors=()=>Array.from(document.querySelectorAll('[data-flavor-qty]')).flatMap(x=>Array(Number(x.textContent)).fill(Number(x.dataset.flavorQty)));
function flavorPanel(p){const n=flavorLimit(p);return '<div class="extras-panel"><h4>Escolha '+n+' '+(n===1?'bola':'bolas')+'</h4><p id="flavorCount" role="status">0 de '+n+' selecionados</p><div style="max-height:36vh;overflow:auto;overscroll-behavior:contain">'+iceFlavors.map((x,i)=>'<div class="extra-option"><span style="flex:1">'+x+'</span><button type="button" data-flavor-minus="'+i+'" aria-label="Retirar '+x+'">−</button><b data-flavor-qty="'+i+'">0</b><button type="button" data-flavor-plus="'+i+'" aria-label="Adicionar '+x+'">+</button></div>').join('')+'</div></div><button class="btn full" data-confirm="'+p.id+'" id="confirmIce" disabled>Escolher cobertura / continuar</button>'}
let active='Lanches',basket={};
try{basket=JSON.parse(localStorage.getItem('saborella-cart-v2')||'{}')||{}}catch{}
items.push(...[{"id":901,"name":"Açaí 300 ml","price":15,"cat":"Açaí","photo":"acai-photo","desc":"Escolha seus acompanhamentos."},{"id":902,"name":"Açaí 400 ml","price":18,"cat":"Açaí","photo":"acai-photo","desc":"Escolha seus acompanhamentos."},{"id":903,"name":"Açaí 500 ml","price":20,"cat":"Açaí","photo":"acai-photo","desc":"Escolha seus acompanhamentos."}]);
const acaiExtras=[{"id":911,"name":"Paçoca","price":3},{"id":912,"name":"Leite em pó","price":3},{"id":913,"name":"Granola","price":4},{"id":914,"name":"Morango","price":4},{"id":915,"name":"Nutella","price":5},{"id":916,"name":"Brigadeiro","price":2},{"id":917,"name":"Beijinho","price":2},{"id":918,"name":"Ovomaltine","price":4}];
const variantFlavors={"164":["Limão","Abacaxi","Groselha","Tangerina","Melancia","Acerola","Pinta língua azul","Pinta língua verde","Açaí","Laranja","Uva","Graviola"],"165":["Morango","Chocolate","Maracujá","Leite condensado","Milho","Mamão","Melão","Manga","Abacate","Abacaxi ao vinho","Passas ao rum","Flocos","Mini saia"],"167":["Chocolate branco","Chocolate","Morango","Leite condensado","Nata","Prestígio"]};
items.push(...[{"id":904,"cat":"Drink de Verão","name":"Vodca com Maracujá","desc":"Drink de verão • 350 ml","photo":"drink","group":"Vodca","price":null},{"id":905,"cat":"Drink de Verão","name":"Vodca com Frutas vermelhas","desc":"Drink de verão • 350 ml","photo":"drink","group":"Vodca","price":null},{"id":906,"cat":"Drink de Verão","name":"Vodca com Limão","desc":"Drink de verão • 350 ml","photo":"drink","group":"Vodca","price":null},{"id":907,"cat":"Drink de Verão","name":"Campari com gelo sabor maracujá","desc":"Drink de verão • 350 ml","photo":"drink","group":"Campari","price":null},{"id":908,"cat":"Drink de Verão","name":"Campari com gelo sabor melancia","desc":"Drink de verão • 350 ml","photo":"drink","group":"Campari","price":null},{"id":909,"cat":"Drink de Verão","name":"Campari com gelo sabor morango","desc":"Drink de verão • 350 ml","photo":"drink","group":"Campari","price":null},{"id":910,"cat":"Drink de Verão","name":"Campari com gelo sabor coco","desc":"Drink de verão • 350 ml","photo":"drink","group":"Campari","price":null},{"id":911,"cat":"Drink de Verão","name":"Campari com gelo sabor maçã verde","desc":"Drink de verão • 350 ml","photo":"drink","group":"Campari","price":null},{"id":912,"cat":"Drink de Verão","name":"Campari com gelo sabor laranja","desc":"Drink de verão • 350 ml","photo":"drink","group":"Campari","price":null}]);
const optionsFor=p=>p.cat==='Açaí'?acaiExtras:extras;
const extras=items.filter(p=>p.cat==='Adicionais');
for(const p of extras)delete basket[p.id];
const $=id=>document.getElementById(id);
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function draw(){
 $('categories').innerHTML=categories.map(c=>`<button class="category ${c.name===active?'active':''}" data-category="${c.name}"><span class="circle ${c.name==='Todos'?'all-circle':'food '+c.className}">${c.name==='Todos'?'S':''}</span>${c.name}</button>`).join('');
 const list=items.filter(p=>p.cat===active);
 $('heading').textContent=active;
 $('count').textContent=list.length+' produtos';
 if(active==='Açaí'){
  $('count').textContent='3 tamanhos';
  $('grid').innerHTML=`<article style="grid-column:1/-1;overflow:hidden;border-radius:16px;background:#faf8ef"><img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Acai_bowl_-_A%C3%A7a%C3%AD_na_tigela.jpg" alt="Açaí cremoso servido com granola e banana" style="display:block;width:100%;height:clamp(155px,28vw,260px);object-fit:cover"><div style="padding:16px"><h3>Escolha o tamanho do seu açaí</h3><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0">${list.map(p=>`<button type="button" class="btn" style="padding:12px 4px;min-width:0;background:#15503a;color:white" data-detail="${p.id}"><strong style="display:block">${p.name.replace('Açaí ','')}</strong>${money(p.price)}</button>`).join('')}</div><small style="grid-column:1/-1">Foto ilustrativa: <a href="https://commons.wikimedia.org/wiki/File:Acai_bowl_-_A%C3%A7a%C3%AD_na_tigela.jpg">chahayes</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></small></div></article>`;
  update();return;
 }
 const card=p=>`<article class="product ${p.photo?'':'compact-product'}">${p.photo?`<button data-detail="${p.id}" class="product-photo food ${p.photo}" aria-label="Ampliar foto de ${p.name}"></button>`:''}<div class="product-body"><h3>${p.name}</h3><p>${p.desc}</p><strong class="price">${p.price===null?'Sob consulta':money(p.price)}</strong>${p.price===null?`<a class="card-add consult" href="${contact(p.name)}" target="_blank" rel="noopener">Consultar valor</a>`:`<button class="card-add" data-add="${p.id}">+ Adicionar</button>`}</div></article>`;
 const groups=[...new Set(list.map(p=>p.group))];
 $('grid').innerHTML=groups.map(group=>`${group?`<h3 class="menu-group-title">${group}</h3>`:''}${list.filter(p=>p.group===group).map(card).join('')}`).join('')||'<p>Nenhum produto encontrado.</p>';

 update();
}
const contact=name=>`https://wa.me/5544997733199?text=${encodeURIComponent('Olá! Gostaria de consultar o valor de '+name+'.')}`;
function cartLines(){return Object.entries(basket).map(([key,qty])=>{const [id,tail='']=key.split(':');const p=items.find(x=>x.id===Number(id)&&x.cat!=='Adicionais'&&x.price!==null);if(!p||!(qty>0))return null;const flavorIds=tail.startsWith('f')?tail.slice(1).split('~')[0].split(',').map(Number):[];const flavors=tail.startsWith('v')?[variantFlavors[p.id]?.[Number(tail.slice(1))]].filter(Boolean):flavorIds.map(n=>iceFlavors[n]).filter(Boolean);const add=tail.startsWith('f')?[]:tail.split(',').map(Number).map(n=>optionsFor(p).find(x=>x.id===n)).filter(Boolean);const parts=tail.split('~');const topping=parts.length>1?toppings[Number(parts[1])]:null;const shakeExtra=parts.length>2?shakeExtras[Number(parts[2])]:null;return {key,qty,p,add,flavors,topping,shakeExtra,unit:p.price+add.reduce((s,x)=>s+x.price,0)}}).filter(Boolean)}
function change(key,n){key=String(key);const p=items.find(x=>x.id===Number(key.split(':')[0])&&x.cat!=='Adicionais'&&x.price!==null);if(!p)return;basket[key]=Math.max(0,(basket[key]||0)+n);if(!basket[key])delete basket[key];try{localStorage.setItem('saborella-cart-v2',JSON.stringify(basket))}catch{};update()}
function update(){const lines=cartLines();const count=lines.reduce((s,l)=>s+l.qty,0),sum=lines.reduce((s,l)=>s+l.unit*l.qty,0);$('quantity').textContent='('+count+')';$('total').textContent=money(sum);$('sum').textContent='Total: '+money(sum);$('lines').innerHTML=lines.map(l=>`<div class="line"><div><b>${l.p.name}</b>${l.flavors.length?`<small class="cart-extras">Sabores: ${l.flavors.join(', ')}</small>`:''}${l.shakeExtra?`<small class="cart-extras">Acompanhamento: ${l.shakeExtra}</small>`:''}${l.topping?`<small class="cart-extras">Cobertura: ${l.topping}</small>`:''}${l.add.length?`<small class="cart-extras">+ ${l.add.map(x=>x.name).join(', ')}</small>`:''}<br>${money(l.unit*l.qty)}</div><div class="qty"><button data-line="${l.key}" data-delta="-1" aria-label="Remover uma unidade">−</button> ${l.qty} <button data-line="${l.key}" data-delta="1" aria-label="Adicionar uma unidade">+</button></div></div>`).join('')||'<p>Sua sacola está vazia.</p>'}
function showCart(){$('tableNumber').value='';checkoutFields();const p=cfSab.get();if(p){$('customer').value=p.name;$('checkoutPhone').value=p.phone||'';for(const n of ['street','number','district','city','reference','complement'])$(n).value=p[n]||'';$('noNumber').checked=p.noNumber;checkoutFields()}update();$('cart').showModal()}
function showDetail(id){const p=items.find(p=>p.id===id);if(!p)return;pendingIce=null;if(variantFlavors[p.id]&&p.price!==null){$('productDetail').innerHTML='<div class="detail custom-detail"><h3>'+p.name+'</h3><strong class="price">'+money(p.price)+'</strong><h4>Escolha o sabor</h4><div class="extras-panel" style="max-height:55vh;overflow:auto;display:grid;gap:8px">'+variantFlavors[p.id].map((name,i)=>'<button type="button" class="btn full" data-variant="'+p.id+':v'+i+'">'+name+'</button>').join('')+'</div></div>';if(!$('productDialog').open)$('productDialog').showModal();return}const customize=['Lanches','Açaí'].includes(p.cat);const ice=flavorLimit(p);$('productDetail').innerHTML=`<div class="detail ${customize||ice?'custom-detail':''}"><div class="large-photo food ${p.photo}" role="img" aria-label="${p.name}"></div><h3>${p.name}</h3><p>${p.desc}</p><strong class="price">${p.price===null?'Sob consulta':money(p.price)}</strong>${ice?flavorPanel(p):customize?`<div class="extras-panel"><h4>${p.cat==='Açaí'?'Acompanhamentos':'Quer deixar seu lanche ainda melhor?'}</h4><p>Adicionais opcionais. Escolha os que desejar.</p>${optionsFor(p).map(x=>`<label class="extra-option"><input type="checkbox" name="lancheExtra" value="${x.id}"><span>${x.name}</span><b>+ ${money(x.price)}</b></label>`).join('')}</div><button class="btn full" data-confirm="${p.id}" id="confirmLanche">Adicionar à sacola · ${money(p.price)}</button>`:p.price===null?`<a class="btn full" href="${contact(p.name)}" target="_blank" rel="noopener" style="margin-top:15px">Consultar valor</a>`:`<button class="btn full" data-confirm="${p.id}" style="margin-top:15px">Adicionar à sacola</button>`}</div>`;if(!$('productDialog').open)$('productDialog').showModal()}
const chosenExtras=()=>Array.from(document.querySelectorAll('input[name="lancheExtra"]:checked')).map(x=>Number(x.value)).sort((a,b)=>a-b);
$('productDetail').addEventListener('change',()=>{const iceBtn=$('confirmIce');if(iceBtn){const p=items.find(x=>x.id===Number(iceBtn.dataset.confirm));const limit=flavorLimit(p),n=chosenFlavors().length;for(const box of document.querySelectorAll('input[name="iceFlavor"]'))box.disabled=!box.checked&&n>=limit;$('flavorCount').textContent=n+' de '+limit+' selecionados';iceBtn.disabled=n!==limit;if(n===limit)nextIce(p,chosenFlavors());return}const btn=$('confirmLanche');if(!btn)return;const p=items.find(x=>x.id===Number(btn.dataset.confirm));btn.textContent='Adicionar à sacola · '+money(p.price+chosenExtras().reduce((s,id)=>s+(optionsFor(p).find(x=>x.id===id)?.price||0),0))});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.variant){change(b.dataset.variant,1);$('productDialog').close();return}if(b.dataset.flavorPlus!==undefined||b.dataset.flavorMinus!==undefined){const btn=$('confirmIce'),p=items.find(x=>x.id===Number(btn.dataset.confirm)),limit=flavorLimit(p),idx=b.dataset.flavorPlus??b.dataset.flavorMinus,qty=document.querySelector('[data-flavor-qty="'+idx+'"]'),delta=b.dataset.flavorPlus!==undefined?1:-1,current=Number(qty.textContent);if(delta>0&&chosenFlavors().length>=limit||current+delta<0)return;qty.textContent=current+delta;const f=chosenFlavors();$('flavorCount').textContent=f.length+' de '+limit+' bolas selecionadas';btn.disabled=f.length!==limit;if(f.length===limit)nextIce(p,f);return}if(b.dataset.shakeExtra!==undefined){const i=Number(b.dataset.shakeExtra);if(pendingIce&&Number.isInteger(i)&&i>=0&&i<shakeExtras.length){pendingIce.extra=i;iceStep('Qual cobertura?',toppings,'topping')}return}if(b.dataset.topping!==undefined){const i=Number(b.dataset.topping);if(pendingIce&&Number.isInteger(i)&&i>=0&&i<toppings.length){const {id,f,extra}=pendingIce;pendingIce=null;change(id+':f'+f.join(',')+'~'+i+(extra===null?'':'~'+extra),1);$('productDialog').close()}return}if(b.dataset.category){active=b.dataset.category;draw()}if(b.dataset.add){const p=items.find(x=>x.id===Number(b.dataset.add));if(p&&(['Lanches','Açaí'].includes(p.cat)||flavorLimit(p)||variantFlavors[p.id]))showDetail(p.id);else if(p)change(p.id,1)}if(b.dataset.confirm){const p=items.find(x=>x.id===Number(b.dataset.confirm));if(p){const limit=flavorLimit(p);const f=limit?chosenFlavors():[];if(limit){if(f.length===limit)nextIce(p,f);return}const add=['Lanches','Açaí'].includes(p.cat)?chosenExtras():[];change(String(p.id)+(limit?':f'+f.join(','):add.length?':'+add.join(','):''),1);$('productDialog').close()}}if(b.dataset.line)change(b.dataset.line,Number(b.dataset.delta));if(b.dataset.detail)showDetail(+b.dataset.detail);if(b.dataset.close)$(b.dataset.close).close()});
$('dockCart').onclick=showCart;
const selected=name=>document.querySelector(`input[name="${name}"]:checked`)?.value||'';
const field=id=>$(id).value.trim();
function checkoutFields(){const mode=selected('mode'),local=mode==='Local',payment=local?'':selected('payment');$('paymentSection').hidden=local;$('tableNumber').required=local;$('tableNumber').disabled=!local;$('finish').textContent='ENVIAR PEDIDO';$('addressFields').hidden=mode!=='Delivery';$('checkoutPhone').required=mode==='Delivery';$('checkoutPhone').disabled=mode!=='Delivery';$('localInfo').hidden=mode!=='Local';$('number').disabled=$('noNumber').checked;$('referenceBlock').hidden=!$('noNumber').checked;$('pixInfo').hidden=payment!=='Pix';$('cashInfo').hidden=payment!=='Dinheiro';$('cardInfo').hidden=payment!=='Cartão';$('changeFields').hidden=selected('change')!=='Sim';}
$('cart').addEventListener('change',e=>{checkoutFields();if(selected('mode')==='Delivery'&&selected('payment')==='Pix'&&(e.target.name==='payment'||e.target.name==='mode'))$('openPix').click()});
$('openPix').onclick=()=>{if(!$('pixDialog').open){$('pixCopyStatus').textContent='';$('pixSendOrder').hidden=true;$('pixOrderStatus').textContent='';$('pixDialog').showModal()}};
$('copyPix').onclick=async()=>{try{await navigator.clipboard.writeText($('pixKey').value);$('pixCopyStatus').textContent='Chave copiada!'}catch{$('pixKey').select();$('pixCopyStatus').textContent='Selecione e copie a chave acima.'}$('pixSendOrder').hidden=false};
let orderAttempt=null;
$('finish').onclick=async()=>{const viaPix=$('pixDialog').open,status=viaPix?$('pixOrderStatus'):$('status'),mode=selected('mode'),local=mode==='Local',payment=local?'':selected('payment'),lines=cartLines();if(!lines.length){status.textContent='Adicione produtos à sacola.';return}if(field('customer').split(/\s+/).filter(Boolean).length<2){status.textContent='Informe seu nome completo (nome e sobrenome).';$('customer').focus();$('customer').reportValidity();return}if(!mode){status.textContent='Escolha DELIVERY ou LOCAL.';return}if(mode==='Delivery'&&!cfPhone(field('checkoutPhone'))){status.textContent='Informe um WhatsApp válido com DDD.';$('checkoutPhone').focus();return}if(mode==='Delivery'&&(!field('street')||!field('district')||!field('city')||($('noNumber').checked?!field('reference'):!field('number')))){status.textContent='Preencha todos os campos obrigatórios do endereço.';return}if(local&&!/^[1-9][0-9]{0,3}$/.test(field('tableNumber'))){status.textContent='Informe o número da mesa.';$('tableNumber').focus();return}if(!local&&!payment){status.textContent='Escolha uma forma de pagamento.';return}const total=lines.reduce((s,l)=>s+l.qty*l.unit,0);if(payment==='Dinheiro'&&selected('change')==='Sim'&&(!field('changeAmount')||Number(field('changeAmount'))<total)){status.textContent='Informe um valor de troco igual ou superior ao total.';return}if(mode==='Delivery'){const p={name:field('customer'),phone:cfPhone(field('checkoutPhone')),noNumber:$('noNumber').checked};for(const n of ['street','number','district','city','reference','complement'])p[n]=field(n);if(p.noNumber)p.number='';try{cfSab.save(p)}catch{status.textContent='Não foi possível salvar o cadastro neste navegador. O pedido poderá ser enviado.'}}const input={mode:local?'table':'delivery',name:field('customer'),phone:local?'':cfPhone(field('checkoutPhone')),table:local?field('tableNumber'):'',street:field('street'),number:field('number'),district:field('district'),city:field('city'),reference:field('reference'),complement:field('complement'),noNumber:$('noNumber').checked,payment:local?'pending':payment==='Pix'?'pix':payment==='Dinheiro'?'cash':selected('cardType')==='Crédito'?'credit':'debit',needsChange:!local&&payment==='Dinheiro'&&selected('change')==='Sim',changeCents:Math.round(Number(field('changeAmount')||0)*100),items:lines.map(l=>({key:l.key,quantity:l.qty}))};
const payload=JSON.stringify(input);if(!orderAttempt||orderAttempt.payload!==payload)orderAttempt={payload,key:crypto.randomUUID()};const button=$('finish');if(button.disabled)return;button.disabled=true;$('pixSendOrder').disabled=true;status.textContent='Enviando pedido à Saborella…';try{const response=await fetch('https://saborella-cardapio.chalkypanda27.chatgpt.site/api/customer-order',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':orderAttempt.key},body:payload});const result=await response.json();if(!response.ok||!result.id)throw Error(result.error||'Não foi possível enviar o pedido.');orderAttempt=null;basket={};try{localStorage.setItem('saborella-cart-v2','{}')}catch{}update();if(viaPix)$('pixSendOrder').hidden=true;status.textContent='Pedido recebido pela Saborella! Nº '+result.id.slice(0,8).toUpperCase();}catch(e){status.textContent=e.message==='Failed to fetch'?'Falha de conexão. Tente novamente. Seu pedido não será duplicado.':e.message}finally{button.disabled=false;$('pixSendOrder').disabled=false}};
$('pixSendOrder').onclick=()=>{if(selected('mode')==='Delivery'&&selected('payment')==='Pix'&&!$('finish').disabled)$('finish').click()};
let deferred;
const installButton=$('install');
const installed=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const refreshInstall=()=>{installButton.hidden=installed()};
refreshInstall();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;refreshInstall()});
window.addEventListener('appinstalled',()=>{deferred=null;installButton.hidden=true});
installButton.onclick=async()=>{if(deferred){try{await deferred.prompt();await deferred.userChoice;deferred=null;refreshInstall();return}catch{deferred=null}}const ios=/iPad|iPhone|iPod/i.test(navigator.userAgent)||(/Mac/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1);$('installInstructions').textContent=ios?'No Safari, toque no botão Compartilhar e depois em Adicionar à Tela de Início. Se estiver em outro navegador, abra o cardápio no Safari.':'Abra este cardápio no Chrome ou Edge, toque no menu do navegador (⋮) e selecione Instalar aplicativo ou Adicionar à tela inicial. Se essa opção não aparecer, abra o link diretamente no navegador do celular.';$('installDialog').showModal()};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
draw();



function cfPhone(v){let n=String(v||'').replace(/\D/g,'');if(n.length===12||n.length===13){if(!n.startsWith('55'))return '';n=n.slice(2)}return /^[1-9][0-9][0-9]{8,9}$/.test(n)?n:''}
function installClickFoodProfile({key,read,save,remove,apply,header='.head-actions',city='',fixedCity=false,allowPickup=false}) {
  const get=()=>{try{return read?read():JSON.parse(localStorage.getItem(key)||'null')}catch{return null}};
  const put=p=>save?save(p):localStorage.setItem(key,JSON.stringify(p));
  const del=()=>remove?remove():localStorage.removeItem(key);
  const host=document.querySelector(header);if(!host||document.querySelector('#cf-profile-button'))return;
  const style=document.createElement('style');style.textContent=`.cf-profile-button{appearance:none;padding:8px 12px;border:1px solid currentColor;border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap}.cf-profile-dialog{box-sizing:border-box;width:min(94vw,500px);max-height:90dvh;overflow:auto;border:1px solid #b98d58;border-radius:18px;padding:20px;background:#211d19;color:#fff7eb;font:16px system-ui,sans-serif}.cf-profile-dialog::backdrop{background:#0009}.cf-profile-dialog h2{margin:0 0 8px;color:inherit;font-size:23px}.cf-profile-dialog label{font-size:14px;display:grid;gap:5px;margin:10px 0;color:inherit}.cf-profile-dialog input:not([type=checkbox]){width:100%;min-width:0;padding:10px;border:1px solid #756554;border-radius:8px;background:#141211;color:#fff;font:inherit;box-sizing:border-box}.cf-profile-dialog .cf-check{display:flex;align-items:center;gap:8px}.cf-profile-dialog .cf-row{display:grid;grid-template-columns:2fr 1fr;gap:8px}.cf-profile-dialog .cf-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}.cf-profile-dialog button{padding:10px 14px;border:0;border-radius:9px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;background:#e9b775;color:#21170c}.cf-profile-dialog button.cf-secondary{background:#433a33;color:#fff}.cf-profile-dialog button[hidden]{display:none}.cf-profile-dialog p{font-size:13px;line-height:1.45;color:#d9c9b7}.cf-profile-dialog .cf-head{display:flex;justify-content:space-between;align-items:start;gap:8px}@media(max-width:600px){.cf-profile-button{font-size:11px;padding:6px 8px}}`;document.head.append(style);
  const b=document.createElement('button');b.id='cf-profile-button';b.className='cf-profile-button';b.type='button';host.append(b);
  const d=document.createElement('dialog');d.className='cf-profile-dialog';d.id='cf-profile-dialog';d.innerHTML=`<form><div class="cf-head"><h2>Meu cadastro</h2><button type="button" class="cf-secondary" data-close-profile>Fechar</button></div><p>Salvo somente neste navegador, sem login. O cadastro não é compartilhado com outros estabelecimentos. Os dados de entrega são usados quando você faz um pedido.</p><label>Nome completo<input name="name" required maxlength="100" autocomplete="name"></label><label>WhatsApp (obrigatório)<input name="phone" required type="tel" maxlength="30" autocomplete="tel"></label><label>Cidade<input name="city" required maxlength="80" autocomplete="address-level2"></label><div data-home-address><div class="cf-row"><label>Rua<input name="street" maxlength="120" autocomplete="address-line1"></label><label>Número<input name="number" maxlength="20"></label></div><label class="cf-check"><input type="checkbox" name="noNumber"> Sem número (S/N)</label><label>Bairro<input name="district" maxlength="80"></label><label>Complemento (opcional)<input name="complement" maxlength="100" autocomplete="address-line2"></label><label>Ponto de referência<input name="reference" maxlength="150"></label></div><div class="cf-actions"><button type="submit">Salvar cadastro</button><button type="button" class="cf-secondary" data-delete-profile>Apagar cadastro</button></div><p role="status" data-profile-status></p></form>`;document.body.append(d);
  const f=d.querySelector('form'),e=f.elements,field=n=>e.namedItem(n),status=d.querySelector('[data-profile-status]'),deleteBtn=d.querySelector('[data-delete-profile]');
  const update=()=>{const home=!allowPickup||field('city').value.trim().toLocaleLowerCase('pt-BR')===city.toLocaleLowerCase('pt-BR');d.querySelector('[data-home-address]').hidden=!home;field('street').required=home;field('district').required=home;field('number').disabled=!home||field('noNumber').checked;field('number').required=home&&!field('noNumber').checked;field('reference').required=home&&field('noNumber').checked};
  const refresh=()=>{b.textContent=get()?.name?'👤 Meu cadastro ✓':'👤 Meu cadastro'};refresh();
  b.onclick=()=>{const p=get()||{};f.reset();for(const n of ['name','phone','city','street','number','district','complement','reference'])field(n).value=p[n]|| (n==='city'?city:'');field('city').readOnly=fixedCity;field('noNumber').checked=!!p.noNumber;deleteBtn.hidden=!p.name;status.textContent='';update();d.showModal()};
  field('city').addEventListener('input',update);field('noNumber').addEventListener('change',update);d.querySelector('[data-close-profile]').onclick=()=>d.close();
  f.onsubmit=ev=>{ev.preventDefault();update();const p={};for(const n of ['name','phone','city','street','number','district','complement','reference'])p[n]=field(n).value.trim();if(!cfPhone(p.phone)){status.textContent='Informe um WhatsApp válido com DDD.';field('phone').focus();return}p.phone=cfPhone(p.phone);p.noNumber=field('noNumber').checked;if(p.noNumber)p.number='';for(const n of ['name','city','street','district','number','reference'])if(field(n).required&&!p[n]){status.textContent='Preencha os campos obrigatórios.';field(n).focus();return}try{put(p);apply?.(p);refresh();d.close()}catch{status.textContent='Não foi possível salvar neste navegador.'}};
  deleteBtn.onclick=()=>{if(!confirm('Apagar os dados salvos neste aparelho?'))return;try{del();apply?.(null);refresh();d.close()}catch{status.textContent='Não foi possível apagar o cadastro.'}};
  return {get,refresh,save:p=>{put(p);refresh()},open:()=>b.click()};
}



const cfSab=installClickFoodProfile({header:'.head-actions',key:'saborella-customer-profile-v1',city:'Campina da Lagoa',apply:p=>{if(!p){$('customer').value='';$('checkoutPhone').value='';for(const n of ['street','number','district','reference','complement'])$(n).value='';$('city').value='Campina da Lagoa';$('noNumber').checked=false;checkoutFields();return}$('customer').value=p.name;$('checkoutPhone').value=p.phone||'';for(const n of ['street','number','district','city','reference','complement'])$(n).value=p[n]||'';$('noNumber').checked=p.noNumber;checkoutFields()}});
