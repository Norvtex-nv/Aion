const KEY='aion_bank_v1',BUILD='v22';
const mkIban=()=>'BE'+String(Math.floor(Math.random()*90)+10)+' '+(Math.floor(Math.random()*9000)+1000)+' '+(Math.floor(Math.random()*9000)+1000)+' '+(Math.floor(Math.random()*9000)+1000);
const US_BANKS=[
 ['JPMorgan Chase','021000021'],['Bank of America','026009593'],['Wells Fargo','121000248'],
 ['Citibank','021000089'],['U.S. Bank','091000022'],['PNC Bank','043000096'],
 ['Capital One','051405515'],['TD Bank','031101266'],['Truist','053101121'],
 ['Fifth Third Bank','042000314'],['Citizens Bank','011500120'],['KeyBank','041001039'],
 ['Ally Bank','124003116'],['Charles Schwab Bank','121202211'],['Discover Bank','031100649'],
 ['SoFi Bank','081002038'],['Navy Federal Credit Union','256074974'],['USAA Federal Savings','314074269'],
 ['Regions Bank','062005690'],['M&T Bank','022000046'],['Huntington Bank','044000024'],
 ['BMO Harris','071000288'],['Santander Bank','011000138'],['Comerica Bank','072000326'],
 ['Zions Bank','124000054'],['First Horizon Bank','084000026']
];
const seed={users:[
 {id:'u1',role:'user',name:'Jonas Verhoeven',cust:'44719822',username:'jonas',email:'jonas@aionbank.finance',pass:'aionbank1',pin:'1234',frozen:{},
 accounts:[{id:'a1',label:'Euro account',kind:'current',cur:'EUR',iban:'BE68 5390 0754 7034',bic:'AIONBEBB',last4:'7034',open:2354.51},
 {id:'a2',label:'Dollar account',kind:'savings',cur:'USD',routing:'021000021',acct:'48291137',last4:'1137',open:8800.00}],
 payees:[{id:'p1',rail:'sepa',name:'Marta Silva',iban:'DE89 3704 0044 0532 0130 00',bic:'COBADEFFXXX'},
 {id:'p2',rail:'sepa',name:'Commune d\u2019Ixelles',iban:'BE71 0961 2345 6769',bic:'GEBABEBB'},
 {id:'p3',rail:'ach',name:'Ellie Marsh',bank:'Citibank',routing:'021000089',acct:'48291137'},
 {id:'p4',rail:'ach',name:'R. Patel — landlord',bank:'JPMorgan Chase',routing:'021000021',acct:'77319045'}],
 tx:[{id:'t1',m:'Delhaize',d:'2026-12-05',a:'a1',v:-42.18,cat:'Groceries'},{id:'t2',m:'Interest',d:'2026-11-30',a:'a2',v:12.40,cat:'Interest'},
 {id:'t3',m:'Salary — Meridian SA',d:'2026-11-28',a:'a1',v:3100.00,cat:'Income'},{id:'t4',m:'Café Belga',d:'2026-11-26',a:'a1',v:-4.35,cat:'Eating out'},
 {id:'t5',m:'STIB',d:'2026-11-25',a:'a1',v:-2.80,cat:'Transport'},{id:'t6',m:'Rent',d:'2026-11-24',a:'a1',v:-1250.00,cat:'Housing'}]},
 {id:'u2',role:'user',name:'Sofie De Clercq',cust:'44720193',username:'sofie',email:'sofie@aionbank.finance',pass:'aionbank1',pin:'1234',frozen:{},
 accounts:[{id:'b1',label:'Euro account',kind:'current',cur:'EUR',iban:'BE62 5100 0754 7061',bic:'AIONBEBB',last4:'7061',open:1120.00},
 {id:'b2',label:'Dollar account',kind:'savings',cur:'USD',routing:'021000021',acct:'66140228',last4:'0228',open:14250.00}],
 payees:[{id:'q1',rail:'sepa',name:'Marta Silva',iban:'DE89 3704 0044 0532 0130 00',bic:'COBADEFFXXX'}],
 tx:[{id:'s1',m:'Multipharma',d:'2026-12-06',a:'b1',v:-18.99,cat:'Health'},{id:'s2',m:'Salary — Northgate Studio',d:'2026-11-29',a:'b1',v:2450.00,cat:'Income'},
 {id:'s3',m:'Proximus',d:'2026-11-27',a:'b1',v:-31.00,cat:'Bills'},{id:'s4',m:'Interest',d:'2026-11-30',a:'b2',v:21.30,cat:'Interest'}]},
 {id:'u3',role:'user',name:'Mehdi Ouattara',cust:'44720648',username:'mehdi',email:'mehdi@aionbank.finance',pass:'aionbank1',pin:'1234',frozen:{},
 accounts:[{id:'c1',label:'Euro account',kind:'current',cur:'EUR',iban:'BE45 0011 6200 7741',bic:'AIONBEBB',last4:'7741',open:640.25}],
 payees:[{id:'r1',rail:'sepa',name:'Kestrel Logistics',iban:'BE29 6016 1331 9268',bic:'AIONBEBB'}],
 tx:[{id:'d1',m:'Brico',d:'2026-12-04',a:'c1',v:-86.40,cat:'Home'},{id:'d2',m:'Salary — Kestrel Logistics',d:'2026-11-28',a:'c1',v:1980.00,cat:'Income'},
 {id:'d3',m:'Q8 petrol',d:'2026-11-26',a:'c1',v:-54.10,cat:'Transport'}]},
 {id:'u0',role:'admin',name:'Administrator',cust:'00000001',username:'admin',email:'admin@aionbank.finance',pass:'aionbank1',pin:'0000',frozen:{},accounts:[],payees:[],tx:[]}]};
const branches=[
 {n:'Brussels — Centre',a:'Boulevard du Roi Albert II 6, 1000 Brussels',p:'Tel +32 2 588 21 00',h:'Mon–Fri 9:00–17:00 · Sat closed',open:true},
 {n:'Brussels — Louise',a:'Avenue Louise 149, 1050 Brussels',p:'Tel +32 2 626 21 11',h:'Mon–Fri 9:00–16:30 · Sat closed',open:true},
 {n:'
