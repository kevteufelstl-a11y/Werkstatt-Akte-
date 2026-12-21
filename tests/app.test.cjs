// Oberflächentest (jsdom, nachgebauter Gerätespeicher und Kamera). Aufruf: node tests/app.test.cjs
const {JSDOM}=require('jsdom');const fs=require('fs');const path=require('path');const FIDB=require('fake-indexeddb');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(root+'/index.html','utf8').replace(/<script src="[^"]+"><\/script>/g,'');
const app=fs.readFileSync(root+'/app.js','utf8');const jszip=fs.readFileSync(root+'/vendor/jszip.min.js','utf8');
let ocrNext='';const shared=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://localhost/',beforeParse(w){
  w.setImmediate=(f,...a)=>setTimeout(()=>f(...a),0);w.indexedDB=FIDB.indexedDB;w.IDBKeyRange=FIDB.IDBKeyRange;w.requestAnimationFrame=f=>setTimeout(f,0);w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};
  w.createImageBitmap=async()=>{throw 1};let u=0;w.URL.createObjectURL=()=>'blob:'+(++u);w.URL.revokeObjectURL=()=>{};
  w.WA_BUILD={code:3,name:'1.0.3'};w.open=u=>{w.__opened=u};w.fetch=async u=>/api\.github/.test(u)?{ok:true,json:async()=>({tag_name:'v1.0.5',body:'Neu',assets:[{name:'Werkstatt-Akte.apk',browser_download_url:'https://github.com/x/Werkstatt-Akte.apk'}]})}:{blob:async()=>new Blob(['jpeg-daten'],{type:'image/jpeg'})};
  w.__geoMs=40;w.__geo={};
  const P={Hinweise:{requestPermissions:async()=>({})},BackgroundGeolocation:{addWatcher:async(o,f)=>{const id='g'+(w.__gi=(w.__gi||0)+1);w.__geo[id]={o,f};setTimeout(()=>{if(w.__geoPos)f(w.__geoPos)},5);return id},removeWatcher:async({id})=>{delete w.__geo[id]},openSettings:async()=>{}},
    Camera:{takePhoto:async o=>{if(o.saveToGallery!==false)throw new Error('Galerie!');return {uri:'file:///cache/x.jpg',webPath:'https://localhost/_capacitor_file_/x.jpg'}},chooseFromGallery:async()=>({results:[{uri:'content://1',webPath:'https://localhost/1'}]})},
    TextRecognition:{processImage:async()=>{const t=(w.__ocrQ&&w.__ocrQ.length)?w.__ocrQ.shift():ocrNext;return typeof t==='object'?t:({text:t,blocks:[]})}},
    Filesystem:{writeFile:async o=>{if(/^ocr-/.test(o.path)){w.__ocrFiles=(w.__ocrFiles||0)+1;return {uri:'file:///cache/'+o.path}}w.__zip=o.data;return {uri:'file:///cache/'+o.path}},getUri:async o=>({uri:'file:///cache/'+o.path}),deleteFile:async()=>{}},Share:{share:async o=>{shared.push(o)}},
    GenAiPrompt:{checkFeatureStatus:async()=>({featureStatus:'AVAILABLE'}),downloadFeature:async()=>{},generateContent:async o=>{if(!(o.maxOutputTokens>=1&&o.maxOutputTokens<=256))throw new Error('maxOutputTokens must be between 1 and 256');w.__nanoCalls=(w.__nanoCalls||0)+1;w.__nanoImg=o.imagePath;return {text:w.__nano||'{}'}}},
    SpeechRecognition:(()=>{const L={};return {checkPermissions:async()=>({speechRecognition:'granted'}),requestPermissions:async()=>({speechRecognition:'granted'}),available:async()=>({available:true}),removeAllListeners:async()=>{},addListener:async(e,f)=>{L[e]=f},stop:async()=>{setTimeout(()=>L.listeningState&&L.listeningState({status:'stopped'}),5)},start:async()=>{w.__srStarts=(w.__srStarts||0)+1;const say=(w.__sayQ&&w.__sayQ.length)?w.__sayQ.shift():(w.__say||'');setTimeout(()=>{L.partialResults&&L.partialResults({matches:[say]});if(w.__sayQ&&w.__sayQ.length)L.listeningState&&L.listeningState({status:'stopped'})},10)}}})()};
  w.Capacitor={isNativePlatform:()=>true,registerPlugin:n=>P[n],convertFileSrc:x=>x};}});
const w=dom.window,d=w.document;const errs=[];w.addEventListener('error',e=>errs.push(e.message));
for(const code of [jszip,app]){const s=d.createElement('script');s.textContent=code;d.body.append(s)}
// Nach Anlegen/Antippen kommt die Auswahl – die bisherigen Tests gehen gleich weiter zu „Gemachte Arbeit“
let autoDone=true;const wait=async ms=>{await new Promise(r=>setTimeout(r,ms));const b=autoDone&&d.querySelector('#om [data-act=dwdone]');if(b){b.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));await new Promise(r=>setTimeout(r,20))}};let fail=0;const ok=(c,m)=>{console.log((c?'OK      ':'FEHLER  ')+m);if(!c)fail++};
const click=sel=>{const el=d.querySelector(sel);if(!el)throw new Error('fehlt: '+sel);el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))};
const docs=async col=>{const db=await new Promise(r=>{const q=w.indexedDB.open('werkstatt-akte',1);q.onsuccess=()=>r(q.result)});return new Promise(r=>{const q=db.transaction('docs').objectStore('docs').getAll();q.onsuccess=()=>r(q.result.filter(x=>x.col===col))})};
(async()=>{await wait(150);
ok(/Update verfügbar/.test(d.querySelector('#mt').textContent)&&/v1\.0\.5/.test(d.querySelector('#mb').textContent),'Update-Abfrage beim Start');click('[data-act=doupdate]');await wait(10);ok(/Werkstatt-Akte\.apk$/.test(w.__opened||''),'Update-Download gestartet');click('[data-act=close]');await wait(10);
ok(!!d.querySelector('#obFirst'),'Erster Start fragt nach dem Namen');d.querySelector('#obFirst').value='Kevin';d.querySelector('#obLast').value='Klein';click('[data-act=ob1]');await wait(20);
ok(/Was brauchst du/.test(d.querySelector('#view').textContent)&&!!d.querySelector('[data-act=obmode][data-m=tire]'),'Dann Abfrage der Services');click('[data-act=obmode][data-m=full]');await wait(10);click('[data-act=obdone]');await wait(60);
ok(/Kevin/.test(d.querySelector('#view h1').textContent),'Begrüßung mit Namen: '+d.querySelector('#view h1').textContent);
ok(!!d.querySelector('#view h1'),'Start');ok((await docs('checklists')).length===4,'Standard-Checklisten beim ersten Start');
for(const r of ['aufnehmen','fahrzeuge','historie','schwachstellen','technik','checklisten','arbeit','wartung','suche','einstellungen']){w.location.hash=r;await wait(25);ok(!!d.querySelector('#view h1'),'Ansicht '+r)}
// Fahrzeugschein per Kamera + Texterkennung
ocrNext=`ZULASSUNGSBESCHEINIGUNG TEIL I\nA BOR-AB 123\nB 14.03.2015\n2.1 0005\n2.2 BLH000123\nD.1 BMW\nD.2 3B\nD.3 320D\nE WBA8E31070K123456\nP.1 1995\nP.2/P.4 140 / 4000\nP.3 DIESEL\n15.1 225/45 R17 91W\nI 02.11.2020`;
w.location.hash='aufnehmen';await wait(25);click('[data-act=capschein]');await wait(40);ok(/Linke Seite fotografieren/.test(d.querySelector('#swBox').textContent),'Schein: zuerst linke Seite');
const SCH=ocrNext;ocrNext='ZULASSUNGSBESCHEINIGUNG TEIL I\nA BOR-AB 123\nB 14.03.2015';click('[data-act=swshot][data-i="0"]');await wait(60);ok(/Mittlere Seite fotografieren/.test(d.querySelector('#swBox').textContent),'Schein: dann mittlere Seite');
ocrNext='2.1 0005\n2.2 BLH000123\nD.1 BMW\nD.2 3B\nD.3 320D\nE WBA8E31070K123456';click('[data-act=swshot][data-i="1"]');await wait(60);ok(/Rechte Seite fotografieren/.test(d.querySelector('#swBox').textContent),'Schein: dann rechte Seite');
w.__ocrQ=['ZULASSUNGSBESCHEINIGUNG TEIL I\nA BOR-AB 123\nB 14.03.2015','2.1 0005\n2.2 BLH000123\nD.1 BMW\nD.2 3B\nD.3 320D\nE WBA8E31070K123456','P.1 1995\nP.2/P.4 140 / 4000\nP.3 DIESEL\n15.1 225/45 R17 91W\nI 02.11.2020'];click('[data-act=swshot][data-i="2"]');await wait(200);ocrNext=SCH;
ok(d.querySelector('#plIn').value==='BOR-AB 123','Kennzeichen aus Fahrzeugschein');click('[data-act=newveh]');await wait(20);
const f=d.querySelector('#vf');const val=k=>f.elements[k].value;
ok(val('hsn')==='0005'&&val('tsn')==='BLH','HSN/TSN erkannt');ok(val('make')==='BMW'&&val('model')==='320D','Hersteller/Modell');ok(val('vin')==='WBA8E31070K123456','FIN');ok(val('ez')==='2015-03-14'&&val('year')==='2015','Erstzulassung/Baujahr');
ok(val('power')==='140'&&val('displacement')==='1995'&&val('fuel')==='Diesel'&&val('tire')==='225/45 R17 91W','Leistung/Hubraum/Kraftstoff/Reifen');ok(/2,0 l Diesel 140 kW \(190 PS\)/.test(val('engine')),'Motorisierung abgeleitet: '+val('engine'));
f.elements.series.value='F30';f.elements.engineCode.value='B47D20A';f.elements.cname.value='Max Muster';f.elements.km.value='150000';
click('[data-act=vehsave]');await wait(120);ok(w.location.hash==='#akte-BORAB123','Akte angelegt');ok((await docs('vehicles')).length===1,'Fahrzeug lokal gespeichert');
// Bemerkung mit Foto
click('[data-act=notenew]');await wait(20);d.querySelector('#nText').value='Sommerreifen im Kofferraum, in Tüten';click('[data-act=ncam]');await wait(60);click('[data-act=notesave]');await wait(120);
const nt=await docs('notes');ok(nt.length===1&&nt[0].data.photos.length===1,'Bemerkung mit Foto gespeichert');ok(/Kofferraum/.test(d.querySelector('#view').textContent),'Bemerkung in der Akte sichtbar');
// Messung per Foto
click('[data-act=meas]');await wait(20);ocrNext='DRUCK 2.4 BAR';click('[data-act=mcam][data-k=druck_VL]');await wait(80);ok(d.querySelector('#mf').elements.druck_VL.value==='2,4','Reifendruck per Foto');
ocrNext='5,5';click('[data-act=mcam][data-k=profil_VL]');await wait(80);ok(d.querySelector('#mf').elements.profil_VL.value==='5,5','Profiltiefe per Foto');
ocrNext='ODO 151.230 km TRIP 312.4';click('[data-act=mcam][data-k=km]');await wait(80);ok(d.querySelector('#mf').elements.km.value==='151230','Kilometerstand per Foto');
ok(!!d.querySelector('[data-act=msave][data-k=km]'),'Knopf Foto speichern erscheint neben dem Foto');click('[data-act=msave][data-k=km]');await wait(150);click('[data-act=msave][data-k=druck_VL]');await wait(150);ok(/In der Akte gespeichert/.test(d.querySelector('#ps-km').textContent),'Foto per Knopf gespeichert');
d.querySelector('#mf').elements.profil_HR.value='1,2';click('[data-act=meassave]');await wait(150);
const ms=(await docs('visits')).find(x=>x.data.type==='messung');ok(ms&&ms.data.measures.druck.VL===2.4&&ms.data.photos.length===0,'Messung ohne automatische Fotos gespeichert');ok(/1,6 mm/.test(ms?.data.defects||''),'Profil unter 1,6 mm als Mangel');
ok((await docs('vehicles'))[0].data.km===151230,'Km-Stand am Fahrzeug aktualisiert');
// Foto in der Akte
click('[data-act=tab][data-t=fotos]');await wait(40);ok(d.querySelectorAll('#view section.card:last-child .thumbs img').length===3,'Fotos-Reiter: nur Foto-Knopf-Fotos + Bemerkung');
// Kennzeichen per Foto -> bekanntes Fahrzeug
w.location.hash='aufnehmen';await wait(25);ocrNext='D BOR AB 123';click('[data-act=capcam]');await wait(100);ok(/Bekanntes Fahrzeug/.test(d.querySelector('#plMatch').textContent),'Kennzeichen erkannt, Akte gefunden');
const nv=(await docs('vehicles'))[0].data.photos.length;ok(nv===2,'Aufnahme-Foto wird nicht automatisch gespeichert');click('[data-act=capsave]');await wait(150);ok((await docs('vehicles'))[0].data.photos.length===3,'Aufnahme-Foto per Knopf gespeichert');
// Suche HSN
w.location.hash='suche';await wait(25);const q=d.querySelector('#sq');q.value='B47';q.dispatchEvent(new w.Event('input',{bubbles:true}));ok(d.querySelectorAll('#sres .li').length===1,'Suche');
// Sicherung
w.location.hash='einstellungen';await wait(40);click('[data-act=backup]');await wait(1500);ok(shared.length===1&&/\.zip$/.test(shared[0].title),'Sicherung erstellt und geteilt');
const zb=Buffer.from(w.__zip||'','base64');const file=new w.File([Uint8Array.from(zb)],'s.zip',{type:'application/zip'});const inp=d.querySelector('#rsIn');Object.defineProperty(inp,'files',{value:[file],configurable:true});inp.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(800);ok(/Einspielen/.test(d.querySelector('#mb').textContent),'Sicherung lesbar');click('[data-act=yes]');await wait(800);ok([...d.querySelectorAll('#toast .t')].some(x=>/Sicherung eingespielt: 1 Fahrzeuge, 4 Fotos/.test(x.textContent)),'Sicherung eingespielt');
// Arbeitsauftrag vom Büro – neues Fahrzeug
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(30);ocrNext='11 00\nTermin\nKennzeichen:\nBOR-TW 211\nName: te Welscher\nTelefon:\n0157-39398882\nReifen:\nNeu\nMenge 4\nwelche?\n185/55 R15\nHifly AS\nEingelagert\nLabel / Bemerkung\n- alte Reifen entsorgen\ngetty 9878\nArbeit:\nKilometerstand 131737\nMonteur';
click('[data-act=auftragcam]');await wait(150);const af=d.querySelector('#af');ok(!!af,'Auftragsformular geöffnet');
const E=af.elements;ok(E.plate.value==='BOR-TW 211','Auftrag: Kennzeichen');ok(E.time.value==='11:00','Auftrag: Uhrzeit');ok(E.name.value==='te Welscher','Auftrag: Name');ok(E.phone.value==='0157-39398882','Auftrag: Telefon');
ok(E.spec.value==='185/55 R15 Hifly AS','Auftrag: Reifen');ok(E.qty.value==='4','Auftrag: Menge');ok(/alte Reifen entsorgen/.test(E.note.value),'Auftrag: Bemerkung');
ok(!!af.querySelector('input[name=job][value=wechsel]')&&!!af.querySelector('input[name=job][value=vorb]'),'Auftrag: Was wird gemacht (Neue Reifen, Räderwechsel, Vorbereitung …)');ok(/Neues Fahrzeug/.test(d.querySelector('#aMatch').textContent),'Auftrag: neues Fahrzeug erkannt');
af.querySelector('input[name=job][value=neu]').checked=true;click('[data-act=asave]');await wait(200);
ok(!!d.querySelector('#dw')&&/Gemachte Arbeit/.test(d.querySelector('#mt').textContent),'Nach dem Anlegen: Seite Gemachte Arbeit');ok(d.querySelector('#dw input[name=arb][value=entsorg]').checked,'Entsorgung aus der Bemerkung vorgemerkt');
ok(!!d.querySelector('#dw input[name=arb][value=naben]')&&!!d.querySelector('#dw input[name=arb][value=hinweis50]')&&!!d.querySelector('[data-act=dwphoto]'),'Gemachte Arbeit: Nabendeckel, Hinweis 50 km, Fotos');click('[data-act=close]');await wait(20);
const av=(await docs('vehicles')).find(x=>x.id==='BORTW211');ok(av&&av.data.km===131737&&av.data.tire==='185/55 R15','Akte aus Auftrag angelegt');
const cu=(await docs('customers')).find(x=>x.data.name==='te Welscher');ok(cu&&cu.data.phone==='0157-39398882'&&av.data.customerId===cu.id,'Kunde aus Auftrag angelegt');
const ord=(await docs('visits')).find(x=>x.data.type==='auftrag');ok(ord&&ord.data.status==='offen'&&/4× 185\/55 R15 Hifly AS/.test(ord.data.work)&&ord.data.photos.length===0,'Auftrag offen hinterlegt, Foto nicht gespeichert');
ok(/Offene Aufträge/.test(d.querySelector('#view').textContent),'Offene Aufträge in der Akte');
// zweiter Auftrag, bestehendes Fahrzeug
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(30);ocrNext='Kennzeichen BOR-TW 211\nKilometerstand\n140000';click('[data-act=auftragcam]');await wait(150);ok(/Bekanntes Fahrzeug/.test(d.querySelector('#aMatch').textContent)&&/schon einen offenen Auftrag/.test(d.querySelector('#aMatch').textContent),'Bestehende Akte + Doppel-Warnung');
click('[data-act=akeep]');click('[data-act=asave]');await wait(200);click('[data-act=close]');await wait(20);
const ords=(await docs('visits')).filter(x=>x.data.type==='auftrag'&&x.data.vehicleId==='BORTW211');ok(ords.length===2&&ords.some(o=>o.data.photos.length===1),'Zweiter Auftrag in bestehender Akte, Foto per Knopf gespeichert');
ok((await docs('vehicles')).filter(x=>x.id==='BORTW211').length===1,'Keine doppelte Akte');
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(40);ok(/Offene Aufträge \(2\)/.test(d.querySelector('#view').textContent),'Startseite zeigt offene Aufträge');
click('[data-act=dwopen]');await wait(40);d.querySelector('#dw input[name=arb][value=wuchten]').checked=true;d.querySelector('#dw').elements.druckVA.value='2,3';click('[data-act=dwfinish]');await wait(150);
{const dn=(await docs('visits')).filter(x=>x.data.type==='auftrag'&&x.data.status==='erledigt');ok(dn.length===1&&dn[0].data.order.arb.wuchten&&/Erledigt: .*Wuchten/.test(dn[0].data.work),'Gemachte Arbeit abgehakt und Auftrag abgeschlossen')}
// Reifenaufkleber
const LBL='ALL-turi 221\n185/55R15\n86H XL\nSTEEL BELTED RADIAL\n500VH1005\n8 935355 571283>\nSAFETY WARNINGS:\nHIFLY\nENERG\nHIFLY\n500VH1005\n185/55R15 86 H XL\nC1\nC\nC\n71 dB\nABC\n2020/740';
w.location.hash='akte-BORTW211';await wait(40);ocrNext=LBL;click('[data-act=tirelabel]');await wait(150);const tf=d.querySelector('#tf2');ok(!!tf,'Reifenformular geöffnet');const T=tf.elements;
ok(T.brand.value==='HIFLY'&&T.model.value==='ALL-turi 221','Aufkleber: Hersteller/Modell');ok(T.size.value==='185/55 R15'&&T.li.value==='86'&&T.si.value==='H'&&T.xl.checked,'Aufkleber: Größe 86H XL');
ok(T.ean.value==='8935355571283'&&T.art.value==='500VH1005','Aufkleber: EAN/Artikelnr.');ok(T.db.value==='71'&&T.cls.value==='C1'&&T.season.value==='Ganzjahresreifen','Aufkleber: dB, Klasse, Saison');
T.fuel.value='C';T.wet.value='C';click('[data-act=tsave]');await wait(200);const tv=(await docs('vehicles')).find(x=>x.id==='BORTW211').data;
ok(tv.tire==='185/55 R15 86H XL'&&tv.tires.brand==='HIFLY'&&tv.tires.fuel==='C','Reifen am Fahrzeug gespeichert');ok((await docs('visits')).some(x=>x.data.type==='reifen'&&/HIFLY ALL-turi 221 185\/55 R15 86H XL/.test(x.data.work)),'Reifen in der Historie');
ok(/Montierte Reifen/.test(d.querySelector('#view').textContent),'Reifenkarte in der Übersicht');
// Aufkleber im Auftragsformular
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(30);ocrNext='Kennzeichen BOR-XY 9';click('[data-act=auftragcam]');await wait(150);ocrNext=LBL;click('[data-act=alabel]');await wait(150);
ok(d.querySelector('#af').elements.spec.value==='185/55 R15 86H XL HIFLY ALL-turi 221','Auftrag: Aufkleber füllt Reifenfeld');click('[data-act=asave]');await wait(200);click('[data-act=close]');await wait(20);
ok((await docs('vehicles')).find(x=>x.id==='BORXY9')?.data.tires?.ean==='8935355571283','Auftrag: Reifendaten an neuer Akte');
ok(w.__ocrFiles>5,'Texterkennung liest über Cache-Datei');
w.location.hash='fahrzeuge';await wait(30);click('[data-act=vehnew]');await wait(30);click('[data-act=scan]');await wait(30);ok(/Linke Seite fotografieren/.test(d.querySelector('#scanMsg').textContent),'Formular: Schein-Assistent');
w.__ocrQ=['A BOR-QQ 77'];click('[data-act=swshot][data-i="0"]');await wait(60);click('[data-act=swgo]');await wait(200);ok(d.querySelector('#vf').elements.plate.value==='BOR-QQ 77','Formular: mit 1 von 3 Seiten ausgelesen');click('[data-act=close]');await wait(20);

// Auftrag mit Positionen (echte Reihenfolge der Handy-Erkennung ist durcheinander)
{const Z=[['Arbeit:',780,555,880,585],['Kennzeichen:',168,375,425,405],['Name:',168,420,290,452],['Telefon:',168,468,320,500],['Termin',388,312,518,345],['11 00',185,305,330,350],
 ['BOR-TW 211',530,378,890,425],['te Welscher',540,425,860,470],['0157-39398882',530,478,955,522],['Reifen:',165,540,270,570],['X Neu',155,600,240,650],['Menge',383,620,450,645],['4',538,590,575,655],
 ['Auf- Abziehen',778,630,922,652],['Ja',833,658,855,680],['Menge',1060,662,1125,686],['Nein',1250,667,1290,690],['Lager',198,672,257,697],['bestellt/ reserviert',198,730,375,754],['welche?',160,815,242,837],
 ['185/55 R15',165,865,450,910],['Hifly AS',160,925,410,985],['Eingelagert',192,1068,307,1092],['Lagerort',421,1070,505,1094],['im Auto',190,1125,268,1149],['lose',190,1183,231,1205],['Reifenreparatur',188,1240,347,1263],['wo?',462,1240,502,1263],
 ['Label / Bemerkung',148,1300,433,1330],['- alte Reifen entsorgen',152,1355,655,1420],['getty 9878',152,1440,425,1510],['Kilometerstand',779,1900,1005,1935],['131737',1020,1885,1210,1935],['Monteur',780,1978,903,2010]];
 const sh=[...Z].sort((a,b)=>(a[0].length*7)%5-(b[0].length*3)%5);ocrNext={text:sh.map(z=>z[0]).join('\n'),blocks:sh.map(z=>({text:z[0],lines:[{text:z[0],boundingBox:{left:z[1],top:z[2],right:z[3],bottom:z[4]}}]}))};}
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(30);click('[data-act=auftraggal]');await wait(150);{const E=d.querySelector('#af').elements;
ok(E.plate.value==='BOR-TW 211','Geo: Kennzeichen');ok(E.name.value==='te Welscher','Geo: Name');ok(E.phone.value==='0157-39398882','Geo: Telefon');ok(E.time.value==='11:00','Geo: Uhrzeit');
ok(E.qty.value==='4','Geo: Menge');ok(d.querySelector('#af input[name=job][value=neu]').checked,'Geo: Neue Reifen angekreuzt');ok(E.spec.value==='185/55 R15 Hifly AS','Geo: Reifen');
ok(E.note.value==='alte Reifen entsorgen\ngetty 9878','Geo: Bemerkung ohne fremde Felder');ok(!!d.querySelector('#af details pre'),'Erkannter Text einsehbar');click('[data-act=close]');await wait(30)}

// Unterschrift
ok((await docs('visits')).filter(x=>x.data.type==='auftrag').every(x=>x.data.createdBy==='Kevin Klein'),'Aufträge mit Kevin Klein signiert');
w.location.hash='akte-BORTW211';await wait(40);click('[data-act=tab][data-t=historie]');await wait(30);ok(/von Kevin Klein/.test(d.querySelector('#view').textContent),'Signatur in der Historie sichtbar');
// Abgleich: Datei von Basti einspielen
{const JS=w.JSZip;const z=new JS();const ts='2030-01-01T10:00:00.000Z';
 z.file('daten.json',JSON.stringify({app:'Werkstatt-Akte',typ:'abgleich',von:'Basti Muster',dev:'basti-dev',erstellt:ts,daten:{
  vehicles:[{id:'BORTW211',plate:'BOR-TW 211',make:'VW',model:'Polo',km:150000,customerId:'cB1',pressVA:'2,2',photos:[{id:'bfoto.jpg',kind:'foto'}],kmLog:[{date:'2030-01-01',km:150000}],createdBy:'Basti Muster',ts},{id:'BORNEU1',plate:'BOR-NEU 1',make:'Opel',customerId:'cB2',createdBy:'Basti Muster',ts}],
  customers:[{id:'cB1',name:'te Welscher',phone:'0157-39398882',email:'tw@example.de',ts},{id:'cB2',name:'Neukunde',phone:'0171 1234567',ts}],
  visits:[{id:'vB1',vehicleId:'BORTW211',type:'auftrag',status:'offen',date:'2030-01-01',work:'Arbeitsauftrag 09:00\n- Wuchten',order:{time:'09:00'},createdBy:'Basti Muster',ts}],notes:[],reminders:[],tech:[],weak:[],checklists:[]}}));
 z.folder('fotos').file('bfoto.jpg',new w.Uint8Array([1,2,3]));const bl=await z.generateAsync({type:'uint8array'});
 w.location.hash='einstellungen';await wait(40);ok(/Abgleich mit Kollegen/.test(d.querySelector('#view').textContent),'Abgleich in den Einstellungen');
 const f=new w.File([bl],'abgleich-basti.zip',{type:'application/zip'});const inp=d.querySelector('#syIn');Object.defineProperty(inp,'files',{value:[f],configurable:true});inp.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(400);
 ok(/Basti Muster/.test(d.querySelector('#mb').textContent),'Abgleich-Abfrage');click('[data-act=syncgo]');await wait(600);ok(/Abgleich fertig/.test(d.querySelector('#mt').textContent)&&/zurück/.test(d.querySelector('#mb').textContent),'Abgleich fertig, Hinweis zum Zurückschicken');
 const vv=(await docs('vehicles')).find(x=>x.id==='BORTW211').data;ok(vv.make==='VW'&&vv.model==='Polo'&&vv.km===150000&&vv.pressVA==='2,2','Fehlende Fahrzeugdaten ergänzt, höherer km-Stand');
 ok(vv.photos.some(p=>p.id==='bfoto.jpg')&&vv.kmLog.length>=2,'Fotos und km-Verlauf zusammengeführt');
 const cs=(await docs('customers')).filter(x=>x.data.name==='te Welscher');ok(cs.length===1&&cs[0].data.email==='tw@example.de'&&vv.customerId===cs[0].id,'Gleicher Kunde erkannt und ergänzt (kein Doppel)');
 ok((await docs('vehicles')).some(x=>x.id==='BORNEU1')&&(await docs('customers')).some(x=>x.data.name==='Neukunde'),'Neues Fahrzeug und neuer Kunde übernommen');
 const bv=(await docs('visits')).find(x=>x.id==='vB1');ok(bv&&bv.data.createdBy==='Basti Muster','Auftrag von Basti mit seinem Namen');
 click('[data-act=close]');await wait(20);w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(40);ok(/von Basti Muster/.test(d.querySelector('#view').textContent),'Bastis Auftrag mit Namen in der Liste');
 const n0=(await docs('visits')).length;w.location.hash='einstellungen';await wait(40);{const i2=d.querySelector('#syIn');Object.defineProperty(i2,'files',{value:[f],configurable:true});i2.dispatchEvent(new w.Event('change',{bubbles:true}))};await wait(300);await wait(300);click('[data-act=syncgo]');await wait(500);ok((await docs('visits')).length===n0,'Zweiter Abgleich legt nichts doppelt an');click('[data-act=close]');await wait(20);
 click('[data-act=syncsend]');await wait(800);ok(/abgleich-kevin-klein-/.test(shared[shared.length-1]?.title||''),'Eigene Abgleich-Datei erstellt: '+(shared[shared.length-1]?.title||''));}
// Nur Reifendienst
w.location.hash='einstellungen';await wait(40);click('[data-act=pmode][data-m=tire]');click('[data-act=psave]');await wait(40);
ok(!/Technische Datenbank|Werkstatt-Checklisten/.test(d.querySelector('#side').textContent),'Reifendienst: Menü ohne Werkstatt-Teile');
w.location.hash='akte-BORTW211';await wait(40);const tabs=[...d.querySelectorAll('[data-act=tab]')].map(x=>x.dataset.t);ok(!tabs.includes('technik')&&!tabs.includes('schwachstellen')&&!tabs.includes('wartung'),'Reifendienst: Akte ohne Technik/Schwachstellen/Wartung');
ok(!d.querySelector('[data-act=visitnew]')&&!!d.querySelector('[data-act=auftragnew]'),'Reifendienst: Auftrag statt Werkstatt-Arbeit');
click('[data-act=vehedit]');await wait(30);ok(!d.querySelector('#vf [name=engineCode]')&&!!d.querySelector('#vf [name=pressVA]'),'Reifendienst: Fahrzeugformular mit Soll-Luftdruck, ohne Motordaten');
const before=(await docs('vehicles')).find(x=>x.id==='BORTW211').data;click('[data-act=vehsave]');await wait(80);ok((await docs('vehicles')).find(x=>x.id==='BORTW211').data.make===before.make,'Ausgeblendete Felder bleiben beim Speichern erhalten');
w.location.hash='technik';await wait(30);ok(!/Technische Datenbank/.test(d.querySelector('#view h1')?.textContent||''),'Reifendienst: Technik-Seite gesperrt');
w.location.hash='einstellungen';await wait(40);click('[data-act=pmode][data-m=full]');click('[data-act=psave]');await wait(30);
// Team, Tageshelfer, Zeiterfassung, Statistik
w.location.hash='einstellungen';await wait(40);ok(/Basti Muster/.test(d.querySelector('#view').textContent),'Kollege nach Abgleich im Team');
d.querySelector('#tName').value='Kilian';click('[data-act=tadd]');await wait(30);ok(JSON.parse(w.localStorage.getItem('wa-team')).some(t=>t.name==='Kilian'),'Teammitglied hinzugefügt');
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(40);ok(/Wer hilft dir heute/.test(d.querySelector('#view').textContent),'Morgens: Wer hilft dir heute?');
click('[data-act=dayset][data-n=Kilian]');await wait(30);ok(/Heute hilft dir/.test(d.querySelector('#view').textContent)&&d.querySelector('[data-act=dayset][data-n=Kilian]').classList.contains('on'),'Tageshelfer mit einem Tipp gewählt');
ocrNext='Kennzeichen BOR-ZZ 5';click('[data-act=auftragcam]');await wait(150);
d.querySelector('#af input[name=job][value=neu]').checked=true;d.querySelector('#af').elements.qty.value='4';click('[data-act=asave]');await wait(200);ok(d.querySelector('#dw input[name=helper][value=Kilian]').checked,'Tageshelfer im Auftrag eingetragen');click('[data-act=close]');await wait(20);
const zo=(await docs('visits')).find(x=>x.data.vehicleId==='BORZZ5');ok(zo&&zo.data.helpers.includes('Kilian')&&zo.data.order.kind==='Reifen neu (4)','Auftrag mit Helfer und Art der Arbeit');
ok(/von Kevin Klein und Kilian/.test(d.querySelector('#view').textContent),'Anzeige: von Kevin Klein und Kilian');
click('[data-act=tstart][data-id="'+zo.id+'"]');await wait(80);let zv=(await docs('visits')).find(x=>x.id===zo.id).data;ok(zv.times.length===1&&!zv.times[0].e,'Auftrag gestartet – Uhr läuft');
ok(!!d.querySelector('.tick'),'Laufende Uhr sichtbar');click('[data-act=tdrive][data-id="'+zo.id+'"]');await wait(80);zv=(await docs('visits')).find(x=>x.id===zo.id).data;ok(zv.times.length===2&&zv.times[1].k==='fahrt'&&zv.times[0].e,'Einstellfahrt gestartet');
click('[data-act=dwopen][data-id="'+zo.id+'"]');await wait(40);ok(!!d.querySelector('#dwTimer .tick'),'Uhr auch auf Gemachte Arbeit');click('[data-act=dwfinish]');await wait(150);zv=(await docs('visits')).find(x=>x.id===zo.id).data;ok(zv.status==='erledigt'&&zv.times.every(t=>t.e),'Fertig: Uhr gestoppt, Auftrag erledigt');
w.location.hash='akte-BORZZ5';await wait(40);click('[data-act=tab][data-t=historie]');await wait(30);ok(/Zeit gesamt/.test(d.querySelector('#view').textContent)&&/Einstellfahrt/.test(d.querySelector('#view').textContent),'Historie zeigt Zeit gesamt und Einstellfahrt');
{const get=async()=>(await docs('visits')).find(x=>x.id===zo.id).data;const n0=zv.times.length;
 ok(!!d.querySelector('#view [data-act=reopen][data-id="'+zo.id+'"]'),'Historie: Knopf Auftrag weitermachen');
 w.location.hash='auftraege';await wait(40);click('[data-act=dwopen][data-id="'+zo.id+'"]');await wait(40);d.querySelector('#dw [name=notes]').value='Notiz bleibt';
 click('#dwTimer [data-act=reopen]');await wait(200);let r=await get();
 ok(r.status==='offen'&&!r.doneAt&&r.times.length===n0+1&&!r.times[n0].e&&r.times.slice(0,n0).every(t=>t.e),'Weitermachen: Auftrag offen, alte Zeiten da, Uhr läuft');
 ok(r.notes==='Notiz bleibt'&&d.querySelector('#dw [name=notes]').value==='Notiz bleibt'&&/Auftrag abschließen/.test(d.querySelector('[data-act=dwfinish]').textContent)&&!!d.querySelector('#dwTimer .tick'),'Weitermachen: Eingaben bleiben, Formular wieder offen');
 click('[data-act=dwfinish]');await wait(150);r=await get();ok(r.status==='erledigt'&&!!r.doneAt&&r.times.every(t=>t.e),'Danach wieder normal abschließbar');}
w.location.hash='statistik';await wait(40);const stt=d.querySelector('#view').textContent;ok(/Mit wem bist du am schnellsten/.test(stt)&&/Reifen neu \(4\)/.test(stt)&&/Kilian/.test(stt),'Statistik nach Arbeit und Helfer');ok(/Aufträge pro Tag/.test(stt),'Statistik: Aufträge pro Tag');
// Räderwechsel aus dem Kofferraum -> erst wuchten
w.location.hash='start';await wait(30);click('[data-act=hometab][data-t=reifen]');await wait(10);click('[data-act=auftragnew]');await wait(40);{const f=d.querySelector('#af');f.elements.plate.value='BOR-FE 1';
 const jw=f.querySelector('input[name=job][value=wechsel]');jw.checked=true;jw.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(10);ok(!d.querySelector('#jbWechsel').hidden&&d.querySelector('#jbReifen').hidden,'Räderwechsel: passende Felder');
 f.elements.quelle.value='eingelagert';f.elements.quelle.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(10);ok(!d.querySelector('#jbLager').hidden&&d.querySelector('#felgeHint').hidden,'Lager: Lagerort-Feld');
 f.elements.quelle.value='im Auto';f.elements.quelle.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(10);ok(!d.querySelector('#felgeHint').hidden,'Kofferraum: Hinweis erst wuchten');
 click('[data-act=asave]');await wait(200);ok(/erst wuchten/.test(d.querySelector('#dw').textContent),'Hinweis auf Gemachte Arbeit');click('[data-act=dwfinish]');await wait(100);ok(/Wuchten ist noch nicht abgehakt/.test(d.querySelector('#toast')?.textContent||d.body.textContent),'Warnung beim Abschließen ohne Wuchten');
 click('[data-act=close]');await wait(20);w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(40);ok(/erst wuchten/.test(d.querySelector('#view').textContent),'Hinweis in der Auftragsliste');}
// Team-Vorgabe, Helferwechsel, Stempeluhr
{const tn=JSON.parse(w.localStorage.getItem('wa-team')).map(t=>t.name);ok(['Kilian','Basti','Jonas','Mikel','Karoll','Gays','Paula','Würger'].every(x=>tn.includes(x)),'Team-Namen fest eingetragen')}
w.location.hash='start';await wait(30);click('[data-act=hometab][data-t=reifen]');await wait(20);click('[data-act=dayset][data-n=Jonas]');await wait(20);
ocrNext='Kennzeichen BOR-HW 2';click('[data-act=auftragcam]');await wait(150);click('[data-act=asave]');await wait(200);ok(d.querySelector('#dw input[name=helper][value=Jonas]').checked&&!d.querySelector('#dw input[name=helper][value=Kilian]').checked,'Helferwechsel gilt für neue Aufträge');click('[data-act=close]');await wait(20);
w.location.hash='start';await wait(20);click('[data-act=hometab][data-t=stempel]');await wait(20);ok(/Stempeluhr/.test(d.querySelector('#view').textContent)&&!!d.querySelector('[data-act=clkstart]'),'Reiter Stempeluhr mit Arbeitsbeginn');
click('[data-act=clkstart]');await wait(60);ok(!!d.querySelector('[data-act=clkpause]')&&!!d.querySelector('[data-act=clkende]'),'Eingestempelt: Pause und Feierabend');ok(/eingestempelt/.test(d.querySelector('#view').textContent),'Status oben sichtbar');
w.location.hash='start';await wait(40);ok(!d.querySelector('.hclock')&&/eingestempelt/.test(d.querySelector('.hero2').textContent),'Startseite: Stempel-Status wie vorher');w.location.hash='stempeluhr';await wait(40);
click('[data-act=clkpause]');await wait(60);ok(!!d.querySelector('[data-act=clkweiter]'),'Pause läuft');w.location.hash='start';await wait(40);ok(/Pause läuft seit/.test(d.querySelector('.hero2').textContent)&&!!d.querySelector('.hero2 .hcpause .tick[data-open]'),'Startseite: Pause läuft mit Zeitanzeige');w.location.hash='stempeluhr';await wait(40);click('[data-act=clkweiter]');await wait(60);click('[data-act=clkende]');await wait(20);click('[data-act=yes]');await wait(80);
{const sd=(await docs('stempel'))[0];ok(sd&&sd.data.events.map(e=>e.k).join(',')==='start,pause,weiter,ende','Stempelzeiten gespeichert: '+(sd?sd.data.events.map(e=>e.k).join(','):''))}
ok(/Feierabend/.test(d.querySelector('#view').textContent)&&/Diese Woche|Wochen/.test(d.querySelector('#view').textContent),'Feierabend und Tagesliste');
click('[data-act=clkedit]');await wait(30);{const f=d.querySelector('#ckf');f.elements.t0.value='00:00';click('[data-act=clksave]');await wait(80);const sd=(await docs('stempel'))[0];ok(new Date(sd.data.events[0].at).getHours()===0&&new Date(sd.data.events[0].at).getMinutes()===0,'Zeiten korrigierbar')}
click('[data-act=clkedit]');await wait(30);{const f=d.querySelector('#ckf');[['t0','07:00'],['t1','09:00'],['t2','09:20'],['t3','16:00']].forEach(([k,v])=>f.elements[k].value=v);click('[data-act=clksave]');await wait(80);
 const vt=d.querySelector('#view').textContent;ok(/8:55:00/.test(vt)&&/8 h 55 min/.test(vt)&&!/bezahlt/.test([...d.querySelectorAll('.cday')].map(e=>e.textContent).join()),'Frühstückspause: 15 min der 20 min Pause bezahlt (8:40 + 0:15)');if(!d.querySelector('[data-act=clkday]')){click('[data-act=clkweek]');await wait(30)}click('[data-act=clkday]');await wait(30);ok(/8 h 55 min/.test(d.querySelector('#cd')?.textContent||'')&&/15 min als bezahlte/.test(d.querySelector('#cd').textContent)&&!!d.querySelector('#cd .cseg.pause')&&!!d.querySelector('#cd [data-act=clkedit]'),'Stempeluhr: Tag antippen zeigt genaue Zeiten');const pt=d.querySelector('#cd .cseg.pause').textContent;click('#cd [data-act=close]')
 ok(/09:00 – 09:20/.test(pt)&&/20 min/.test(pt),'Pausenzeiten von–bis in der Tagesansicht')}
w.location.hash='start';await wait(30);{const vt=d.querySelector('#view').textContent;const ts=[...d.querySelectorAll('.htile')].map(b=>b.dataset.t);
ok(ts.join()==='stempel,reifen,scheibe,reparatur,schnell,helfen,wissen,auftraege'&&d.querySelector('.htile').classList.contains('wide'),'Startseite: 8 Kacheln inkl. Geholfen und Scheibe');ok(!d.querySelector('#hq')&&!d.querySelector('.tiles')&&!/Fällige Arbeiten/.test(vt)&&!d.querySelector('[data-act=auftragnew]'),'Startseite aufgeräumt');ok(/Kevin/.test(d.querySelector('.greet').textContent)&&/\d{4}/.test(d.querySelector('.hdate').textContent),'Begrüßung mit Name und Datum');ok(/Heute gemacht/.test(vt)&&/BOR-FE 1/.test(vt),'Startseite: Liste Heute gemacht')}
click('[data-act=hometab][data-t=auftraege]');await wait(30);ok(w.location.hash==='#auftraege','Auftragshistorie eigene Seite');{const vt=d.querySelector('#view').textContent;ok(/Auftragshistorie/.test(vt)&&/Heute/.test(vt)&&/BOR-FE 1/.test(vt),'Auftragshistorie zeigt Tage und Aufträge');
 const dt=d.querySelector('#hd');dt.value='2020-01-01';dt.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(20);ok(/keine Aufträge/.test(d.querySelector('#view').textContent)&&!!d.querySelector('[data-act=hdall]'),'Datum suchen');click('[data-act=hdall]');await wait(20);ok(/BOR-FE 1/.test(d.querySelector('#view').textContent),'Alle anzeigen')}
// Farben in der Historie: Reifen / Reparatur / beides
{const t=o=>w.eval('workTypes')({type:'auftrag',order:o}).join('-');
 ok(t({jobs:{neu:true}})==='tire'&&t({jobs:{rep:true}})==='tire','Farbe: nur Reifen');ok(t({mode:'rep',cats:['Bremsen']})==='rep'&&t({mode:'rep',cats:[],task:'Licht'})==='rep','Farbe: nur Reparatur');
 ok(t({jobs:{wechsel:true},zus:['Bremsen']})==='tire-rep'&&t({jobs:{wechsel:true},zusTxt:'Spurstangenkopf'})==='tire-rep','Farbe: beides');ok(t({jobs:{wechsel:true},zus:['Reifendruck prüfen']})==='tire','Reifendruck zählt zu Reifen');
 ok(!!d.querySelector('.hrow.wt')&&d.querySelectorAll('.wtleg i').length===6,'Historie mit Farben und Erklärung')}
// Annahme: nur Überbegriffe – Protokoll: Einzelschritte – Auswahl beim Antippen
{autoDone=false;w.location.hash='reifen';await wait(30);click('[data-act=auftragnew]');await wait(30);const f=d.querySelector('#af');
 ok(!!f.querySelector('input[name=zus][value=Achsvermessung]')&&!/Eingangsvermessung|Ausgangsvermessung/.test(f.innerHTML),'Annahme: Achsvermessung nur als Überbegriff');
 f.elements.plate.value='BOR-AV 1';f.elements.name.value='Vera Spur';f.querySelector('input[name=job][value=wechsel]').checked=true;f.querySelector('input[name=zus][value=Achsvermessung]').checked=true;click('[data-act=asave]');await wait(200);
 ok(!!d.querySelector('#om [data-act=dwinfo]')&&!!d.querySelector('#om [data-act=dwdone]')&&/Vera Spur/.test(d.querySelector('#om').textContent),'Auswahl: Arbeitsanweisung & Daten oder Gemachte Arbeit');
 click('#om [data-act=dwinfo]');await wait(60);const t=d.querySelector('#oi').textContent;ok(/Räderwechsel/.test(t)&&/Achsvermessung/.test(t)&&!/Eingangsvermessung/.test(t)&&/Vera Spur/.test(t),'Arbeitsanweisung zeigt Auftrag und Kundendaten');
 click('#oi .otabs [data-act=dwdone]');await wait(40);const dw=d.querySelector('#dw');ok(dw.querySelector('details.av').open&&/Eingangsvermessung/.test(dw.textContent)&&/Ausgangsvermessung/.test(dw.textContent),'Protokoll: Eingangs- und Ausgangsvermessung');
 dw.querySelector('input[name=zus][value="Achsvermessung – Eingangsvermessung"]').checked=true;click('#dw .otabs [data-act=dwinfo]');await wait(200);
 const gv=async()=>(await docs('visits')).map(x=>({id:x.id,...x.data})).find(x=>x.order?.plate==='BOR-AV 1');let v=await gv();ok(!!d.querySelector('#oi')&&v.order.zus.includes('Achsvermessung')&&v.order.zus.includes('Achsvermessung – Eingangsvermessung'),'Umschalten speichert Eingaben im Protokoll');
 click('#oi [data-act=dwedit]');await wait(40);d.querySelector('#af').elements.note.value='Kunde wartet';click('[data-act=asave]');await wait(200);v=await gv();ok(v.order.zus.includes('Achsvermessung – Eingangsvermessung')&&/Kunde wartet/.test(d.querySelector('#oi').textContent),'Auftrag ändern behält Protokoll');
 click('#oi .otabs [data-act=dwdone]');await wait(40);click('[data-act=dwfinish]');await wait(100);ok((await gv()).status==='offen','Warnt ohne Ausgangsvermessung');d.querySelector('#dw input[name=zus][value="Achsvermessung – Ausgangsvermessung"]').checked=true;click('[data-act=dwfinish]');await wait(200);v=await gv();ok(v.status==='erledigt'&&/Achsvermessung: Eingangsvermessung, Ausgangsvermessung/.test(v.work),'Achsvermessung im Protokoll abgeschlossen');
 w.location.hash='reparatur';await wait(30);click('[data-act=repnew]');await wait(30);{const q=d.querySelector('#rf');q.elements.plate.value='BOR-AV 2';q.querySelector('input[name=cat][value=Achsvermessung]').checked=true;click('[data-act=rsave]');await wait(200);click('#om [data-act=dwdone]');await wait(40);
 ok(d.querySelector('#rd details.av').open,'Reparatur: Achsvermessung im Protokoll offen');for(const i of d.querySelectorAll('#rd .av .chks input'))i.checked=true;click('[data-act=rdfinish]');await wait(200);const y=(await docs('visits')).map(x=>x.data).find(x=>x.order?.plate==='BOR-AV 2');ok(y.status==='erledigt'&&/Ausgangsvermessung/.test(y.work),'Reparatur mit Achsvermessung abgeschlossen')}
 autoDone=true}
// Kollegen geholfen
{const gx=async()=>(await docs('extra')).map(x=>({id:x.id,...x.data})).filter(x=>x.kind==='Geholfen');w.location.hash='start';await wait(30);click('[data-act=hometab][data-t=helfen]');await wait(30);
 ok(!!d.querySelector('#hf [data-act=helpgo]')&&!!d.querySelector('#hf input[name=xh][value=Jonas]'),'Geholfen: Formular');click('[data-act=helpgo]');await wait(60);ok((await gx()).length===0,'Geholfen: ohne Namen nicht gespeichert');
 d.querySelector('#hf input[name=xh][value=Jonas]').checked=true;d.querySelector('#hf input[name=was][value=Bremsen]').checked=true;click('[data-act=helpgo]');await wait(150);let x=(await gx())[0];ok(x.run&&x.title==='Jonas geholfen'&&/Jonas geholfen/.test(d.querySelector('#view').textContent)&&!!d.querySelector('[data-act=helpstop]'),'Geholfen: Uhr läuft und ist sichtbar');
 click('[data-act=helpstop]');await wait(150);x=(await gx())[0];ok(!x.run&&(x.mins>=1||(x.from&&x.to))&&!d.querySelector('[data-act=helpstop]'),'Geholfen: Fertig mit Zeit');
 click('[data-act=hometab][data-t=helfen]');await wait(30);{const f=d.querySelector('#hf');f.elements.who.value='Azubi Tim';f.elements.mins.value='20';f.elements.plate.value='bor-h 12';click('#hf [data-act=helpsave]');await wait(150)}
 x=(await gx()).find(y=>y.title==='Azubi Tim geholfen');ok(x&&x.mins===20&&x.plate==='BOR-H 12'&&/Azubi Tim geholfen/.test(d.querySelector('#view').textContent),'Geholfen: nachgetragen, steht bei Heute');
 click(`[data-act=xedit][data-id="${x.id}"]`);await wait(30);ok(d.querySelector('#hf')?.elements.who.value==='Azubi Tim','Geholfen: bearbeitbar');click('#hf [data-act=close]');for(const y of await gx()){click(`[data-act=xedit][data-id="${y.id}"]`);await wait(30);click('#hf [data-act=xdel]');await wait(30);click('[data-act=yes]');await wait(120)}ok((await gx()).length===0,'Geholfen: löschbar')}
// Einstell-/Probefahrten im Auftrag lesbar
{autoDone=false;const z=(await docs('visits')).find(x=>x.id===zo.id);ok(z.data.times.some(t=>t.k==='fahrt'),'Testauftrag hat Fahrt');w.location.hash='auftraege';await wait(40);click('[data-act=dwopen][data-id="'+zo.id+'"]');await wait(40);ok(/Einstellfahrt/.test(d.querySelector('#om').textContent),'Fahrt in der Auswahl');
 click('#om [data-act=dwinfo]');await wait(60);const t=d.querySelector('#oi');ok(!!t.querySelector('.cseg.fahrt')&&/Einstellfahrt/.test(t.querySelector('.cseg.fahrt').textContent)&&/\d\d:\d\d – \d\d:\d\d/.test(t.querySelector('.cseg.fahrt').textContent),'Fahrt mit Uhrzeit in Arbeitsanweisung & Daten');
 click('#oi [data-act=dwdone]');await wait(40);ok(!!d.querySelector('#dwTimes .cseg.fahrt'),'Fahrt in Gemachte Arbeit');click('[data-act=close]');w.location.hash='akte-BORZZ5';await wait(40);ok(/Einstellfahrt \d\d:\d\d – /.test(d.querySelector('.repc').textContent),'Fahrt im Arbeitsbericht der Akte');autoDone=true}
{const t=o=>w.eval('workTypes')({type:'auftrag',order:o}).join('-');ok(t({mode:'rep',quick:true,cats:['Wischerblätter vorne']})==='quick'&&t({jobs:{wechsel:true},zus:['Schnellservice']})==='tire-quick'&&t({jobs:{wechsel:true},zus:['Schnellservice','Bremsen']})==='tire-rep-quick','Schnellservice hat eigene Farbe')}
// Fahrt nachtragen
{const I=w.eval('insFahrt'),X=w.eval('delFahrt');const a=t=>'2026-12-01T'+t+':00.000Z';const r=I([{k:'arbeit',s:a('09:00'),e:a('10:00')}],a('09:20'),a('09:35'));ok(r.length===3&&r[0].e===a('09:20')&&r[1].k==='fahrt'&&r[2].s===a('09:35')&&r[2].e===a('10:00'),'Nachgetragene Fahrt zählt nicht doppelt');
 const u=X(r,a('09:20'));ok(u.length===1&&u[0].s===a('09:00')&&u[0].e===a('10:00'),'Fahrt löschen stellt Werkstattzeit her');let er='';try{I(r,a('09:30'),a('09:40'))}catch(e){er=e.message}ok(/schon eine Fahrt/.test(er),'Doppelte Fahrt wird abgelehnt');
 ok(I([{k:'arbeit',s:a('09:00'),e:null}],a('08:00'),a('08:10')).length===2,'Fahrt außerhalb der Werkstattzeit');
 autoDone=false;w.location.hash='auftraege';await wait(40);const n0=(await docs('visits')).find(x=>x.id===zo.id).data.times.filter(t=>t.k==='fahrt').length;click('[data-act=dwopen][data-id="'+zo.id+'"]');await wait(40);click('#om [data-act=dwdone]');await wait(40);click('#dwTimes [data-act=fnew]');const f=d.querySelector('#dwTimes .fnt');ok(!f.hidden,'Fahrt nachtragen öffnet Eingabe');
 f.querySelector('[data-f=d]').value='2026-01-05';f.querySelector('[data-f=a]').value='10:00';f.querySelector('[data-f=m]').value='12';click('#dwTimes [data-act=fadd]');await wait(150);const ts=(await docs('visits')).find(x=>x.id===zo.id).data.times;ok(ts.filter(t=>t.k==='fahrt').length===n0+1&&Date.parse(ts[0].e)-Date.parse(ts[0].s)===720000&&/nachgetragen/.test(d.querySelector('#dwTimes').textContent),'Fahrt von Hand nachgetragen');
 click('#dwTimes [data-act=fdel]');click('#dwTimes [data-act=fdel]');await wait(150);ok((await docs('visits')).find(x=>x.id===zo.id).data.times.filter(t=>t.k==='fahrt').length===n0,'Nachgetragene Fahrt löschbar');click('[data-act=close]');autoDone=true}
// Wochen und Tachos
{const T=w.eval('tacho');const lo=T({h:7.4,max:12,red:8,step:2,label:'Heute',mid:''}),hi=T({h:8.5,max:12,red:8,step:2,label:'Heute',mid:''});ok(/noch 36 min/.test(lo)&&!/class="tacho over/.test(lo),'Tacho unter 8 h');ok(/class="tacho over/.test(hi)&&/\+ 30 min/.test(hi),'Tacho über 8 h rot mit Überstunden');
 const W=w.eval('weekData'),F=w.eval('weekFull');w.location.hash='start';await wait(30);ok(d.querySelectorAll('#tminis .tacho').length===2,'Startseite: zwei Tachos');
 w.location.hash='stempeluhr';await wait(30);ok(d.querySelectorAll('#tachos .tacho').length===2,'Stempeluhr: Tacho für Tag und Woche');ok(F('2026-01-05')===true,'Vergangene Woche ist voll');
 const H=w.eval('weekRow')({mo:'2026-12-07',fr:'2026-12-11',days:[],n:5,ms:41.5*36e5,weMs:0});ok(/KW 50/.test(H)&&/07\.12\. – 11\.12\./.test(H)&&/41 h 30 min/.test(H)&&/\+ 1 h 30 min/.test(H),'Wochenzeile mit KW, Stunden und Überstunden');const C=h=>w.eval('weekRow')({mo:'2026-12-07',fr:'2026-12-11',days:[],n:2,ms:h*36e5,weMs:0});ok(/cdt plus/.test(C(16.05))&&/class="plus">\+ 3 min/.test(C(16.05))&&/cdt minus/.test(C(15))&&/class="minus">– 1 h/.test(C(15))&&!/plus|minus/.test(C(16)),'Plus grün, Minus rot, genau 8 h weiß')}
{w.location.hash='start';await wait(30);const L=[...d.querySelectorAll('.leds i')].map(e=>parseFloat(e.style.animationDelay));ok(L.length===10&&L.every((v,i)=>v<=0&&(!i||Math.abs(v-L[i-1]-.5)<.02)),'Lauflicht: 10 Balken im Abstand von 0,5 s')}
// Arbeitsbeginn = eingetragene Uhrzeit (nur sinnvoll, wenn der Tag schon 2 h alt ist)
if(new Date().getHours()>=2){autoDone=false;w.location.hash='start';await wait(40);for(let i=0;i<5&&d.querySelector('[data-act=tpause]');i++){click('[data-act=tpause]');await wait(120)}
 const all=async()=>(await docs('visits')).map(x=>({id:x.id,...x.data}));const HM=m=>{const t=new Date(Date.now()-m*6e4);return String(t.getHours()).padStart(2,'0')+':'+String(t.getMinutes()).padStart(2,'0')};
 const neu=async(pl,t)=>{w.location.hash='reparatur';await wait(30);click('[data-act=repnew]');await wait(30);const q=d.querySelector('#rf');q.elements.plate.value=pl;q.elements.time.value=t;q.querySelector('input[name=cat][value=Bremsen]').checked=true;click('[data-act=rsave]');await wait(250);return (await all()).find(x=>x.order?.plate===pl)};
 const X=w.eval('freeSegs');ok(typeof X==='function','Freie Zeiten berechenbar');
 let x=await neu('BOR-ZB 1',HM(-60));ok(!(x.times||[]).length||new Date().getHours()===23,'Termin später: Uhr startet nicht von selbst');click('[data-act=close]');
 x=await neu('BOR-ZB 2',HM(40));const c=d.querySelector('#om').textContent;
 if((x.times||[]).length){ok(!x.times[x.times.length-1].e&&Date.now()-Date.parse(x.times[0].s)<=41*6e4+5e3,'Uhr läuft ab eingetragener Uhrzeit');ok(/läuft/.test(c),'Auswahl zeigt laufende Uhr');
  click('#om [data-act=dwdone]');await wait(40);const b0=x.times[0].s;click('#dwTimes [data-act=begnew]');const f=d.querySelector('#dwTimes .fbeg');ok(!f.hidden,'Beginn ändern öffnet Eingabe');f.querySelector('[data-f=t]').value=HM(5);f.querySelector('[data-act=begset]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));await wait(200);
  x=(await all()).find(y=>y.id===x.id);ok(x.times.length===1&&Date.now()-Date.parse(x.times[0].s)<=6*6e4+5e3&&x.times[0].s>=b0&&!x.times[0].e,'Arbeitsbeginn geändert, Uhr läuft weiter')}
 else ok(true,'(heute schon Feierabend oder Pause gestempelt – kein Autostart)');
 click('[data-act=close]');w.location.hash='start';await wait(40);for(let i=0;i<5&&d.querySelector('[data-act=tpause]');i++){click('[data-act=tpause]');await wait(120)}autoDone=true}
// Vergessen zu beenden: Ende nachträglich eintragen
{const all=async()=>(await docs('visits')).map(x=>({id:x.id,...x.data}));const p2=n=>String(n).padStart(2,'0'),hmL=t=>p2(t.getHours())+':'+p2(t.getMinutes()),dsL=t=>t.getFullYear()+'-'+p2(t.getMonth()+1)+'-'+p2(t.getDate());
 autoDone=false;const v=(await all()).find(z=>z.status==='erledigt'&&(z.times||[]).length);w.eval('orderMenu')(v.id);await wait(30);click('#om [data-act=dwdone]');await wait(40);click('#dwTimer [data-act=reopen]');await wait(150);
 let x=(await all()).find(z=>z.id===v.id);ok(x.status==='offen'&&x.times.some(t=>!t.e),'Auftrag läuft wieder');click('[data-act=close]');await wait(20);w.eval('orderMenu')(v.id);await wait(30);
 ok(/Ende eintragen/.test(d.querySelector('#om').textContent),'Laufender Auftrag zeigt „Ende eintragen“');click('#om [data-act=endnew]');const f=d.querySelector('#om .fend');ok(!f.hidden,'Ende eintragen öffnet Eingabe');
 const t0=new Date(x.times[0].s),nw=new Date();f.querySelector('[data-f=d]').value=dsL(nw);f.querySelector('[data-f=t]').value=hmL(t0)<hmL(nw)?hmL(nw):'00:00';f.querySelector('[data-act=endset]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));await wait(200);
 x=(await all()).find(z=>z.id===v.id);if(hmL(t0)<hmL(nw)){ok(x.status==='erledigt'&&x.times.every(t=>t.e&&t.e<=nw.toISOString()),'Auftrag nachträglich beendet');ok(!d.querySelector('#om .badge.b-ok'),'Uhr läuft nicht mehr')}
 else ok(x.status==='offen'&&/vor dem Arbeitsbeginn/.test(d.body.textContent),'Ende vor Beginn wird abgelehnt');click('[data-act=close]');await wait(20);
 if(x.status==='offen'){w.location.hash='start';await wait(40);for(let i=0;i<5&&d.querySelector('[data-act=tpause]');i++){click('[data-act=tpause]');await wait(120)}}autoDone=true}
// Probefahrten automatisch erkennen
{const S=w.eval('geoStep');const H={lat:51.85,lon:6.86};const at=m=>({lat:H.lat+m/111195,lon:H.lon});const T0=Date.now();
 const run=pts=>{const g={};return pts.map(([sec,m,spd,acc])=>{const r=S(g,{t:T0+sec*1000,...at(m),acc:acc??15,spd},H);return r&&r.ev+Math.round((r.t-T0)/1000)}).filter(Boolean).join()};
 ok(run([[0,10,0],[8,60,6],[16,160,9],[24,240,10],[120,900,14],[300,180,9],[308,90,6],[316,40,3],[324,10,0]])==='los8,zurueck308','Fahrt erkannt: Beginn und Ende');
 ok(run([[0,10,0],[60,120,1.4],[120,200,1.4],[180,260,1.3],[240,120,1.4],[300,20,0]])==='','Zu Fuß zählt nicht');
 ok(run([[0,10,0],[8,400,30,300],[16,12,0],[24,180,9,20],[32,15,0]])==='','GPS-Sprünge zählen nicht');
 ok(run([[0,10,0],[8,160,null],[16,260,null],[24,380,null],[60,50,null],[68,30,null]]).startsWith('los'),'Geht auch ohne Tempo vom GPS');
 autoDone=false;click('[data-act=close]');w.location.hash='einstellungen';await wait(40);ok(/noch nicht eingerichtet/.test(d.querySelector('#geoCard').textContent),'Einstellung Probefahrten erkennen');
 w.__geoPos={latitude:H.lat,longitude:H.lon,accuracy:80,time:Date.now()};click('[data-act=geohome]');await wait(400);ok(!w.localStorage.getItem('wa-geo'),'Ungenauer Standort wird nicht gespeichert');
 w.__geoPos.accuracy=9;click('[data-act=geohome]');await wait(400);ok(JSON.parse(w.localStorage.getItem('wa-geo')).lat===H.lat&&Object.keys(w.__geo).length===0,'Werkstatt gespeichert, ohne Auftrag keine Ortung');w.__geoPos=null;
 w.location.hash='stempeluhr';await wait(40);if(d.querySelector('[data-act=clkweiter]')){click('[data-act=clkweiter]');await wait(120)}
 {const c=w.eval('clockDoc')();c.events=c.events.filter(e=>Date.parse(e.at)<=Date.now()&&e.k!=='ende')}
 w.location.hash='reparatur';await wait(30);click('[data-act=repnew]');await wait(30);{const q=d.querySelector('#rf');q.elements.plate.value='BOR-GP 5';q.querySelector('input[name=cat][value=Bremsen]').checked=true;click('[data-act=rsave]')}await wait(250);
 const V=async()=>(await docs('visits')).map(x=>({id:x.id,...x.data})).find(x=>x.order?.plate==='BOR-GP 5');let x=await V();if(!(x.times||[]).some(t=>!t.e)){click('#om [data-act=dwdone]');await wait(40);click('#dwTimer [data-act=tstart]');await wait(150);x=await V()}
 const ids=Object.keys(w.__geo);ok(ids.length===1&&/automatisch/.test(w.__geo[ids[0]].o.backgroundMessage),'Auftrag läuft – Ortung an, genau einmal');
 // laufenden Auftrag um 20 min zurückdatieren, dann Fahrt abspielen
 if(d.querySelector('#om')){click('#om [data-act=dwdone]');await wait(40)}click('[data-act=close]');
 const f=w.__geo[ids[0]].f;const base=Date.now()+1000;const P=async(sec,m,spd)=>{f({latitude:at(m).lat,longitude:H.lon,accuracy:12,speed:spd,time:base+sec*1000});await wait(60)};
 await P(0,10,0);await P(8,60,6);await P(16,170,9);await P(24,260,10);x=await V();ok(x.times[x.times.length-1].k==='fahrt'&&!x.times[x.times.length-1].e&&x.times[x.times.length-1].auto==='?','Losgefahren: Probefahrt läuft von selbst');
 await P(400,200,8);await P(408,90,5);await P(416,20,2);await wait(80);x=await V();const ft=x.times.find(t=>t.k==='fahrt');ok(ft.e&&Math.round((Date.parse(ft.e)-Date.parse(ft.s))/1000)===400&&x.times[x.times.length-1].k==='arbeit'&&!x.times[x.times.length-1].e,'Zurück: Fahrt beendet, Werkstattzeit läuft weiter');
 ok(/Probefahrt erkannt/.test(d.querySelector('.geoask')?.textContent||''),'Nachfrage nach der Fahrt');click('.geoask [data-act=geoyes]');await wait(120);x=await V();ok(!d.querySelector('.geoask')&&x.times.find(t=>t.k==='fahrt').auto==='ja','Fahrt bestätigt');
 await P(1000,10,0);await P(1008,170,9);await P(1016,260,10);await P(1400,90,5);await P(1408,20,2);await wait(80);click('.geoask [data-act=geono]');await wait(120);x=await V();ok(x.times.filter(t=>t.k==='fahrt').length===1&&x.times.length===3,'Abgelehnte Fahrt wird Werkstattzeit');
 w.location.hash='start';await wait(40);click('[data-act=tpause]');await wait(150);ok(Object.keys(w.__geo).length===0,'Auftrag angehalten – Ortung aus');w.eval('clockDoc')().events.push({k:'ende',at:new Date(Date.now()+36e5).toISOString()});autoDone=true}
// Design umschalten
{w.location.hash='start';await wait(30);ok(d.documentElement.dataset.design==='m'&&!!d.querySelector('.hero2 .mcar')&&!!d.querySelector('.leds'),'Design M Motorsport ist Standard');ok(d.querySelectorAll('#bottom a').length===4&&!d.querySelector('#bottom .cam')&&fs.existsSync(root+'/'+d.querySelector('.hero2 img.mein').getAttribute('src')),'Eigenes Auto auf der Startseite, untere Leiste ohne Kamera');
 w.location.hash='einstellungen';await wait(30);click('[data-act=design][data-k=klassisch]');await wait(20);ok(d.documentElement.dataset.design==='klassisch'&&w.localStorage.getItem('wa-design')==='"klassisch"','Zurück auf Klassisch, gespeichert');
 w.location.hash='start';await wait(30);ok(!d.querySelector('.mcar')&&!d.querySelector('.leds')&&!!d.querySelector('#bottom .cam'),'Klassisch ohne M-Teile, mit Kamera-Taste');w.location.hash='einstellungen';await wait(30);click('[data-act=design][data-k=m]');await wait(20);ok(d.documentElement.dataset.design==='m','Wieder M Motorsport')}
// Garage: Auto je Marke
{const g={markeOf:w.eval('markeOf'),autoHtml:w.eval('autoHtml')};ok(g.markeOf('VOLKSWAGEN-VW')==='vw'&&g.markeOf('Mercedes-Benz')==='mercedes'&&g.markeOf('ŠKODA')==='skoda'&&g.markeOf('CITROËN')==='citroen'&&g.markeOf('FORD (D)')==='ford'&&g.markeOf('BMW')==='bmw'&&g.markeOf('MINI')==='mini'&&g.markeOf('Mitsubishi')==='mitsubishi'&&g.markeOf('')===''&&g.markeOf('Traktor')==='','Garage: Marken erkannt');
 ok('vw mercedes audi ford opel skoda cupra seat renault peugeot citroen toyota hyundai kia fiat alfa mazda volvo porsche mini nissan honda dacia tesla suzuki mitsubishi smart'.split(' ').every(k=>{const h=g.autoHtml({make:k==='alfa'?'Alfa Romeo':k});return h.includes('data-marke="'+k+'"')&&!/NaN|undefined/.test(h)}),'Garage: jedes Auto gezeichnet');ok(/mein-auto/.test(g.autoHtml({make:'BMW'}))&&/mcar garage/.test(g.autoHtml({})),'Garage: BMW = eigenes Foto, ohne Marke = Coupé');}
// Gelernt
w.location.hash='start';await wait(30);click('[data-act=hometab][data-t=wissen]');await wait(20);ok(/Hier trägst du ein, was dir beigebracht wird/.test(d.querySelector('#view').textContent),'Reiter Gelernt');
click('[data-act=wnew]');await wait(30);{const f=d.querySelector('#wf');f.elements.title.value='RDKS anlernen VW';f.elements.cat.value='Reifen';
 d.querySelector('#wSteps textarea[data-i="0"]').value='Diagnosegerät anschließen';click('[data-act=wphoto2][data-i="0"]');await wait(120);ok(d.querySelectorAll('#wSteps img').length===1,'Foto im Schritt');
 click('[data-act=wstepadd]');await wait(20);ok(d.querySelector('#wSteps textarea[data-i="0"]').value==='Diagnosegerät anschließen','Text bleibt beim Hinzufügen erhalten');d.querySelector('#wSteps textarea[data-i="1"]').value='Sensoren einzeln auslösen';
 click('[data-act=wsave]');await wait(150);}
{const wd=(await docs('wissen'))[0];ok(wd&&wd.data.steps.length===2&&wd.data.steps[0].photos.length===1&&wd.data.createdBy==='Kevin Klein','Gelerntes mit 2 Schritten und Foto gespeichert');
 ok(/1\s*Diagnosegerät anschließen/.test(d.querySelector('#mb').textContent.replace(/\s+/g,' '))||/Diagnosegerät anschließen/.test(d.querySelector('#mb').textContent),'Ansicht zeigt Schritte');click('[data-act=close]');await wait(20);
 ok(/RDKS anlernen VW/.test(d.querySelector('#view').textContent)&&/2 Schritte · 1 Foto/.test(d.querySelector('#view').textContent),'Liste zeigt Eintrag');
 const q=d.querySelector('#wq');q.value='sensoren';q.dispatchEvent(new w.Event('input',{bubbles:true}));await wait(20);ok(/RDKS anlernen VW/.test(d.querySelector('#view').textContent),'Suche findet Text in Schritten');
 const q2=d.querySelector('#wq');q2.value='bremse';q2.dispatchEvent(new w.Event('input',{bubbles:true}));await wait(20);ok(/Nichts gefunden/.test(d.querySelector('#view').textContent),'Suche ohne Treffer');}
// Andere Arbeiten (Schulung, Montage) bei „Heute gemacht“
w.location.hash='auftraege';await wait(30);click('[data-act=xnew]');await wait(30);
{const f=d.querySelector('#xf');ok(!!f&&f.querySelector('input[name=xh][value=Jonas]').checked,'Andere Arbeit: Formular, Tageshelfer vorausgewählt');
 click('[data-act=xkind][data-k="Schulung / Einweisung"]');await wait(10);ok(f.elements.title.value==='Schulung vom Chef'&&f.elements.kind.value==='Schulung / Einweisung','Art Schulung gewählt, Text vorgeschlagen');
 f.elements.from.value='07:30';f.elements.to.value='08:00';click('[data-act=xsave]');await wait(120);}
click('[data-act=xnew]');await wait(30);{const f=d.querySelector('#xf');click('[data-act=xkind][data-k="Montage / Umbau"]');f.elements.title.value='Für den neuen Achsmessstand an die Bühne montiert';f.elements.details.value='Ausrichten, Bohren, Gewinde schneiden';f.elements.mins.value='150';
 f.querySelector('input[name=xh][value=Jonas]').checked=false;click('[data-act=xphoto]');await wait(120);ok(d.querySelectorAll('#xPh img').length===1,'Foto bei anderer Arbeit');click('[data-act=xsave]');await wait(150);}
{const xs=await docs('extra');ok(xs.length===2&&xs.some(x=>x.data.kind==='Montage / Umbau'&&x.data.photos.length===1&&x.data.mins===150&&!x.data.helpers.length)&&xs.some(x=>x.data.helpers.includes('Jonas')),'2 andere Arbeiten gespeichert');
 const vt=d.querySelector('#view').textContent;ok(/Schulung vom Chef/.test(vt)&&/Achsmessstand/.test(vt)&&/Gewinde schneiden/.test(vt)&&/07:30–08:00 Uhr/.test(vt),'Andere Arbeiten unter „Heute gemacht“ sichtbar');}
w.location.hash='statistik';await wait(40);{const vt=d.querySelector('#view').textContent;ok(/2<\/b> andere Arbeiten|2 andere Arbeiten/.test(vt)&&/Achsmessstand/.test(vt)&&/2 h 30 min/.test(vt)&&/h \d\d min erfasste Zeit/.test(vt),'Statistik zählt andere Arbeiten und Zeit')}
click('[data-act=xedit]');await wait(30);click('[data-act=xdel]');await wait(20);click('[data-act=yes]');await wait(80);ok((await docs('extra')).length===1,'Andere Arbeit löschen');
// Auftrag ansagen + offene Fragen + zweite Ansage bei „Gemachte Arbeit“
w.location.hash='start';await wait(30);click('[data-act=hometab][data-t=reifen]');await wait(20);click('[data-act=voiceopen]');await wait(20);
w.__say='8 Uhr Kennzeichen aha K62 Name klein vier Reifen erneuern';click('[data-act=vmic]');await wait(80);
ok(/AH-K 62/.test(d.querySelector('#vPrev').textContent)&&/Klein/.test(d.querySelector('#vPrev').textContent),'Ansage: Kennzeichen und Name erkannt');
click('[data-act=vtake]');await wait(40);{const f=d.querySelector('#af');ok(f.elements.time.value==='08:00'&&f.elements.plate.value==='AH-K 62'&&f.elements.name.value==='Klein'&&f.elements.qty.value==='4'&&f.querySelector('input[name=job][value=neu]').checked,'Ansage füllt den Auftrag');}
click('[data-act=asave]');await wait(200);ok(/Wo liegen die neuen Reifen/.test(d.querySelector('#mb').textContent)&&/Alte Reifen/.test(d.querySelector('#mb').textContent),'Offene Fragen bei Gemachte Arbeit');
click('[data-act=oqa][data-k=neuWo][data-v=Vorbereitung]');await wait(120);ok(!/Wo liegen die neuen Reifen/.test(d.querySelector('#mb').textContent)&&/Vorbereitung/.test(d.querySelector('#mb').textContent),'Frage mit einem Tipp beantwortet');
w.__say='';w.__sayQ=['Kilometerstand 53.000 Kilometer Wagenhebermodus ist drin','Luftdruck vorne 2,5 bar hinten 2,7 bar','gewuchtet alte entsorgt'];w.__srStarts=0;click('[data-act=dvmic]');await wait(1200);ok(w.__srStarts===3,'Zuhören läuft nach Pausen weiter (3 Abschnitte)');click('[data-act=dvmic]');await wait(60);ok(/53\.000 Kilometer.*Luftdruck vorne.*gewuchtet/.test(d.querySelector('#dvText').value),'Alle Abschnitte im Text: '+d.querySelector('#dvText').value);
{const f=d.querySelector('#dw');ok(f.elements.km.value==='53000'&&f.elements.druckVA.value==='2,5'&&f.elements.druckHA.value==='2,7','Zweite Ansage: km und Luftdruck eingetragen');
 ok(f.querySelector('input[name=arb][value=wheber]').checked&&f.querySelector('input[name=arb][value=wuchten]').checked&&f.querySelector('input[name=arb][value=entsorg]').checked,'Zweite Ansage: Wagenhebermodus, Wuchten, Entsorgt angekreuzt');}
click('[data-act=dwfinish]');await wait(60);ok(d.querySelector('#dw')&&!!errs.length===false,'Warnung Wagenhebermodus beim ersten Abschließen');click('[data-act=dwfinish]');await wait(150);
{const a=(await docs('visits')).find(x=>x.data.order?.plate==='AH-K 62');ok(a&&a.data.status==='erledigt'&&a.data.order.neuWo==='Vorbereitung'&&a.data.order.alt==='entsorgen'&&a.data.km===53000&&a.data.order.arb.wheber,'Auftrag mit allen Angaben abgeschlossen')}
// Handy-KI ergänzt die Ansage (Regeln haben Vorrang) und liest den Zettel
w.location.hash='start';await wait(30);click('[data-act=hometab][data-t=reifen]');await wait(20);click('[data-act=voiceopen]');await wait(30);
w.__nano='{"uhrzeit":"10:00","kennzeichen":null,"name":"Meyer","alte_reifen":"entsorgen","arbeit":["wechsel"]}';w.__say='neun Uhr RE AB 5 Räderwechsel';click('[data-act=vmic]');await wait(80);click('[data-act=vtake]');await wait(120);
{const f=d.querySelector('#af');ok(f&&f.elements.time.value==='09:00'&&f.elements.plate.value==='RE-AB 5'&&f.elements.name.value==='Meyer'&&f.elements.alt.value==='entsorgen','Handy-KI füllt nur Lücken (Name, alte Reifen), Uhrzeit aus Ansage bleibt');ok(/Handy-KI ergänzt/.test(d.querySelector('#mb').textContent),'Hinweis: von der Handy-KI ergänzt')}
click('[data-act=close]');await wait(20);
w.__nano='{"uhrzeit":"7:30","kennzeichen":"BOH XY 77","name":"Tenhagen","telefon":"0171 2345678","arbeit":["neu"],"anzahl":4,"alte_reifen":"mitnehmen"}';ocrNext='';click('[data-act=auftragcam]');await wait(200);
{const f=d.querySelector('#af');ok(f&&f.elements.time.value==='07:30'&&f.elements.plate.value==='BOH-XY 77'&&f.elements.name.value==='Tenhagen'&&f.elements.phone.value==='01712345678'&&f.elements.qty.value==='4'&&f.elements.alt.value==='mitnehmen','Zettel-Foto mit Handy-KI gelesen');ok(/mit der Handy-KI/.test(d.querySelector('#mb').textContent)&&/^file:/.test(w.__nanoImg||''),'Foto als Datei an die Handy-KI')}
click('[data-act=close]');await wait(20);w.__nano='';
w.location.hash='einstellungen';await wait(60);ok(/Handy-KI/.test(d.querySelector('#view').textContent)&&/bereit/.test(d.querySelector('#view').textContent),'Einstellungen: Handy-KI bereit');
// Reparatur: Lichtanlage
w.location.hash='start';await wait(30);click('[data-act=hometab][data-t=reparatur]');await wait(20);ok(!!d.querySelector('[data-act=repnew]'),'Reiter Reparatur: Neuer Reparaturauftrag');
click('[data-act=repnew]');await wait(30);{const f=d.querySelector('#rf');f.elements.plate.value='BOR-LI 7';f.elements.name.value='Licht Kunde';f.elements.km.value='88000';
 const c=f.querySelector('input[name=cat][value="Licht / Elektrik"]');c.checked=true;c.dispatchEvent(new w.Event('change',{bubbles:true}));f.elements.task.value='Abblendlicht links defekt';
 click('[data-act=rsave]');await wait(200);}
ok(!!d.querySelector('#rd')&&/Abblendlicht links defekt/.test(d.querySelector('#rd').textContent),'Nach dem Anlegen: Gemachte Arbeit (Reparatur)');
d.querySelector('#dwTimer [data-act=tstart]').click();await wait(80);ok(/Probefahrt/.test(d.querySelector('#dwTimer').textContent),'Zeiterfassung mit Probefahrt');
{const f=d.querySelector('#rd');f.elements.befund.value='H7 links durchgebrannt';f.elements.parts.value='1× H7 Leuchtmittel';f.querySelector('input[name=rchk][value=funktion]').checked=true;click('[data-act=rdfinish]');await wait(150);}
ok(/Noch nicht eingetragen, was gemacht wurde/.test(d.body.textContent),'Warnung ohne „Was wurde gemacht“');
{const f=d.querySelector('#rd');f.elements.done.value='Leuchtmittel getauscht, Scheinwerfer eingestellt';click('[data-act=rdfinish]');await wait(150);}
{const r=(await docs('visits')).find(x=>x.data.vehicleId==='BORLI7');ok(r&&r.data.status==='erledigt'&&r.data.order.mode==='rep'&&r.data.parts==='1× H7 Leuchtmittel'&&/Gemacht: Leuchtmittel getauscht/.test(r.data.work)&&r.data.order.kind==='Licht / Elektrik','Reparatur gespeichert und abgeschlossen');
 ok((await docs('vehicles')).find(x=>x.id==='BORLI7')?.data.km===88000,'Akte mit km angelegt')}
{const g=async()=>(await docs('visits')).find(x=>x.data.vehicleId==='BORLI7');const id=(await g()).id;w.location.hash='auftraege';await wait(40);click('[data-act=dwopen][data-id="'+id+'"]');await wait(40);click('#dwTimer [data-act=reopen]');await wait(200);
 ok((await g()).data.status==='offen'&&/abschließen/.test(d.querySelector('[data-act=rdfinish]').textContent)&&d.querySelector('#rd').elements.done.value.startsWith('Leuchtmittel'),'Reparatur weitermachen');click('[data-act=rdfinish]');await wait(150);ok((await g()).data.status==='erledigt','Reparatur wieder abgeschlossen')}
w.location.hash='akte-BORLI7';await wait(40);click('[data-act=tab][data-t=historie]');await wait(30);ok(/Reparatur.*Licht \/ Elektrik/.test(d.querySelector('#view').textContent)&&/H7 Leuchtmittel/.test(d.querySelector('#view').textContent),'Reparatur in der Historie mit Teilen');
// Niederländische Kennzeichen gelb
w.location.hash='start';await wait(20);click('[data-act=hometab][data-t=reifen]');await wait(20);click('[data-act=auftragnew]');await wait(30);d.querySelector('#af').elements.plate.value='12-ABC-3';click('[data-act=asave]');await wait(200);click('[data-act=close]');await wait(20);
w.location.hash='akte-12ABC3';await wait(40);{const pl=d.querySelector('#view .plate');ok(pl&&pl.classList.contains('nl')&&pl.querySelector('.eu').textContent.replace('★','')==='NL','NL-Kennzeichen gelb mit NL')}
w.location.hash='akte-BORLI7';await wait(40);{const pl=d.querySelector('#view .plate');ok(pl&&!pl.classList.contains('nl')&&pl.querySelector('.eu').textContent.replace('★','')==='D','Deutsches Kennzeichen weiß mit D')}
ocrNext='KENTEKEN\nGX-123-K\nVolkswagen';w.location.hash='aufnehmen';await wait(30);click('[data-act=capcam]');await wait(150);ok(/GX-123-K/.test(d.querySelector('#plIn')?.value||''),'NL-Kennzeichen per Foto erkannt: '+(d.querySelector('#plIn')?.value||''));
// Zurück-Knopf
// Schnellservice
w.location.hash='start';await wait(20);click('[data-act=hometab][data-t=schnell]');await wait(30);ok(w.location.hash==='#schnellservice','Schnellservice-Seite');click('[data-act=quicknew]');await wait(30);
{const f=d.querySelector('#rf');ok(!!f&&/Scheibenwischer/.test(f.textContent)&&/Kühlflüssigkeit/.test(f.textContent)&&!!f.querySelector('[data-act=rsavedone]'),'Schnellservice-Formular mit Kleinigkeiten');
 f.elements.plate.value='BOR-QS 7';f.querySelector('input[name=cat][value=Scheibenwischer]').checked=true;f.querySelector('input[name=cat][value="Kühlflüssigkeit prüfen / auffüllen"]').checked=true;click('[data-act=rsavedone]');await wait(150);
 const v=(await docs('visits')).map(x=>x.data).find(x=>x.order?.quick&&x.order.plate==='BOR-QS 7');ok(!!v&&v.status==='erledigt'&&v.doneAt===v.date&&/Scheibenwischer/.test(v.order.done),'Sofort erledigt gespeichert');
 ok(!d.querySelector('#rf')&&/Heute erledigt \(1\)/.test(d.querySelector('#view').textContent)&&/⚡/.test(d.querySelector('#view').textContent),'Schnellservice in Heute erledigt');}
click('[data-act=quicknew]');await wait(30);{const f=d.querySelector('#rf');f.elements.plate.value='BOR-QS 8';f.querySelector('input[name=cat][value="Leuchtmittel / Birne"]').checked=true;click('[data-act=rsave]');await wait(150);ok(!!d.querySelector('#rd')&&/Schnellservice/.test(d.querySelector('#rd').textContent),'Schnellservice offen anlegen öffnet Gemachte Arbeit');click('[data-act=close]');await wait(20);}
w.location.hash='start';await wait(20);w.location.hash='reparatur';await wait(30);ok(!/BOR-QS 8/.test(d.querySelector('#view').textContent),'Schnellservice nicht bei Reparatur');
w.location.hash='schnellservice';await wait(30);ok(/Offen \(1\)/.test(d.querySelector('#view').textContent),'Offener Schnellservice sichtbar');
// Felgen- und Ventilreparatur mit Fotos
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(30);click('[data-act=auftragnew]');await wait(40);
{const f=d.querySelector('#af');f.elements.plate.value='BOR-FV 5';const cb=k=>{const i=f.querySelector(`input[name=job][value=${k}]`);i.checked=true;i.dispatchEvent(new w.Event('change',{bubbles:true}))};
 ok(d.querySelector('#jbFelge').hidden&&d.querySelector('#jbVentil').hidden,'Felge/Ventil-Felder erst versteckt');cb('felge');cb('ventil');await wait(10);ok(!d.querySelector('#jbFelge').hidden&&!d.querySelector('#jbVentil').hidden,'Felge/Ventil-Felder sichtbar');
 f.elements.felgeWo.value='VL Bordstein';f.elements.ventilWo.value='HR undicht';click('[data-act=ajph][data-l="Felge vorher"]');await wait(120);ok(d.querySelectorAll('#jphFelge img').length===1,'Foto Felge im Formular');
 ok(!d.querySelector('#jbVentil [data-act=ajph]'),'Ventil ohne Foto-Knopf');click('[data-act=ajph][data-g="1"][data-l="Felge vorher"]');await wait(150);ok(d.querySelectorAll('#jphFelge img').length>=2,'Felgenfoto aus Galerie');click('[data-act=asave]');await wait(200);
 const v=(await docs('visits')).map(x=>x.data).find(x=>x.order?.plate==='BOR-FV 5');ok(!!v&&v.order.jobs.felge&&v.order.jobs.ventil&&v.order.felgeWo==='VL Bordstein'&&/Felgenreparatur – VL Bordstein/.test(v.work)&&/Ventilreparatur – HR undicht/.test(v.work),'Felgen-/Ventilreparatur gespeichert');
 ok(v.photos.filter(p=>p.label==='Felge vorher').length>=2&&v.photos.every(p=>p.label==='Felge vorher'),'Vorher-Fotos Felge gespeichert (Kamera + Galerie)');
 ok(!!d.querySelector('#dw [data-act=dwphoto][data-l="Felge vorher"]')&&!!d.querySelector('#dw [data-act=dwphoto][data-l="Felge nachher"]')&&!d.querySelector('#dw [data-act=dwphoto][data-l=Ventilreparatur]'),'Gemachte Arbeit: Felge vorher/nachher, kein Ventil-Foto');
 click('#dw [data-act=dwphoto][data-l="Felge nachher"]:not([data-g])');await wait(150);const v2=(await docs('visits')).map(x=>x.data).find(x=>x.order?.plate==='BOR-FV 5');ok(v2.photos.filter(p=>p.label==='Felge nachher').length===1&&/nachher/.test(d.querySelector('#dwPh').textContent),'Nachher-Foto Felge mit Beschriftung');click('[data-act=close]');await wait(20);}
// Fahrzeugart Anhänger
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(30);click('[data-act=auftragnew]');await wait(40);
{const f=d.querySelector('#af');ok(!!f.querySelector('input[name=fzart][value="Anhänger"]')&&f.querySelector('input[name=fzart][value=PKW]').checked,'Fahrzeugart wählbar, Standard PKW');
 f.elements.plate.value='BOR-AH 44';const r=f.querySelector('input[name=fzart][value="Anhänger"]');r.checked=true;r.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(10);ok(r.closest('label').classList.contains('on'),'Anhänger markiert');
 f.querySelector('input[name=job][value=wechsel]').checked=true;click('[data-act=asave]');await wait(200);click('[data-act=close]');await wait(20);
 const v=(await docs('vehicles')).map(x=>x.data).find(x=>x.plate==='BOR-AH 44');ok(v&&v.fzart==='Anhänger','Fahrzeug als Anhänger gespeichert');
 w.location.hash='start';await wait(40);ok(/Anhänger/.test(d.querySelector('#view').textContent),'Anhänger in der Liste markiert');
}
w.location.hash='schnellservice';await wait(30);click('[data-act=quicknew]');await wait(30);{const f=d.querySelector('#rf');f.elements.plate.value='BOR-AH 44';f.elements.plate.dispatchEvent(new w.Event('input',{bubbles:true}));await wait(10);ok(f.querySelector('input[name=fzart][value="Anhänger"]').checked,'Bekannter Anhänger wird vorausgewählt');click('[data-act=close]');await wait(20);}
// Akte: Gemachte Arbeiten + Drucken
{const vv=(await docs('visits')).map(x=>({id:x.id,...x.data})).find(x=>x.order?.plate==='BOR-FV 5');w.location.hash='start';await wait(40);click(`[data-act=dwopen][data-id="${vv.id}"]`);await wait(40);click('#dw [data-act=goakte]');await wait(80);
 ok(/^#akte-/.test(w.location.hash)&&d.querySelector('#modal').hidden,'Akte öffnen aus Gemachte Arbeit');const vt=d.querySelector('#view').textContent;
 ok(/Gemachte Arbeiten/.test(vt)&&/Bearbeitet von: Kevin Klein/.test(vt)&&/Felgenreparatur – VL Bordstein/.test(vt),'Akte listet gemachte Arbeiten');ok(!!d.querySelector('.repc [data-act=photo]'),'Fotos in der Akte antippbar');
 click(`[data-act=repprint][data-o="${vv.id}"]`);await wait(60);const h=w.__lastPrint||'';ok(/Ihr Auftrag wurde bearbeitet von: <b>Kevin Klein<\/b>/.test(h)&&/Felgenreparatur – VL Bordstein/.test(h)&&/BOR-FV 5/.test(h)&&!/<img/.test(h),'Druckansicht schwarz-weiß mit Aufgaben');}
// Schnellservice: Fehlerspeicher + Foto
w.location.hash='start';await wait(20);w.location.hash='schnellservice';await wait(30);click('[data-act=quicknew]');await wait(30);
{const f=d.querySelector('#rf');ok(!!f.querySelector('input[name=cat][value="Fehlerspeicher lesen"]')&&!!f.querySelector('input[name=cat][value="Fehlerspeicher löschen"]')&&!!f.querySelector('input[name=cat][value="Batterie wechseln"]'),'Fehlerspeicher lesen/löschen und Batterie wechseln wählbar');
 f.elements.plate.value='BOR-FS 1';f.querySelector('input[name=cat][value="Fehlerspeicher lesen"]').checked=true;click('[data-act=ajph][data-l=Fehlerspeicher]:not([data-g])');await wait(120);ok(d.querySelectorAll('#jphFs img').length===1,'Foto Fehlerspeicher im Formular');
 click('[data-act=rsave]');await wait(200);const v=(await docs('visits')).map(x=>x.data).find(x=>x.order?.plate==='BOR-FS 1');ok(v&&v.photos.length===1&&v.photos[0].label==='Fehlerspeicher','Fehlerspeicher-Foto gespeichert');
 ok(!!d.querySelector('#rd [data-act=dwphoto][data-l=Fehlerspeicher]'),'Gemachte Arbeit: Foto Fehlerspeicher');click('[data-act=close]');await wait(20);}
// Polnisches Kennzeichen
w.location.hash='start';await wait(20);w.location.hash='schnellservice';await wait(30);click('[data-act=quicknew]');await wait(30);
{const f=d.querySelector('#rf');f.elements.plate.value='SK- 767-WY';f.querySelector('input[name=cat][value="Scheibenwischer"]').checked=true;click('[data-act=rsavedone]');await wait(200);w.location.hash='start';await wait(40);
 const pl=[...d.querySelectorAll('.plate')].find(e=>/767/.test(e.textContent));ok(pl&&pl.classList.contains('pl')&&/PL/.test(pl.querySelector('.eu').textContent)&&pl.querySelector('b').textContent==='SK 767WY','Polnisches Kennzeichen erkannt: '+(pl&&pl.textContent));
 const de=[...d.querySelectorAll('.plate')].find(e=>/BOR/.test(e.textContent));ok(!de||/D/.test(de.querySelector('.eu').textContent),'Deutsches bleibt D');}
// Kennzeichen nachträglich ändern
{const vv=(await docs('vehicles')).map(x=>({id:x.id,...x.data})).find(x=>x.plate==='BOR-FV 5');const vis=(await docs('visits')).map(x=>({id:x.id,...x.data})).filter(x=>x.vehicleId===vv.id).length;
 w.location.hash='akte-'+vv.id;await wait(40);click(`[data-act=vehedit][data-id="${vv.id}"]`);await wait(30);const f=d.querySelector('#vf');ok(!f.elements.plate.readOnly,'Kennzeichen-Feld ist beschreibbar');f.elements.plate.value='BOR-FV 55';click('[data-act=vehsave]');await wait(250);
 const V=(await docs('vehicles')).map(x=>({id:x.id,...x.data}));ok(!V.find(x=>x.id===vv.id)&&V.find(x=>x.id==='BORFV55')?.plate==='BOR-FV 55'&&w.location.hash==='#akte-BORFV55','Kennzeichen geändert, Akte umgezogen');
 const vs=(await docs('visits')).map(x=>x.data).filter(x=>x.vehicleId==='BORFV55');ok(vs.length===vis&&vs.every(x=>!x.order||x.order.plate==='BOR-FV 55'),'Aufträge hängen an der neuen Akte');
 // in vorhandene Akte zusammenführen
 click('[data-act=vehedit][data-id="BORFV55"]');await wait(30);d.querySelector('#vf').elements.plate.value='BOR-AH 44';click('[data-act=vehsave]');await wait(250);const V2=(await docs('vehicles')).map(x=>({id:x.id,...x.data}));
 ok(!V2.find(x=>x.id==='BORFV55')&&(await docs('visits')).filter(x=>x.data.vehicleId==='BORAH44').length>=vis+1,'Doppelte Akte zusammengeführt');}
// Zusätzliche Arbeiten (Achsvermessung) im Reifenauftrag
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(30);click('[data-act=auftragnew]');await wait(40);
{const f=d.querySelector('#af');f.elements.plate.value='AH-CM 66';for(const k of ['neu','felgeneu']){const i=f.querySelector(`input[name=job][value=${k}]`);i.checked=true;i.dispatchEvent(new w.Event('change',{bubbles:true}))}await wait(10);
 ok(!d.querySelector('#jbFelgeneu').hidden,'Neue Felge wählbar');f.elements.felgeNeuWo.value='1× VL';click('[data-act=asave]');await wait(200);
 const dw=d.querySelector('#dw');ok(!!dw&&!!dw.querySelector('details.av input[name=zus][value="Achsvermessung – Eingangsvermessung"]')&&!!dw.querySelector('input[name=zus][value="Bremsen"]')&&!!dw.querySelector('input[name=zus][value="Fehlerspeicher lesen"]'),'Gemachte Arbeit: Zusätzliche Arbeiten aus Reparatur/Schnellservice');
 dw.querySelector('input[name=zus][value="Achsvermessung – Eingangsvermessung"]').checked=true;dw.elements.zusTxt.value='Spurstangenkopf links';click('[data-act=dwsave]');await wait(200);
 const v=(await docs('visits')).map(x=>x.data).find(x=>x.order?.plate==='AH-CM 66');ok(v&&v.order.zus.includes('Achsvermessung – Eingangsvermessung')&&v.order.zusTxt==='Spurstangenkopf links'&&v.order.jobs.felgeneu,'Zusatzarbeit gespeichert');
}
// Mischbereifung
w.location.hash='start';await wait(20);w.location.hash='reifen';await wait(30);click('[data-act=auftragnew]');await wait(40);
{const f=d.querySelector('#af');f.elements.plate.value='BOR-MX 1';const i=f.querySelector('input[name=job][value=neu]');i.checked=true;i.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(10);
 ok(d.querySelector('#jbMix').hidden,'Mischbereifung erst zu');ok(!!f.querySelector('select[name=neuWo] option[value=kunde]'),'Neue Reifen: bringt Kunde mit');ok(w.getComputedStyle(d.querySelector('#jbMix')).display==='none','Mischbereifung-Felder wirklich unsichtbar');const mx=f.querySelector('input[name=mix]');mx.checked=true;mx.dispatchEvent(new w.Event('change',{bubbles:true}));await wait(10);ok(!d.querySelector('#jbMix').hidden,'Mischbereifung aufklappbar');
 f.elements.specVA.value='175, 55, 20';f.elements.specHA.value='195 50 20';f.elements.spec.value='Michelin';click('[data-act=asave]');await wait(200);
 const v=(await docs('visits')).map(x=>x.data).find(x=>x.order?.plate==='BOR-MX 1');ok(v&&v.order.mix&&v.order.specVA==='175/55 R20'&&v.order.specHA==='195/50 R20'&&v.order.qty===4,'Mischbereifung gespeichert');
 ok(/VA 2× 175\/55 R20 · HA 2× 195\/50 R20 · Michelin/.test(v.work),'Auftragstext mit VA/HA: '+v.work);
 click('#dw [data-act=dwedit]');await wait(40);const f2=d.querySelector('#af');ok(f2&&f2.elements.spec.value==='Michelin'&&f2.querySelector('input[name=mix]').checked&&f2.elements.specVA.value==='175/55 R20','Bearbeiten zeigt Mischbereifung');click('[data-act=asave]');await wait(200);
 const v3=(await docs('visits')).map(x=>x.data).find(x=>x.order?.plate==='BOR-MX 1');ok(v3.order.spec==='VA 2× 175/55 R20 · HA 2× 195/50 R20 · Michelin','Nach erneutem Speichern unverändert');click('[data-act=close]');await wait(20);}
// NL ohne Bindestriche + Land-Auswahl im Auftrag
w.location.hash='start';await wait(20);w.location.hash='schnellservice';await wait(30);click('[data-act=quicknew]');await wait(30);
{const f=d.querySelector('#rf');ok(!!f.querySelector('#landRow input[value=NL]'),'Land im Auftrag wählbar');f.elements.plate.value='GBN 12 X';f.querySelector('input[name=cat][value=Scheibenwischer]').checked=true;click('[data-act=rsavedone]');await wait(200);
 w.location.hash='start';await wait(40);const pl=[...d.querySelectorAll('.plate')].find(e=>/GBN/.test(e.textContent));ok(pl&&pl.classList.contains('nl'),'GBN 12 X als NL erkannt');}
w.location.hash='schnellservice';await wait(30);click('[data-act=quicknew]');await wait(30);
{const f=d.querySelector('#rf');f.elements.plate.value='BOR-LL 7';const r=f.querySelector('#landRow input[value=NL]');r.checked=true;r.dispatchEvent(new w.Event('change',{bubbles:true}));f.querySelector('input[name=cat][value=Scheibenwischer]').checked=true;click('[data-act=rsavedone]');await wait(200);
 const v=(await docs('vehicles')).map(x=>x.data).find(x=>x.plate==='BOR-LL 7');ok(v&&v.land==='NL','Land von Hand auf NL gesetzt');}
// Arbeitskarte (Reparatur) lesen
{const rows=[['Inspektion','Schnelldienst','Wagenpflege'],['Arbeitskarte / Werkstatt-Auftrag'],['Halsband & Schwers GmbH Master Esch 70 48691 Vreden','Nächste HU / AU','/'],['Herr','Fahrzeug-Typ','Mercedes-Benz M-CLASS'],['Fröhlich Christoph','Amtl. Kennz.','BOR-F 1771'],['Fahrzeug-Ident.-Nr.','WDC1660241A401085'],['Butenwall 13','Motor-Nr.'],['D-48691 Vreden','KBA-Nr..','1313CRU'],['Zul.-Dat.','08.07.2014'],['km-Stand','0'],['KD-Berater'],['Kunde-Mobil:','01732616293','Auftr.-Nr.','15436325','Datum 14.12.2026'],['Telefon'],['Kd.-Nr.','35461','Seite 1'],['Annahme Datum','14.12.2026'],['Pos. Nummer','Bezeichnung','Menge'],['1','Reparatur Frontscheibe']];
 const blocks=[{lines:[]}];rows.forEach((r,i)=>r.forEach((t,j)=>blocks[0].lines.push({text:t,boundingBox:{left:j*400,top:i*50,right:j*400+300,bottom:i*50+30}})));
 w.__ocrQ=[{text:rows.map(r=>r.join(' ')).join('\n'),blocks}];
 w.location.hash='start';await wait(20);w.location.hash='reparatur';await wait(30);ok(!!d.querySelector('[data-act=kartecam]'),'Reparatur: Arbeitskarte fotografieren');click('[data-act=kartecam]');await wait(250);
 const f=d.querySelector('#rf');ok(!!f,'Formular aus Arbeitskarte');ok(f.elements.plate.value==='BOR-F 1771'&&f.elements.name.value==='Christoph Fröhlich'&&f.elements.phone.value==='01732616293','Kennzeichen/Kunde/Telefon gelesen: '+f.elements.plate.value+'|'+f.elements.name.value+'|'+f.elements.phone.value);
 ok(/Reparatur Frontscheibe/.test(f.elements.task.value)&&f.querySelector('input[name=cat][value="Karosserie / Glas"]').checked,'Position + Bereich übernommen');
 ok(/WDC1660241A401085/.test(f.textContent)&&/1313 \/ CRU/.test(f.textContent)&&/15436325/.test(f.textContent)&&/Butenwall 13/.test(f.textContent),'Fahrzeugdaten angezeigt');
 click('[data-act=rsave]');await wait(250);const v=(await docs('vehicles')).map(x=>x.data).find(x=>x.plate==='BOR-F 1771');ok(v&&v.vin==='WDC1660241A401085'&&v.hsn==='1313'&&v.tsn==='CRU'&&v.ez==='2014-07-08'&&v.make==='Mercedes-Benz'&&v.model==='M-CLASS','Akte mit Fahrzeugdaten gefüllt');
 const vi=(await docs('visits')).map(x=>x.data).find(x=>x.order?.plate==='BOR-F 1771');ok(vi&&vi.order.auftrNr==='15436325'&&vi.order.kdNr==='35461','Auftrags- und Kunden-Nr. gespeichert');click('[data-act=close]');await wait(20);}
{const bv=(await docs('vehicles')).map(x=>({...x.data,id:x.id})).find(x=>x.plate==='BOR-F 1771');w.location.hash='akte-'+bv.id;await wait(40);ok(d.querySelector('.akh .garage')?.dataset.marke==='mercedes','Garage: Mercedes in der Akte');await wait(300);w.eval('render()');ok(parseFloat(d.querySelector('.garage').getAttribute('style').slice(4))<=-.3,'Garage: Neuzeichnen läuft weiter statt neu zu starten');click('.garage');await wait(20);ok(/--t:-0\.0/.test(d.querySelector('.garage').getAttribute('style')),'Garage: Antippen spielt neu ab')}
{// Windschutzscheiben + Fahrzeug-Hinweise
 const T=(sel,v)=>{const e=d.querySelector(sel);e.value=v;e.dispatchEvent(new w.Event('input',{bubbles:true}))};
 w.location.hash='scheiben';await wait(30);ok(!!d.querySelector('[data-act=glasnew]'),'Scheiben: eigene Seite');
 click('[data-act=hintnew]');await wait(20);T('#hf [name=make]','Ford');T('#hf [name=model]','Fiesta');T('#hf [name=text]','Regensensor umbauen\nLeiste vorsichtig lösen');click('[data-act=hintsave]');await wait(80);
 ok((await docs('hints')).length===1&&/Ford Fiesta/.test(d.querySelector('#view').textContent),'Hinweis gespeichert und in der Liste');
 const H=(c,a=['all','glas'])=>w.eval('hintsFor')(c,a).length;
 ok(H({make:'FORD (D)',model:'FIESTA 1.0 EcoBoost'})===1&&H({make:'Ford',model:'Focus'})===0&&H({make:'Opel',model:'Fiesta'})===0&&H({make:'Ford',model:''})===0&&H({make:'Ford',model:'Fiesta'},['all','tire'])===0,'Hinweis passt nur zum richtigen Fahrzeug und zur Arbeit');
 const M=w.eval('hintModel');ok(M('320',{model:'320d'})&&!M('A4',{model:'A45 AMG'})&&M('T-Roc',{model:'TROC'})&&M('TRoc',{model:'T-Roc'})&&!M('Ka',{model:'Kuga'})&&M('',{model:'Kuga'}),'Modellvergleich');
 autoDone=false;click('[data-act=glasnew]');await wait(30);T('#rf [name=plate]','BOR-GL 77');T('#rf [name=make]','Ford');ok(!d.querySelector('#glHints .whint'),'Nur Hersteller: noch kein Modell-Hinweis');T('#rf [name=model]','Fiesta');ok(/Regensensor umbauen/.test(d.querySelector('#glHints .whint')?.textContent||''),'Hinweis erscheint beim Eintippen');
 d.querySelector('#rf input[name=cat][value="Frontscheibe erneuern"]').checked=true;click('[data-act=rsave]');await wait(250);
 const vi=(await docs('visits')).find(x=>x.data.order?.plate==='BOR-GL 77');const ve=(await docs('vehicles')).find(x=>x.data.plate==='BOR-GL 77');ok(vi?.data.order.glas===true&&/^Windschutzscheibe/.test(vi.data.work)&&ve?.data.make==='Ford'&&ve.data.model==='Fiesta','Scheibenauftrag mit Fahrzeug gespeichert');
 ok(!!d.querySelector('#om .whint'),'Hinweis in der Auftragsauswahl');click('#om [data-act=dwinfo]');await wait(60);ok(!!d.querySelector('#oi .whint'),'Hinweis in der Arbeitsanweisung');click('.otabs [data-act=dwdone]');await wait(60);ok(!!d.querySelector('#rd .whint'),'Hinweis bei Gemachte Arbeit');if(d.querySelector('#dwTimer [data-act=tstart]')){click('#dwTimer [data-act=tstart]');await wait(80)}click('[data-act=close]');w.location.hash='start';await wait(60);const wh=d.querySelector('#view .whint'),hg=d.querySelector('#view .hgrid');ok(wh&&/Leiste vorsichtig/.test(wh.textContent)&&!!(wh.compareDocumentPosition(hg)&4),'Startseite: Hinweis zum laufenden Auftrag oben');
 w.location.hash='reparatur';await wait(30);ok(!/BOR-GL 77/.test([...d.querySelectorAll('.obtn')].map(e=>e.closest('.li').textContent).join()),'Scheibenauftrag nicht unter Reparatur');
 w.eval('orderMenu')(vi.id);await wait(20);click('#om [data-act=dwdone]');await wait(40);d.querySelector('#rd [name=done]').value='Scheibe erneuert';click('[data-act=rdfinish]');await wait(120);autoDone=true;w.location.hash='start';await wait(60);ok(!d.querySelector('#view .whint'),'Nach dem Abschließen kein Hinweis mehr oben');
 // Auftrag nur mit Kennzeichen: App fragt nach dem Fahrzeug
 ok(/Hersteller und Modell fehlen/.test(w.eval('hintBox')({id:'x',vehicleId:'gibtsnicht',order:{mode:'rep',glas:true}},true)),'Ohne Fahrzeugangabe: Aufforderung');}
w.location.hash='start';await wait(30);ok(!d.querySelector('[data-act=goback]'),'Startseite ohne Zurück');w.location.hash='fahrzeuge';await wait(30);w.location.hash='akte-BORLI7';await wait(30);
ok(!!d.querySelector('[data-act=goback]'),'Zurück-Knopf auf Unterseite');click('[data-act=goback]');await wait(40);ok(w.location.hash==='#fahrzeuge','Zurück zur vorherigen Seite');
click('[data-act=goback]');await wait(40);ok(w.location.hash==='#start','Nochmal zurück zur Startseite');
ok(errs.length===0,'keine Skriptfehler '+errs.join('; '));
console.log(fail?`${fail} Fehler`:'Alle Tests bestanden');process.exit(fail?1:0)})().catch(e=>{console.error('ABBRUCH',e);process.exit(1)});
