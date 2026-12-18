'use strict';
const $=s=>document.querySelector(s);
const icons={grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',doc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',bike:'<circle cx="5" cy="17" r="4"/><circle cx="19" cy="17" r="4"/><path d="m5 17 5-9 5 9H5m9-12h3l3 12M9 8H6"/>',car:'<path d="m5 10 2-5h10l2 5m-16 5v4m18-4v4M3 15h18v-3a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2zM6 13h2m8 0h2"/>',wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 8V6l14-3m4 10h-6a2 2 0 0 1 0-4h6m-5 2h.1"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M10 3h4l.6 2.5 2.1 1.3 2.4-.7 2 3.5-1.8 1.7v2.4l1.8 1.7-2 3.5-2.4-.7-2.1 1.3L14 21h-4l-.6-2.5-2.1-1.3-2.4.7-2-3.5 1.8-1.7v-2.4L2.9 9.6l2-3.5 2.4.7 2.1-1.3z"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 6-3 7-3 9h18c0-2-3-3-3-9M10 21h4"/>',plus:'<path d="M12 5v14M5 12h14"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',check:'<path d="m5 12 5 5L20 7"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',filter:'<path d="M4 5h16l-6 7v6l-4 2V12z"/>',chevron:'<path d="m6 9 6 6 6-6"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',edit:'<path d="m4 16 13-13 4 4L8 20H4zM14 6l4 4"/>',back:'<path d="m15 6-6 6 6 6"/>',moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',camera:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="m8 6 1.5-3h5L16 6"/><circle cx="12" cy="13" r="4"/>',copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',alert:'<path d="m12 3 10 18H2zM12 9v5m0 3h.1"/>',wallet2:'<rect x="2" y="5" width="20" height="14" rx="2"/>',trend:'<path d="M4 16l5-5 4 3 7-8"/><path d="M14 6h6v6"/>',go:'<path d="m9 6 6 6-6 6"/>'};
const I=n=>'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[n]||icons.grid)+'</svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const logo=()=>'<img src="assets/logo-ace.png" alt="ACE" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{textContent:\'ACE\'}))">';
const btn=(label,attrs,icon='',pri=false)=>'<button class="btn'+(pri?' pri':'')+'" '+attrs+'>'+(icon?I(icon):'')+esc(label)+'</button>';
const goBtn=(label,to,icon='',pri=false)=>btn(label,'data-go="'+esc(to)+'"',icon,pri);
const pill=s=>'<span class="pill '+(/Quá hạn|Lỗi|Khóa|Thiếu|^Hết hạn/.test(s)?'p-bad':/Sắp|Chờ|Một phần|Cần/.test(s)?'p-warn':/Đã|Hoàn|Hoạt động|Còn trống|Hợp lệ/.test(s)?'p-good':/Đang|Mới|Giao|Hiệu lực/.test(s)?'p-info':'p-mute')+'">'+esc(s)+'</span>';
function glyph(title){
 const t=String(title||'').toLowerCase();
 if(/pin/.test(t))return 'grid';
 if(/thông báo|việc cần/.test(t))return 'bell';
 if(/ảnh|hồ sơ|cccd|gplx/.test(t))return 'camera';
 if(/app|xanh|excel/.test(t))return 'download';
 if(/xu hướng|phát sinh|trạng thái|số xe|tăng trưởng|doanh số/.test(t))return 'trend';
 if(/ô tô/.test(t))return 'car';
 if(/xe máy|phương tiện|đội xe/.test(t))return 'bike';
 if(/công nợ|phải thu|thực thu|thu tiền|phí|tiền|quyết toán|phiếu|cọc/.test(t))return 'wallet';
 if(/kỳ|lịch|ngày/.test(t))return 'cal';
 if(/bảo dưỡng|sửa|xưởng/.test(t))return 'settings';
 if(/người|tài khoản|khách/.test(t))return 'user';
 if(/hợp đồng|giấy|chi tiết/.test(t))return 'doc';
 return 'grid';
}
const head=(title,lead,actions='')=>'<div class="ph"><div class="ph-title"><span class="dash-ic">'+I(glyph(title))+'</span><div><h1>'+esc(title)+'</h1>'+(lead?'<p>'+esc(lead)+'</p>':'')+'</div></div><div class="row">'+actions+'</div></div>';
const kpis=items=>'<div class="grid kpis">'+items.map(([l,v,d,ic,to])=>{const inner='<span class="kpi-l">'+esc(l)+'</span><span class="dash-ic">'+I(ic||'grid')+'</span><strong>'+esc(v)+'</strong>'+(d?'<span class="kpi-d">'+esc(d)+'</span>':'');return to?'<button type="button" class="card kpi" data-go="'+esc(to)+'">'+inner+'</button>':'<article class="card kpi">'+inner+'</article>'}).join('')+'</div>';
const card=(title,body,extra='')=>'<section class="card">'+(title?'<div class="card-head"><h2><span class="dash-ic">'+I(glyph(title))+'</span><span>'+esc(title)+'</span></h2>'+extra+'</div>':'')+body+'</section>';
const warn=t=>'<div class="callout">'+I('alert')+'<div>'+esc(t)+'</div></div>';
const specNote=t=>'<p class="cell-sub" style="margin:8px 0 16px">'+esc(t)+'</p>';
const steps=(labels,active,box)=>'<div class="steps'+(box?' boxes':'')+'">'+labels.map((l,i)=>'<div class="step'+(i<active?' done':i===active?' active':'')+'">'+(i+1)+'. '+esc(l)+'</div>').join('')+'</div>';
const table=(cols,rows,foot)=>'<section class="card table-card"><div class="table-wrap"><table><thead><tr>'+cols.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+cols.length+'">Không có dữ liệu phù hợp.</td></tr>')+'</tbody></table></div>'+(foot?'<div class="table-footer"><span>'+esc(foot)+'</span></div>':'')+'</section>';
const link=(label,to)=>'<button class="link" data-go="'+esc(to)+'">'+esc(label)+'</button>';
const fields=list=>'<div class="form">'+list.map(([l,v,req])=>{const choices=Array.isArray(v);const locked=req==='lock';const star=(req||choices)&&!locked?' <span style="color:var(--accent-ink)">*</span>':'';const control=choices?'<select data-ui="'+esc(typeof req==='string'?req:'pinKind')+'">'+v.map(o=>'<option'+((ui[typeof req==='string'?req:'pinKind']||v[0])===o?' selected':'')+'>'+esc(o)+'</option>').join('')+'</select>':locked?'<input value="'+esc(v||'')+'" readonly tabindex="-1" aria-readonly="true">':'<input value="'+esc(v||'')+'" '+(req?'required':'')+'>';return '<div class="field'+(locked?' is-lock':'')+'"><label>'+esc(l)+star+'</label>'+control+'</div>'}).join('')+'</div>';
const upload=label=>'<label class="upload">'+I('camera')+'<strong>'+esc(label)+'</strong><small>Chụp ảnh hoặc chọn ảnh</small><input type="file" accept="image/*"></label>';
const links=items=>'<div class="grid equal">'+items.map(([t,s,to])=>'<button class="card link-card" data-go="'+esc(to)+'"><span class="dash-ic">'+I(glyph(t))+'</span><span class="link-copy"><b>'+esc(t)+'</b><span>'+esc(s)+'</span></span>'+I('go')+'</button>').join('')+'</div>';
function bars(labels,series,unit){const u=unit==null?' tr':unit;const tone=s=>s.tone==='blue'?' tone-blue':s.gold?' blue':'';const max=Math.max(1,...series.flatMap(s=>s.values));return '<div class="legend">'+series.map(s=>'<span><i class="square'+tone(s)+'"></i>'+esc(s.name)+'</span>').join('')+'</div><div class="bar-chart">'+labels.map((lb,i)=>'<div class="bar-pair">'+series.map(s=>'<i class="bar'+tone(s)+'" style="height:'+Math.max(6,Math.round(s.values[i]/max*100))+'%" data-value="'+esc(String(s.values[i])+u)+'"></i>').join('')+'</div>').join('')+'</div><div class="chart-labels">'+labels.map(l=>'<span>'+esc(l)+'</span>').join('')+'</div>'}
function salePick(key,fallback,text,list){
 const cur=ui[key]||fallback;
 return '<div class="dd"><button type="button" class="dd-btn" data-act="dd-toggle" aria-haspopup="listbox" aria-expanded="false"><b>'+esc(text)+'</b>'+I('chevron')+'</button><div class="dd-menu" role="listbox">'+list.map(([v,l])=>'<button type="button" role="option" data-act="dd-pick" data-ui="'+key+'" data-value="'+esc(v)+'"'+(cur===v?' aria-selected="true"':'')+'>'+esc(l)+'</button>').join('')+'</div></div>';
}
const saleBook={'2024':[52,54,56,58,60,62,64,66,68,70,72,74],'2025':[76,78,80,82,84,86,88,90,92,94,96,98],'2026':[80,82,84,86,88,90,92,94,96,98,101,104]};
const saleYearList=['2024','2025','2026'];
const saleMonthLabels=['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];
const saleYearOn=year=>ui['sale-y-'+year]!=='0';
function saleChart(){
 const mode=ui.saleMode||'year';
 const year=saleBook[ui.saleYear]?ui.saleYear:'2026';
 const years=mode==='year'?saleYearList.filter(saleYearOn):[year];
 const w=760,h=268,padL=52,padR=16,padT=22,padB=32;
 const max=Math.max(10,...years.flatMap(y=>saleBook[y]));
 const step=max<=40?10:20;
 let top=Math.ceil(max/step)*step;
 if(max/top>0.92)top+=step;
 const slot=(w-padL-padR)/saleMonthLabels.length;
 const X=i=>padL+slot*(i+.5);
 const Y=v=>padT+(h-padT-padB)*(1-v/top);
 const base=Y(0);
 let ticks='';
 for(let t=0;t<=top;t+=step){const yy=Y(t);ticks+='<line class="ggrid" x1="'+padL+'" y1="'+yy.toFixed(1)+'" x2="'+(w-padR)+'" y2="'+yy.toFixed(1)+'"/><text class="gaxis" x="'+(padL-8)+'" y="'+(yy+4).toFixed(1)+'" text-anchor="end">'+t+'</text>'}
 const labs=saleMonthLabels.map((lb,i)=>'<text class="glab" x="'+X(i).toFixed(1)+'" y="'+(h-10)+'" text-anchor="middle">'+lb+'</text>').join('');
 let marks='';
 if(mode==='month'){
  const bw=Math.min(22,slot*.46);
  marks=saleBook[year].map((v,i)=>{const yy=Y(v);return '<rect class="gbar y'+year+'" x="'+(X(i)-bw/2).toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(base-yy).toFixed(1)+'" rx="5"><title>'+year+' '+saleMonthLabels[i]+': '+v+' tr</title></rect><text class="gval" x="'+X(i).toFixed(1)+'" y="'+(yy-7).toFixed(1)+'" text-anchor="middle">'+v+'</text>'}).join('');
 }else{
  marks=years.map(y=>{const pts=saleBook[y].map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ');const dots=saleBook[y].map((v,i)=>'<circle class="gdot y'+y+'" cx="'+X(i).toFixed(1)+'" cy="'+Y(v).toFixed(1)+'" r="3.5"><title>'+y+' '+saleMonthLabels[i]+': '+v+' tr</title></circle>').join('');return '<polyline class="gline y'+y+'" points="'+pts+'"/>'+dots}).join('');
 }
 const legend='<div class="legend">'+years.map(y=>'<span><i class="square y'+y+'"></i>'+y+'</span>').join('')+'</div>';
 const note=mode==='year'?'So sánh các năm theo từng tháng. Đơn vị triệu đồng. Tháng 12/2026 là đã thu 104 tr. Số còn lại là minh họa.':'So sánh các tháng trong năm '+year+'. Đơn vị triệu đồng.'+(year==='2026'?' Tháng 12 là đã thu 104 tr. Các tháng khác là minh họa.':' Số minh họa.');
 return legend+'<svg class="growth" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Doanh số, đơn vị triệu đồng"><text class="gaxis" x="'+padL+'" y="14" text-anchor="end">tr</text>'+ticks+marks+labs+'</svg><p class="growth-note">'+esc(note)+'</p>';
}
function saleTools(){
 const mode=ui.saleMode||'year';
 const year=saleBook[ui.saleYear]?ui.saleYear:'2026';
 const seg='<div class="sale-seg"><button type="button" data-act="sale-mode" data-value="month" aria-selected="'+(mode==='month'?'true':'false')+'">Theo tháng</button><button type="button" data-act="sale-mode" data-value="year" aria-selected="'+(mode==='year'?'true':'false')+'">Theo năm</button></div>';
 const pick=mode==='month'?salePick('saleYear','2026','Năm '+year,saleYearList.map(y=>[y,y])):'<div class="sale-years">'+saleYearList.map(y=>'<button type="button" class="sale-year'+(saleYearOn(y)?' on':'')+'" data-act="sale-year" data-value="'+y+'" aria-pressed="'+(saleYearOn(y)?'true':'false')+'">'+y+'</button>').join('')+'</div>';
 return '<div class="sale-tools">'+seg+pick+'</div>';
}
function donut(parts,total,unit,label){let at=0;const stops=parts.map(p=>{const a=at;at+=p.n/Math.max(1,Number(total)||1)*100;return p.color+' '+a.toFixed(2)+'% '+at.toFixed(2)+'%'}).join(',');return '<div class="donut-wrap"><div class="donut" style="background:conic-gradient('+stops+')"><div class="donut-label">'+(label==null?total:label)+(unit?'<small>'+esc(unit)+'</small>':'')+'</div></div><div class="donut-legend">'+parts.map(p=>'<div class="metric-row"><span><i class="square" style="background:'+p.color+'"></i>'+esc(p.name)+'</span><b>'+p.n+'</b></div>').join('')+'</div></div>'}
function minis(rows){const max=Math.max(1,...rows.map(r=>r[1]));return rows.map(([l,n,gold])=>'<div class="metric-row"><span>'+esc(l)+'</span><b>'+esc(String(n))+'</b></div><div class="bar-mini"><span style="'+(gold?'background:var(--gold);':'')+'width:'+Math.round(n/max*100)+'%"></span></div>').join('')}
const debtSplit=()=>donut([{name:'Xe máy',n:16,color:'var(--accent)'},{name:'Ô tô',n:19,color:'var(--gold)'}],35,'','35tr đ');

const TODAY='2026-12-18';
const renters=[
 {id:'KH-0025',name:'Nguyễn Văn An',phone:'090 ••• 1234',dob:'12/05/1990',address:'Long Biên, Hà Nội',cccd:'•••••• 1234',issued:'12/05/2024',license:'•••• 3201',vehicles:3,pins:2,debt:'5.465.000 đ',status:'Đang thuê'},
 {id:'KH-0026',name:'Trần Minh Đức',phone:'091 ••• 2458',dob:'',address:'Hà Nội',cccd:'•••••• 2458',issued:'',license:'',vehicles:1,pins:1,debt:'840.000 đ',status:'Đang thuê'},
 {id:'KH-0027',name:'Lê Thu Hà',phone:'093 ••• 6821',dob:'',address:'Hà Nội',cccd:'•••••• 6821',issued:'',license:'',vehicles:2,pins:2,debt:'1.200.000 đ',status:'Đang thuê'},
 {id:'KH-0028',name:'Phạm Quốc Huy',phone:'098 ••• 3201',dob:'',address:'Hà Nội',cccd:'•••••• 3201',issued:'',license:'',vehicles:0,pins:0,debt:'0 đ',status:'Đã trả'},
 {id:'KH-0029',name:'Vũ Minh Trang',phone:'097 ••• 9945',dob:'',address:'Hà Nội',cccd:'•••••• 9945',issued:'',license:'',vehicles:1,pins:0,debt:'240.000 đ',status:'Đang thuê'}
];
const contracts=[
 {id:'HĐ-0025',renter:'Nguyễn Văn An',plates:'29A1-456.78, 29B1-214.56, 30A-456.78',pins:'2 pin',status:'Hiệu lực',assets:'3 xe, 2 pin',given:'3 / 5',back:'0 / 5',hand:'Giao một phần'},
 {id:'HĐ-0026',renter:'Trần Minh Đức',plates:'30F1-879.32',pins:'1 pin',status:'Hiệu lực',assets:'1 xe, 1 pin',given:'2 / 2',back:'0 / 2',hand:'Đã giao'},
 {id:'HĐ-0027',renter:'Lê Thu Hà',plates:'29H-879.32, 29C1-302.15',pins:'2 pin',status:'Giao một phần',assets:'2 xe, 2 pin',given:'4 / 4',back:'2 / 4',hand:'Trả một phần'},
 {id:'HĐ-0028',renter:'Phạm Quốc Huy',plates:'30G-302.15',pins:'0 pin',status:'Đã kết thúc',assets:'1 xe',given:'1 / 1',back:'1 / 1',hand:'Đã trả'},
 {id:'HĐ-0029',renter:'Vũ Minh Trang',plates:'29D1-665.12',pins:'1 pin',status:'Hiệu lực',assets:'1 xe, 1 pin',given:'0 / 2',back:'0 / 2',hand:'Chờ giao'}
];
const notices=[
 {id:'n1',type:'bike',title:'Đến hạn thu xe',who:'Nguyễn Văn An',meta:'2 xe',amount:'1.165.000 đ',to:'bike/debts/renters'},
 {id:'n2',type:'bike',title:'Quá hạn tiền pin',who:'Trần Minh Đức',meta:'Kỳ 12',amount:'300.000 đ',to:'bike/debts/pin'},
 {id:'n3',type:'car',title:'Sắp đến hạn ô tô',who:'Lê Thu Hà',meta:'20/12',amount:'4.000.000 đ',to:'car/debts'},
 {id:'n4',type:'bike',title:'Thiếu dữ liệu App',who:'Kỳ 10–16/12',meta:'Cần kiểm tra',amount:'',to:'bike/app/errors'}
];
const bikes=[
 {plate:'29A1-456.78',brand:'',model:'Honda Vision',year:'2025',color:'Trắng',price:'120.000 đ',per:'ngày',status:'Đang thuê'},
 {plate:'29B1-214.56',brand:'',model:'Honda Air Blade',year:'2025',color:'Trắng',price:'150.000 đ',per:'ngày',status:'Còn trống'},
 {plate:'30F1-879.32',brand:'',model:'Yamaha Janus',year:'2025',color:'Trắng',price:'100.000 đ',per:'ngày',status:'Bảo dưỡng'},
 {plate:'29C1-302.15',brand:'',model:'Honda Lead',year:'2025',color:'Trắng',price:'170.000 đ',per:'ngày',status:'Đang thuê'},
 {plate:'29D1-665.12',brand:'',model:'VinFast Evo',year:'2025',color:'Trắng',price:'130.000 đ',per:'ngày',status:'Còn trống'}
];
const cars=[
 {plate:'30A-456.78',brand:'',model:'Hyundai Accent',year:'2025',color:'Trắng',price:'12.000.000 đ',per:'tháng',status:'Đang thuê'},
 {plate:'30K-214.56',brand:'',model:'Toyota Vios',year:'2025',color:'Trắng',price:'12.030.000 đ',per:'tháng',status:'Còn trống'},
 {plate:'29H-879.32',brand:'',model:'Kia Sonet',year:'2025',color:'Trắng',price:'11.980.000 đ',per:'tháng',status:'Bảo dưỡng'},
 {plate:'30G-302.15',brand:'',model:'VinFast VF 5',year:'2025',color:'Trắng',price:'12.050.000 đ',per:'tháng',status:'Đang thuê'},
 {plate:'30E-665.12',brand:'',model:'Hyundai i10',year:'2025',color:'Trắng',price:'12.010.000 đ',per:'tháng',status:'Còn trống'}
];
const feeRows=[
 ['29A1-456.78','120.000 đ/ngày','25%','1.000.000 đ'],
 ['29B1-214.56','100.000 đ/ngày','20%','1.000.000 đ'],
 ['30A-456.78','12.000.000 đ/tháng','30%','3.000.000 đ'],
 ['PIN xe máy, PIN ô tô','300.000 đ/tháng','—','1.000.000 đ']
];
const bikeDebts=[
 {id:'KH-0025',name:'Nguyễn Văn An',vehicles:2,due:'17/12/2026',amount:'1.165.000 đ',status:'Đến hạn'},
 {id:'KH-0026',name:'Trần Minh Đức',vehicles:1,due:'17/12/2026',amount:'840.000 đ',status:'Chưa thu'},
 {id:'KH-0027',name:'Lê Thu Hà',vehicles:1,due:'17/12/2026',amount:'1.200.000 đ',status:'Quá hạn'},
 {id:'KH-0028',name:'Phạm Quốc Huy',vehicles:1,due:'17/12/2026',amount:'350.000 đ',status:'Một phần'},
 {id:'KH-0029',name:'Vũ Minh Trang',vehicles:1,due:'17/12/2026',amount:'240.000 đ',status:'Quá hạn'}
];
const carDebts=[
 {id:'KH-0025',name:'Nguyễn Văn An',vehicles:2,due:'20/12/2026',amount:'4.300.000 đ',status:'Đến hạn'},
 {id:'KH-0026',name:'Trần Minh Đức',vehicles:1,due:'20/12/2026',amount:'4.000.000 đ',status:'Chưa thu'},
 {id:'KH-0027',name:'Lê Thu Hà',vehicles:1,due:'20/12/2026',amount:'7.500.000 đ',status:'Quá hạn'},
 {id:'KH-0028',name:'Phạm Quốc Huy',vehicles:1,due:'20/12/2026',amount:'1.500.000 đ',status:'Một phần'},
 {id:'KH-0029',name:'Vũ Minh Trang',vehicles:1,due:'20/12/2026',amount:'4.000.000 đ',status:'Quá hạn'}
];
const debtPeople=[
 {id:'KH-0025',name:'Nguyễn Văn An',bike:'1.165.000 đ',car:'4.300.000 đ',total:'5.465.000 đ',status:'Đến hạn'},
 {id:'KH-0026',name:'Trần Minh Đức',bike:'840.000 đ',car:'4.000.000 đ',total:'4.840.000 đ',status:'Chưa thu'},
 {id:'KH-0027',name:'Lê Thu Hà',bike:'1.200.000 đ',car:'7.500.000 đ',total:'8.700.000 đ',status:'Quá hạn'},
 {id:'KH-0028',name:'Phạm Quốc Huy',bike:'350.000 đ',car:'1.500.000 đ',total:'1.850.000 đ',status:'Một phần'},
 {id:'KH-0029',name:'Vũ Minh Trang',bike:'240.000 đ',car:'4.000.000 đ',total:'4.240.000 đ',status:'Quá hạn'}
];
const bikePeriods=[
 ['14–16/12','Nguyễn Văn An','29A1-456.78','17/12/2026','360.000 đ','Đã thu'],
 ['17–23/12','Trần Minh Đức','29B1-214.56','17/12/2026','840.000 đ','Đến hạn'],
 ['17–23/12','Lê Thu Hà','30F1-879.32','17/12/2026','840.000 đ','Chưa thu'],
 ['17–23/12','Phạm Quốc Huy','29C1-302.15','17/12/2026','720.000 đ','Một phần'],
 ['17–23/12','Vũ Minh Trang','29D1-665.12','17/12/2026','840.000 đ','Quá hạn']
];
const carPeriods=[
 ['10–19/12','Nguyễn Văn An','30A-456.78','20/12/2026','4.000.000 đ','Đến hạn'],
 ['10–19/12','Trần Minh Đức','30K-214.56','20/12/2026','4.000.000 đ','Đã thu'],
 ['10–19/12','Lê Thu Hà','29H-879.32','20/12/2026','4.000.000 đ','Chưa thu'],
 ['10–19/12','Phạm Quốc Huy','30G-302.15','20/12/2026','4.000.000 đ','Một phần'],
 ['10–19/12','Vũ Minh Trang','30E-665.12','20/12/2026','4.000.000 đ','Quá hạn']
];
const pinPeriodsRows=[
 ['12/2026','Nguyễn Văn An','1 pin','05/12/2026','175.000 đ','Đã thu'],
 ['12/2026','Trần Minh Đức','2 pin','05/12/2026','300.000 đ','Quá hạn'],
 ['12/2026','Lê Thu Hà','1 pin','05/12/2026','175.000 đ','Chưa thu'],
 ['12/2026','Phạm Quốc Huy','2 pin','05/12/2026','300.000 đ','Đã thu'],
 ['12/2026','Vũ Minh Trang','1 pin','05/12/2026','175.000 đ','Một phần']
];
const financeWeeks={labels:['01–07','08–14','15–21','22–31'],arise:[53,58,64,70],got:[46,50,54,60]};

const navGroups=[
 {name:'Tổng quan',icon:'grid',id:'dashboard',children:[['Dashboard','dashboard']]},
 {name:'Người thuê',icon:'user',id:'renters'},
 {name:'Hợp đồng',icon:'doc',id:'contracts',children:[['Danh sách hợp đồng','contracts'],['Giao xe','handover/give'],['Trả xe','handover/return']]},
 {name:'Xe máy',icon:'bike',id:'bike',children:[['Tổng quan','bike/overview'],['Phương tiện','bike/vehicles'],['Công nợ','bike/debts'],['Thông báo đến hạn','bike/notifications'],['Bảo dưỡng','bike/maintenance'],['Xanh SM','bike/app']]},
 {name:'Ô tô',icon:'car',id:'car',children:[['Tổng quan','car/overview'],['Phương tiện','car/vehicles'],['Công nợ','car/debts'],['Thông báo đến hạn','car/notifications'],['Bảo dưỡng','car/maintenance'],['Xanh SM','car/app']]},
 {name:'Tài chính tổng hợp',icon:'wallet',id:'finance',children:[['Dashboard','finance/overview'],['Công nợ','finance/debts'],['Xanh SM','finance/app']]},
 {name:'Hệ thống',icon:'settings',id:'settings',children:[['Cài đặt lịch thu','settings/schedule'],['Phí quá hạn','settings/penalty'],['Cấu hình App','settings/app'],['Người dùng','settings/users'],['Phân quyền','settings/roles'],['Mật khẩu','settings/password'],['Nhật ký','settings/logs']]}
];
const roleAccess={
 'Admin':null,
 'Nhân viên xe máy':['renters','contracts','handover','bike','settings/password','notifications'],
 'Nhân viên ô tô':['renters','contracts','handover','car','settings/password','notifications'],
 'Nhân viên xe máy & ô tô':['renters','contracts','handover','bike','car','settings/password','notifications']
};
const loginAlias={'admin.an':'admin','duc.tm':'xemay','ha.lt':'oto','trang.vm':'xemayoto','huy.pq':'bikhoa'};
const staffAccounts={
 'admin':{name:'Nguyễn Văn An',role:'Admin',status:'Hoạt động'},
 'xemay':{name:'Trần Minh Đức',role:'Nhân viên xe máy',status:'Hoạt động'},
 'oto':{name:'Lê Thu Hà',role:'Nhân viên ô tô',status:'Hoạt động'},
 'xemayoto':{name:'Vũ Minh Trang',role:'Nhân viên xe máy & ô tô',status:'Hoạt động'},
 'bikhoa':{name:'Phạm Quốc Huy',role:'Nhân viên xe máy',status:'Bị khóa'}
};
let role='Admin', session=false, route='dashboard', readIds=[];
let ui={month:'Tháng 12/2026',type:'Tất cả loại xe',from:'01/12/2026',to:'18/12/2026'};
try{session=localStorage.getItem('ace-session')==='1';role=localStorage.getItem('fleet-role')||'Admin';readIds=JSON.parse(localStorage.getItem('ace-notifications-read')||'[]')}catch(e){session=false;readIds=[]}
if(session&&!(role in roleAccess)){session=false;role='Admin'}
function saveRead(){try{localStorage.setItem('ace-notifications-read',JSON.stringify(readIds))}catch(e){}}
function roleOk(to){if(role==='Admin')return true;const allow=roleAccess[role];if(!allow)return false;const path=String(to||'').split('?')[0];return allow.some(p=>path===p||path.startsWith(p+'/'))}
function roleHome(){if(role==='Nhân viên ô tô')return'car/overview';if(role==='Nhân viên xe máy'||role==='Nhân viên xe máy & ô tô')return'bike/overview';return'dashboard'}
function visibleNotices(){return notices.filter(n=>roleOk(n.to))}
function unread(){return visibleNotices().filter(n=>!readIds.includes(n.id)).length}
function mainGroup(){if(route==='dashboard')return'dashboard';if(route==='notifications')return'notifications';if(route.startsWith('renters'))return'renters';if(route.startsWith('contracts')||route.startsWith('handover'))return'contracts';return route.split('/')[0]}
function activeChild(to){return route===to||route.startsWith(to+'/')}
function navKids(g){const kids=g.children||[];return role==='Admin'?kids:kids.filter(([,t])=>roleOk(t))}
function navMarkup(){return navGroups.filter(g=>role==='Admin'||(g.children?navKids(g).length:roleOk(g.id))).map(g=>{const on=mainGroup()===g.id;const kids=navKids(g);return '<button '+(on?'aria-current="page"':'')+' data-go="'+(kids[0]?.[1]||g.id)+'">'+I(g.icon)+esc(g.name)+'</button>'+(kids.length&&on?'<div class="sub">'+kids.map(([n,t])=>'<button '+(activeChild(t)?'aria-current="page"':'')+' data-go="'+t+'">'+esc(n)+'</button>').join('')+'</div>':'')}).join('')}
function toast(text){const el=$('#toast');el.className='toast';el.innerHTML=I('check')+esc(text);clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.textContent='',3000)}
function go(to){if(!to)return;if(!roleOk(to)){toast('Không có quyền vào màn này.');to=roleHome()}route=to;location.hash=route;document.body.classList.remove('nav-open');render();window.scrollTo(0,0)}
function findRenter(id){return renters.find(r=>r.id===id)}
function findContract(id){return contracts.find(c=>c.id===id)}

function login(){
 const saved=(()=>{try{const v=localStorage.getItem('ace-login')||'admin';return loginAlias[v]||v}catch(e){return'admin'}})();
 $('#app').innerHTML='<div class="auth"><div class="art"><div class="brand" style="color:inherit;padding:0">'+logo()+'</div><div><h2>Quản lý vận hành đơn giản hơn.</h2><p>Xe máy, ô tô và tài chính trên cùng một nền tảng.</p></div><small>Quản lý xe máy · Quản lý ô tô · Tài chính tổng hợp</small></div><div class="fm"><form class="box" id="login-form"><h1>Chào mừng trở lại</h1><p>Đăng nhập bằng tài khoản được cấp.</p><div class="field"><label>Tên đăng nhập</label><input name="user" value="'+esc(saved)+'" required></div><div class="field"><label>Mật khẩu</label><input name="pass" type="password" required></div><label class="cell-sub"><input type="checkbox" name="remember" checked> Ghi nhớ đăng nhập</label><button class="btn pri" style="width:100%;margin-top:12px">Đăng nhập</button></form></div></div>';
 $('#login-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const raw=String(f.get('user')||'').trim().toLowerCase();const user=loginAlias[raw]||raw;const acc=staffAccounts[user];if(!user||!String(f.get('pass')||'')){toast('Nhập tài khoản được cấp.');return}if(!acc){toast('Tài khoản không được cấp.');return}if(acc.status!=='Hoạt động'){toast('Tài khoản đang bị khóa.');return}role=acc.role;session=true;try{localStorage.setItem('ace-session','1');localStorage.setItem('fleet-role',role);if(f.get('remember'))localStorage.setItem('ace-login',user)}catch(err){}go(roleHome())};
}
function shell(body){
 const dot=unread()?'<span class="dot"></span>':'';
 $('#app').innerHTML='<div class="app"><aside class="sb" id="sidebar" aria-label="Main navigation"><a class="brand" href="#'+roleHome()+'">'+logo()+'<span>ACE<small>Cửa hàng ACE</small></span></a><div class="store"><div><strong>Cửa hàng ACE</strong><small>Không gian quản trị</small></div></div><nav class="nav"><div class="lbl">QUẢN TRỊ</div>'+navMarkup()+'</nav><div class="account"><button class="profile" data-act="account"><div class="av">'+(role==='Admin'?'A':'NV')+'</div><div><b>'+esc(role)+'</b><small>Demo nội bộ</small></div></button></div></aside><div class="main"><header class="tb"><button class="ib burger mobilemenu" data-burger data-act="menu" aria-label="Menu">'+I('menu')+'</button><button class="search top-search" data-act="search">'+I('search')+' Tìm kiếm <kbd>Ctrl K</kbd></button><span class="sp"></span><button class="ib" data-theme-toggle aria-label="Switch light or dark theme">'+I('moon')+'</button><button class="ib" data-go="notifications" aria-label="Thông báo">'+I('bell')+dot+'</button><button class="av" data-act="account" aria-label="Tài khoản">'+(role==='Admin'?'A':'NV')+'</button></header><main class="ct" id="content">'+body+'</main></div></div>';
}
function render(){if(!session){login();return}if(!roleOk(route)){route=roleHome();location.hash=route}shell(renderPage())}

function dashScope(){
 if(ui.type==='Xe máy')return{lead:'Xe máy',total:68,rent:46,free:18,fix:4,debt:'16 tr',bike:[46,18,4],car:null,caption:'68 xe máy',vehicles:'bike/vehicles',debts:'bike/debts',maint:'bike/maintenance'};
 if(ui.type==='Ô tô')return{lead:'Ô tô',total:32,rent:24,free:6,fix:2,debt:'19 tr',bike:null,car:[24,6,2],caption:'32 ô tô',vehicles:'car/vehicles',debts:'car/debts',maint:'car/maintenance'};
 return{lead:'Tất cả loại xe',total:100,rent:70,free:24,fix:6,debt:'35 tr',bike:[46,18,4],car:[24,6,2],caption:'68 xe máy, 32 ô tô / Thực thu 210 tr',vehicles:'',debts:'finance/debts',maint:''};
}
function drop(key,label,value,list){
 return '<div class="dd">'+(label?'<span>'+esc(label)+'</span>':'')+'<button type="button" class="dd-btn" data-act="dd-toggle" aria-haspopup="listbox" aria-expanded="false"><b>'+esc(value)+'</b>'+I('chevron')+'</button><div class="dd-menu" role="listbox">'+list.map(v=>'<button type="button" role="option" data-act="dd-pick" data-ui="'+esc(key)+'" data-value="'+esc(v)+'"'+(v===value?' aria-selected="true"':'')+'>'+esc(v)+(v===value?I('check'):'')+'</button>').join('')+'</div></div>';
}
function textOk(key, text){const q=String(ui[key]||'').trim().toLowerCase();return !q||String(text).toLowerCase().includes(q)}
function keep(key, all, value){const v=ui[key]||all;if(v===all)return true;return Array.isArray(value)?value.includes(v):value===v}
function seek(key, ph){return '<label class="flt-search">'+I('search')+'<input data-flt="'+key+'" value="'+esc(ui[key]||'')+'" placeholder="'+esc(ph)+'"></label>'}
function opts(all, values){return [all,...new Set(values.filter(Boolean))]}
function kindsOf(name){const plates=contracts.filter(c=>c.renter===name).flatMap(c=>c.plates.split(',').map(s=>s.trim()));const set=[];plates.forEach(p=>{if(bikes.some(b=>b.plate===p))set.push('Xe máy');if(cars.some(c=>c.plate===p))set.push('Ô tô')});return set}
let calOpen='';
function calPop(key){
 let cells='<span></span>';
 for(let d=1;d<=31;d++){const label=String(d).padStart(2,'0')+'/12/2026';cells+='<button type="button" data-act="date-pick" data-date="'+key+'" data-value="'+label+'"'+(label===ui[key]?' aria-selected="true"':'')+'>'+d+'</button>'}
 return '<div class="cal" role="dialog" aria-label="Chọn ngày"><b>Tháng 12/2026</b><div class="cal-week"><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span></div><div class="cal-grid">'+cells+'</div></div>';
}
function dateField(key,label){return '<div class="date-slot"><button type="button" class="date-field" data-act="date-open" data-date="'+key+'" aria-label="'+label+'" aria-expanded="'+(calOpen===key?'true':'false')+'"><span>'+esc(ui[key])+'</span>'+I('cal')+'</button>'+(calOpen===key?calPop(key):'')+'</div>'}
function datePair(){return '<div class="date-pair">'+dateField('from','Từ ngày')+'<span aria-hidden="true">–</span>'+dateField('to','Đến ngày')+'</div>'}
function dashFilterBar(){
 return '<div class="dash-toolbar">'+drop('month','Tháng',ui.month,['Tháng 12/2026'])+drop('type','Loại xe',ui.type,['Tất cả loại xe','Xe máy','Ô tô'])+'<div class="dd dates"><span>Khoảng ngày</span>'+datePair()+'</div></div>';
}
function dashKpi(label,value,icon,to,links){
 const body='<span class="dash-ic">'+I(icon)+'</span><span class="dash-kpi-l">'+esc(label)+'</span><strong>'+esc(value)+'</strong>';
 if(to)return '<button class="card dash-kpi" data-go="'+esc(to)+'">'+body+'<span class="dash-go-hint">Mở danh sách</span></button>';
 return '<div class="card dash-kpi">'+body+'<span class="dash-kpi-links">'+links.map(([n,t])=>link(n,t)).join('')+'</span></div>';
}
function dashBars(scope){
 const labels=['Đang thuê','Còn trống','Bảo dưỡng'];
 const series=[];
 if(scope.bike)series.push({name:'Xe máy',values:scope.bike,to:['bike/vehicles','bike/vehicles','bike/maintenance']});
 if(scope.car)series.push({name:'Ô tô',values:scope.car,gold:true,to:['car/vehicles','car/vehicles','car/maintenance']});
 const max=Math.max(1,...series.flatMap(s=>s.values));
 return '<div class="legend">'+series.map(s=>'<span><i class="square'+(s.gold?' blue':'')+'"></i>'+esc(s.name)+'</span>').join('')+'</div><div class="dash-chart">'+labels.map((lb,i)=>'<div class="dash-group"><div class="dash-pair">'+series.map(s=>'<button class="dash-bar'+(s.gold?' gold':'')+'" style="--bar-h:'+Math.max(18,Math.round(s.values[i]/max*100))+'%" data-go="'+s.to[i]+'" aria-label="'+esc(s.name+' '+lb+' '+s.values[i])+'"><b>'+s.values[i]+'</b></button>').join('')+'</div><span>'+esc(lb)+'</span></div>').join('')+'</div>';
}
function dashStatus(scope){
 const rows=[['Đang thuê',0,'bike/vehicles','car/vehicles'],['Còn trống',1,'bike/vehicles','car/vehicles'],['Bảo dưỡng',2,'bike/maintenance','car/maintenance']];
 const ic={'Đang thuê':'check','Còn trống':'grid','Bảo dưỡng':'settings'};
 return rows.map(([name,i,bikeTo,carTo])=>'<div class="dash-status"><span class="status-name"><span class="mini-ic">'+I(ic[name])+'</span><b>'+esc(name)+'</b></span><span class="dash-status-links">'+(scope.bike?link('Xe máy '+scope.bike[i],bikeTo):'')+(scope.car?link('Ô tô '+scope.car[i],carTo):'')+'</span></div>').join('');
}
function dashboard(){
 const s=dashScope();
 const vehicleLinks=s.vehicles?null:[['Xe máy','bike/vehicles'],['Ô tô','car/vehicles']];
 const maintLinks=s.maint?null:[['Xe máy','bike/maintenance'],['Ô tô','car/maintenance']];
 return head('Tổng quan',s.lead,btn('Bộ lọc','data-act="filter"','filter')+btn('Xuất Excel','data-act="excel"','download',true))+
 dashFilterBar()+
 '<div class="grid kpis">'+
 dashKpi('Tổng xe',String(s.total),'car',s.vehicles,vehicleLinks)+
 dashKpi('Đang thuê',String(s.rent),'check',s.vehicles,vehicleLinks)+
 dashKpi('Còn trống',String(s.free),'grid',s.vehicles,vehicleLinks)+
 dashKpi('Công nợ',s.debt,'wallet',s.debts)+
 '</div>'+
 '<div class="grid two dash-main">'+
 card('Số xe theo trạng thái',dashBars(s)+'<p class="dash-caption">'+esc(s.caption)+'</p>')+
 card('Chi tiết',dashStatus(s)+(s.bike&&s.car?'<div class="dash-status"><span class="status-name"><span class="mini-ic">'+I('wallet')+'</span><b>Thực thu</b></span><span class="dash-status-links">'+link('210 tr','finance/overview')+'</span></div>':''))+
 '</div>'+
 '<div class="dash-links">'+
 [['Người thuê','48 kết quả','renters','user'],['Hợp đồng','24 hợp đồng','contracts','doc'],['Xe máy','68 xe','bike/overview','bike'],['Ô tô','32 xe','car/overview','car'],['Công nợ','35 tr','finance/debts','wallet'],['Tài chính tổng hợp','Thực thu 210 tr','finance/overview','wallet']].map(([n,d,to,ic])=>'<button class="card dash-link" data-go="'+to+'"><span class="dash-ic">'+I(ic)+'</span><b>'+esc(n)+'</b><span>'+esc(d)+'</span>'+I('go')+'</button>').join('')+
 '</div>';
}
function noticeInitials(n){
 const src=String(n.who||n.title||'TB').trim();
 const parts=src.split(/\s+/).filter(p=>/[A-Za-zÀ-ỹ]/.test(p[0]||''));
 if(parts.length>=2)return (parts[0][0]+parts[parts.length-1][0]).toUpperCase();
 return (parts[0]||src).slice(0,2).toUpperCase();
}
function noticeRows(rows){
 return rows.map(n=>'<div class="list-row"><span class="mini-ic">'+I(glyph(n.title))+'</span><div class="notice-copy"><b>'+esc(n.title)+'</b><div class="cell-sub">'+esc(n.who)+' · '+esc(n.meta)+(n.amount?' · '+esc(n.amount):'')+'</div></div><div class="row">'+(!readIds.includes(n.id)?pill('Mới'):'')+goBtn('Xem chi tiết',n.to,'go')+btn('Đã đọc','data-act="read" data-id="'+n.id+'"','check')+'</div></div>').join('')||'<div class="empty">Không có thông báo đến hạn.</div>';
}
function notifications(){
 const rows=visibleNotices();
 return head('Thông báo','Những việc cần chú ý.',btn('Đánh dấu đã đọc','data-act="notices-read"','check'))+
 card('', rows.map(n=>'<button class="list-row notice-item" data-go="'+esc(n.to)+'"><div class="av">'+esc(noticeInitials(n))+'</div><div class="notice-copy"><b>'+esc(n.title)+'</b><span>'+esc(n.who)+' · '+esc(n.meta)+(n.amount?' · '+esc(n.amount):'')+'</span></div>'+(!readIds.includes(n.id)?pill('Mới'):'')+'</button>').join('')||'<div class="empty">Không có thông báo.</div>');
}
function dueNotices(type){
 const label=type==='bike'?'Xe máy':'Ô tô';
 const rows=notices.filter(n=>n.type===type);
 const count=test=>String(rows.filter(n=>test(n.title)).length);
 return head('Thông báo đến hạn','Phân hệ '+label+'. Chuông nhắc trước 1 ngày và mỗi ngày khi chưa hoàn tất. Thông báo không tự ghi phí phạt.',goBtn('Công nợ',type+'/debts')+btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+drop('month','Tháng',ui.month,['Tháng 12/2026'])+drop('due-type','Phân hệ',label,[label])+'</div>'+
 kpis([['Hôm nay',count(t=>t.startsWith('Đến hạn')),'việc cần thu','bell'],['Quá hạn',count(t=>t.includes('Quá hạn')),'việc quá hạn','alert'],['Sắp đến hạn',count(t=>t.includes('Sắp đến hạn')),'việc sắp đến','calendar']])+
 card('Việc cần thu', noticeRows(rows));
}
function rentersPage(){
 const changed=!!String(ui.rq||'').trim()||(ui.rs&&ui.rs!=='Tất cả')||(ui.rt&&ui.rt!=='Tất cả');
 const list=renters.filter(r=>textOk('rq',r.name+' '+r.id+' '+r.phone)&&keep('rs','Tất cả',r.status)&&keep('rt','Tất cả',kindsOf(r.name)));
 const rows=list.map(r=>[link(r.name,'renters/'+r.id),esc(r.phone),String(r.vehicles),String(r.pins),'<b class="num">'+esc(r.debt)+'</b>',pill(r.status)]);
 return head('Danh sách người thuê','',goBtn('Thêm người thuê','renters/new','plus',true)+btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+seek('rq','Tên, mã KH, SĐT, biển số')+drop('rs','Trạng thái',ui.rs||'Tất cả',opts('Tất cả',renters.map(r=>r.status)))+drop('rt','Loại xe',ui.rt||'Tất cả',['Tất cả','Xe máy','Ô tô'])+'<span class="cell-sub">'+(changed?list.length+' kết quả':'48 kết quả')+'</span>'+btn('Nhập Excel','data-act="excel"','download')+'</div>'+
 table(['Người thuê','Điện thoại','Xe thuê','Pin','Còn phải thu','Trạng thái'],rows,changed?list.length+' kết quả':'1–5 / 48 kết quả');
}
function renterForm(r){
 const x=r||renters[0];
 return head('Thêm / sửa người thuê','',goBtn('Danh sách','renters','back'))+
 card('Thông tin chi tiết',fields([['Họ và tên',x.name,1],['Số điện thoại',x.phone,1],['Ngày sinh',x.dob||'12/05/1990'],['Địa chỉ',x.address||'Long Biên, Hà Nội'],['Số CCCD',x.cccd],['Giấy phép lái xe',x.license||'•••• 3201']])+upload('Ảnh hồ sơ / CCCD / GPLX')+'<div class="row">'+btn('Hủy','data-go="renters"')+btn('Lưu người thuê','data-act="save" data-id="renters"','check',true)+'</div>');
}
function initials(name){const p=String(name).trim().split(/\s+/).filter(Boolean);const a=p[0]?p[0][0]:'';const b=p.length>1?p[p.length-1][0]:'';return (a+b).toUpperCase()}
function renterProfile(r){
 return head('Hồ sơ người thuê','',goBtn('Danh sách','renters','back')+goBtn('Cập nhật','renters/'+r.id+'/edit','edit',true))+
 '<div class="detail-top"><div class="who"><span class="av lg" aria-hidden="true">'+esc(initials(r.name))+'</span><div><h2>'+esc(r.name)+'</h2><p>'+esc(r.id)+'</p></div></div>'+pill(r.status)+'</div>'+
 card('Thông tin hồ sơ',moneyRows([['Điện thoại',r.phone],['CCCD',r.cccd],['GPLX',r.license||'•••• 3201'],['Địa chỉ',r.address||'Long Biên, Hà Nội']]))+
 '<div class="row">'+goBtn('Giấy tờ người thuê','renters/'+r.id+'/cccd','camera')+goBtn('Chi tiết xe, pin và hợp đồng','renters/'+r.id+'/detail','doc')+'</div>';
}
function renterCccd(r){
 return head('Căn cước người thuê','Chọn hoặc tải ảnh vào đúng vị trí',goBtn('Hồ sơ','renters/'+r.id,'back'))+
 card('Ảnh hai mặt căn cước','<div class="grid two">'+upload('Mặt trước CCCD')+upload('Mặt sau CCCD')+'</div>'+fields([['Số CCCD',r.cccd],['Ngày cấp',r.issued||'12/05/2024']])+btn('Lưu ảnh','data-act="save" data-id="renters/'+r.id+'"','check',true));
}
function renterTabs(r, on){
 const id=r.id;
 const items=[['Tổng quan','renters/'+id+'/detail'],['Xe & hợp đồng','renters/'+id+'/detail/assets'],['Pin','renters/'+id+'/pins'],['Lịch sử thu','renters/'+id+'/detail/payments']];
 return '<nav class="tabs">'+items.map(([l,to])=>'<button data-go="'+to+'" aria-selected="'+(on===l?'true':'false')+'">'+esc(l)+'</button>').join('')+'</nav>';
}
function renterDetail(r, tab){
 const an=r.id==='KH-0025';
 const nav=renterTabs(r, tab==='assets'?'Xe & hợp đồng':tab==='payments'?'Lịch sử thu':'Tổng quan');
 const top=head('Chi tiết người thuê','')+nav;
 if(tab==='assets'){
  const rows=an?[['29A1-456.78','Xe máy / HĐ-0025'],['29B1-214.56','Xe máy / HĐ-0025'],['30A-456.78','Ô tô / HĐ-0025'],['HĐ-0025','2 xe máy, 1 ô tô']]:[];
  return top+card('Xe và hợp đồng',rows.length?moneyRows(rows):'<p class="cell-sub">Không có dữ liệu phù hợp.</p>');
 }
 if(tab==='payments'){
  const rows=an?[['14–16/12','29A1-456.78','17/12/2026','360.000 đ','Đã thu'],['10–19/12','30A-456.78','20/12/2026','4.000.000 đ','Đến hạn'],['12/2026','1 pin','05/12/2026','175.000 đ','Đã thu']]:[];
  return top+table(['Kỳ','Tài sản','Hạn thu','Phải thu','Trạng thái'],rows.map(x=>[esc(x[0]),esc(x[1]),esc(x[2]),'<b>'+esc(x[3])+'</b>',pill(x[4])]));
 }
 const assets=an?[['29A1-456.78','Xe máy / HĐ-0025'],['29B1-214.56','Xe máy / HĐ-0025'],['30A-456.78','Ô tô / HĐ-0025']]:[];
 const pins=an?[['PIN xe máy','Lấy 14/12/2026 09:15'],['PIN ô tô','Lấy 16/12/2026 14:30']]:[];
 return top+'<h2 class="renter-who">'+esc(r.name)+' / '+esc(r.id)+'</h2>'+
  kpis([['Xe đang thuê',an?'3 xe':r.vehicles+' xe','','car'],['Pin đang thuê',an?'2 pin':r.pins+' pin','','grid'],['Còn phải thu',an?'5.465.000 đ':r.debt,'','wallet']])+
  '<div class="grid two renter-split">'+
  card('Tài sản đang thuê',assets.length?moneyRows(assets):'<p class="cell-sub">Không có dữ liệu phù hợp.</p>')+
  card('Pin đang sử dụng',(pins.length?moneyRows(pins):'<p class="cell-sub">Không có dữ liệu phù hợp.</p>')+'<div class="row">'+link('Xem lịch sử lấy / trả pin','renters/'+r.id+'/pins')+'</div>')+
  '</div>';
}
function pinHistory(r){
 const raw=[['17/12/2026 15:20','PIN ô tô','Trả pin','-125.000 đ','Bill đã tải'],['16/12/2026 14:30','PIN ô tô','Lấy pin mới','+125.000 đ','Bill đã tải'],['14/12/2026 09:15','PIN xe máy','Lấy pin mới','+175.000 đ','Bill đã tải']];
 const rows=raw.filter(x=>keep('pa','Tất cả thao tác',x[2]));
 return head('Chi tiết người thuê - lịch sử pin','Lịch sử lấy / trả pin - '+r.id,goBtn('Gán / trả pin','renters/'+r.id+'/pin','plus',true))+
 renterTabs(r,'Pin')+
 '<div class="filters">'+drop('pa','Thao tác',ui.pa||'Tất cả thao tác',opts('Tất cả thao tác',raw.map(x=>x[2])))+drop('month','Tháng',ui.month,['Tháng 12/2026'])+'</div>'+
 table(['Thời điểm','Loại pin','Thao tác','Khoản','Bill'],rows.map(x=>x.map(esc)));
}
function pinAction(r){
 return head('Gán / trả pin','',goBtn('Hồ sơ','renters/'+r.id,'back'))+
 card('Thông tin chi tiết',fields([['User ID / tên người thuê',r.id+' / '+r.name,1],['Loại thao tác','Lấy pin mới',1],['Loại pin',['PIN xe máy','PIN ô tô'],'pinKind'],['Thời điểm','16/12/2026 14:30'],['Số tiền điều chỉnh','125.000 đ'],['Ghi chú','Tăng gói pin từ 1 lên 2 pin']])+upload('Ảnh bill thanh toán')+'<div class="row">'+btn('Hủy','data-go="renters/'+r.id+'"')+btn('Lưu thao tác','data-act="save" data-id="renters/'+r.id+'/pins"','check',true)+'</div>');
}
function contractsPage(){
 const changed=!!String(ui.cq||'').trim()||(ui.ck&&ui.ck!=='Tất cả')||(ui.cs&&ui.cs!=='Tất cả');
 const list=contracts.filter(c=>textOk('cq',c.id+' '+c.renter+' '+c.plates+' '+c.pins)&&keep('ck','Tất cả',kindsOf(c.renter))&&keep('cs','Tất cả',c.status));
 const rows=list.map(c=>[link(c.id,'contracts/'+c.id),esc(c.renter),esc(c.plates),esc(c.pins),pill(c.status)]);
 return head('Danh sách hợp đồng','',goBtn('Tạo hợp đồng','contracts/new','plus',true))+
 '<div class="filters">'+seek('cq','Mã HĐ, tên, biển số, pin')+drop('ck','Loại xe',ui.ck||'Tất cả',['Tất cả','Xe máy','Ô tô'])+drop('cs','Trạng thái',ui.cs||'Tất cả',opts('Tất cả',contracts.map(c=>c.status)))+'<span class="cell-sub">'+(changed?list.length+' hợp đồng':'24 hợp đồng')+'</span>'+btn('Xuất Excel','data-act="excel"','download')+'</div>'+
 table(['Mã HĐ','Người thuê','Biển số xe','Pin','Trạng thái'],rows,changed?list.length+' hợp đồng':'1–5 / 24 hợp đồng');
}
function contractNew(step){
 const titles=['Tạo hợp đồng - thông tin chung','Tạo hợp đồng - chọn xe và pin','Tạo hợp đồng - phí dịch vụ và cọc','Tạo hợp đồng - hồ sơ & cọc'];
 const labels=['Thông tin','Tài sản','Phí & cọc','Hồ sơ'];
 const next=['contracts/new/assets','contracts/new/fees','contracts/new/files','contracts/HĐ-0025'];
 const goLabel=['Tiếp tục: chọn tài sản','Tiếp tục: phí & cọc','Tiếp tục: hồ sơ','Hoàn tất hợp đồng'];
 let body='';
 if(step===0) body=card('Thông tin chi tiết',fields([['Người thuê','KH-0025 / Nguyễn Văn An',1],['Mã hợp đồng','HĐ-0025'],['Ngày hiệu lực','14/12/2026'],['Hình thức thuê','Thuê trả trước'],['Loại hợp đồng','Thuê xe / chạy App'],['Ghi chú','Hợp đồng gồm xe máy và ô tô']]));
 if(step===1) body=contractAssetPick();
 if(step===2) body=card('Phí theo từng tài sản',table(['Tài sản','Giá thuê / kỳ','Phí App','Cọc'],feeRows.map(r=>r.map(esc)))+'<div class="totals"><b>Tổng cọc yêu cầu</b><strong>6.000.000 đ</strong></div>');
 if(step===3) body=card('Thông tin chi tiết',fields([['Mã hợp đồng','HĐ-0025'],['Tổng cọc yêu cầu','6.000.000 đ'],['Đã nhận cọc','5.000.000 đ'],['Cọc còn thiếu','1.000.000 đ'],['Hạn thu bổ sung','24/12/2026'],['Ghi chú','Hợp đồng đã ký']])+upload('Ảnh / tệp hợp đồng đã ký'));
 return head(titles[step],'',goBtn('Danh sách','contracts','back'))+steps(labels,step,true)+body+'<div class="row'+(step===1?' end':'')+'">'+(step===1?'':btn('Hủy','data-go="contracts"'))+goBtn(goLabel[step],next[step],'check',true)+'</div>';
}
const contractAssets=[['29A1-456.78','Xe máy','Honda Vision'],['29B1-214.56','Xe máy','Honda Air Blade'],['30A-456.78','Ô tô','VinFast VF 5'],['PIN xe máy','Pin','01 viên'],['PIN ô tô','Pin','01 viên']];
function contractAssetPick(){
 const live=contractAssets.filter(r=>ui['gone-'+r[0]]!=='1');
 const kind=ui.akind||'Tất cả loại tài sản';
 const shown=live.filter(r=>(kind==='Tất cả loại tài sản'||r[1]===kind)&&textOk('aq',r.join(' ')));
 const n=live.filter(r=>ui['pick-'+r[0]]!=='0').length;
 const rows=shown.map(r=>'<div class="asset-row"><input type="checkbox" data-act="asset-pick" data-id="'+esc(r[0])+'"'+(ui['pick-'+r[0]]==='0'?'':' checked')+' aria-label="Chọn '+esc(r[0])+'"><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span><span>'+esc(r[2])+'</span><button type="button" class="asset-x" data-act="asset-drop" data-id="'+esc(r[0])+'" aria-label="Bỏ '+esc(r[0])+'">'+I('close')+'</button></div>').join('');
 return '<div class="filters asset-tools">'+seek('aq','Tìm biển số, pin, dòng xe')+drop('akind','',kind,['Tất cả loại tài sản','Xe máy','Ô tô','Pin'])+btn('Thêm tài sản','data-act="asset-add"','plus',true)+'</div>'+card('','<h2 class="asset-h">Đã chọn '+n+' tài sản</h2>'+(rows||'<p class="cell-sub">Không có dữ liệu phù hợp.</p>'));
}
function contractDetail(c,tab){
 const tabs=[['Tổng quan','contracts/'+c.id],['Tài sản','contracts/'+c.id+'/assets'],['Truy thu / phụ thu','contracts/'+c.id+'/charges'],['Quyết toán','contracts/'+c.id+'/settlement']];
 const nav='<nav class="tabs">'+tabs.map(([l,to])=>'<button data-go="'+to+'" aria-selected="'+(route===to?'true':'false')+'">'+esc(l)+'</button>').join('')+'</nav>';
 let body='<div class="detail-top"><div><h2>'+esc(c.id)+'</h2><p>'+esc(c.renter)+'</p></div>'+pill(c.hand)+'</div>'+kpis([['Trạng thái',c.hand,'','check'],['Đã giao',c.given,'tài sản','car'],['Cọc đã nhận','5.000.000 đ','','wallet']])+card('Xe và pin trong hợp đồng',moneyRows([['2 xe máy, 1 ô tô','3 biển số'],['PIN xe máy, PIN ô tô','2 pin / 1 đã giao'],['Hạn thu xe và pin','Theo từng loại tài sản']]))+'<div class="row">'+goBtn('Truy thu / phụ thu','contracts/'+c.id+'/charges')+goBtn('Quyết toán & hoàn cọc','contracts/'+c.id+'/settlement')+goBtn('Giao xe','handover/give/'+c.id)+goBtn('Trả xe','handover/return/'+c.id)+goBtn('Sửa chữa / bảo dưỡng','contracts/'+c.id+'/maintenance','settings')+goBtn('Cập nhật hợp đồng','contracts/'+c.id+'/assets','edit')+'</div>';
 if(tab==='assets') body=card('Xe và pin trong hợp đồng',table(['Tài sản','Giá thuê / kỳ','Phí App','Cọc'],feeRows.map(r=>r.map(esc))));
 if(tab==='charges') body=goBtn('Thêm truy thu','contracts/'+c.id+'/charge-new','plus',true)+table(['Hạng mục','Tài sản','Số tiền','Xử lý',''],chargeRows.map((r,i)=>[link(r.name,'contracts/'+c.id+'/charge/'+i),esc(r.asset),'<b>'+esc(r.amount)+'</b>',esc(r.handle),link('Sửa','contracts/'+c.id+'/charge/'+i)]),'Tổng điều chỉnh +300.000 đ');
 if(tab==='settlement') body=card('Quyết toán HĐ-0025',moneyRows([['Cọc xe đã nhận','4.000.000 đ'],['Cọc pin đã nhận','1.000.000 đ'],['Truy thu sửa chữa','-200.000 đ'],['Truy thu phạt nguội','-150.000 đ'],['Giảm tiền thuê (bù trừ)','+50.000 đ'],['Số cọc hoàn dự kiến','4.700.000 đ']])+'<p class="cell-sub">bill_quyet_toan.jpg · Xe máy: hoàn khi hoàn tất / Ô tô: sau 21 ngày kể từ ngày trả</p>'+upload('Ảnh bill quyết toán')+btn('Xác nhận quyết toán','data-act="save"','check',true));
 return head(tab==='charges'?'Truy thu / phụ thu':tab==='settlement'?'Quyết toán hợp đồng':'Chi tiết hợp đồng',c.id+' / '+c.renter,goBtn('Danh sách','contracts','back'))+nav+body;
}
function contractMaint(c){
 const plates=c.plates.split(',').map(s=>s.trim()).filter(Boolean);
 const rows=[];
 ['bike','car'].forEach(type=>maintBook[type].forEach(r=>{if(plates.includes(r[0]))rows.push({type,r})}));
 const body=rows.map(x=>[esc(x.r[0]),esc(x.type==='bike'?'Xe máy':'Ô tô'),esc(x.r[1]),esc(x.r[2]),esc(x.r[3]),pill(x.r[4]),costCell(x.type,x.r[0])]);
 return head('Sửa chữa / bảo dưỡng',c.id+' / '+c.renter,goBtn('Hợp đồng','contracts/'+c.id,'back'))+
 (body.length?table(['Biển số','Loại','Hạng mục','Km bảo dưỡng','BD gần nhất','Trạng thái','Phiếu chi phí'],body,body.length+' lịch của '+c.id):'<div class="empty">Hợp đồng này chưa có lịch sửa chữa, bảo dưỡng.</div>');
}
function handOpen(c,mode){return mode==='give'?c.hand==='Chờ giao'||c.hand==='Giao một phần':c.hand==='Đã giao'||c.hand==='Trả một phần'||c.hand==='Giao một phần'}
function handHome(){return head('Giao nhận','Hai luồng tách riêng.')+links([['Giao xe','Hợp đồng còn tài sản chưa giao.','handover/give'],['Trả xe','Hợp đồng đã giao và còn tài sản chưa trả.','handover/return']])}
function handoverList(mode){
 const give=mode==='give';
 const q=give?'hqg':'hqr', st=give?'hsg':'hsr';
 const pool=contracts.filter(c=>handOpen(c,mode));
 const changed=!!String(ui[q]||'').trim()||(ui[st]&&ui[st]!=='Tất cả');
 const list=pool.filter(c=>textOk(q,c.id+' '+c.renter+' '+c.plates)&&keep(st,'Tất cả',c.hand));
 const rows=list.map(c=>[link(c.id,'handover/'+mode+'/'+c.id),esc(c.renter),esc(c.assets),esc(give?c.given:c.back),pill(c.hand),link(give?'Giao xe':'Trả xe','handover/'+mode+'/'+c.id)]);
 return head(give?'Giao xe':'Trả xe',give?'Chỉ hợp đồng còn tài sản chưa giao.':'Chỉ hợp đồng đã giao và còn tài sản chưa trả.',btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+seek(q,'Hợp đồng, người thuê, biển số')+drop(st,'Trạng thái',ui[st]||'Tất cả',opts('Tất cả',pool.map(c=>c.hand)))+'<span class="cell-sub">'+(changed?list.length+' kết quả':list.length+' kết quả')+'</span></div>'+
 table(['Mã HĐ','Người thuê','Tài sản',give?'Đã giao':'Đã trả','Trạng thái',''],rows,list.length+' kết quả');
}
function handoverDetail(c){
 return head('Chi tiết giao nhận','',goBtn('Giao xe','handover/give','back')+goBtn('Trả xe','handover/return','back'))+
 '<div class="detail-top"><div><h2>'+esc(c.id)+'</h2><p>'+esc(c.renter)+'</p></div>'+pill(c.hand)+'</div>'+
 card('Thông tin hồ sơ',moneyRows([['Tài sản đã giao',c.given],['Đã trả',c.back],['Lần giao gần nhất','18/12/2026'],['Tài sản chưa giao','1 xe máy, 1 pin']]))+
 '<div class="row">'+goBtn('Giao xe','handover/give/'+c.id,'car')+goBtn('Trả xe','handover/return/'+c.id,'back')+'</div>';
}
function handoverForm(c,mode){
 const give=mode==='give';
 const rows=give?[['29A1-456.78','Xe máy','Đủ điều kiện giao',1],['29B1-214.56','Xe máy','Đủ điều kiện giao',0],['30A-456.78','Ô tô','Đủ điều kiện giao',1],['PIN xe máy','Pin','Đủ điều kiện giao',1],['PIN ô tô','Pin','Đủ điều kiện giao',0]]:[['29A1-456.78','Xe máy','Đủ điều kiện trả',1],['29B1-214.56','Xe máy','Chưa giao',0],['30A-456.78','Ô tô','Đủ điều kiện trả',0],['PIN xe máy','Pin','Đủ điều kiện trả',1],['PIN ô tô','Pin','Chưa giao',0]];
 const blocked=r=>!give&&r[2]==='Chưa giao';
 const on=r=>{if(blocked(r))return false;const k=(give?'give:':'back:')+r[0];return ui[k]==null?!!r[3]:ui[k]==='1'};
 const n=rows.filter(on).length;
 const next='handover/'+(give?'give':'return')+'/'+c.id+'/photos';
 const list=rows.map(r=>'<div class="asset-row tick'+(blocked(r)?' is-lock':'')+'"><input type="checkbox" data-act="hand-pick" data-key="'+(give?'give:':'back:')+esc(r[0])+'"'+(on(r)?' checked':'')+(blocked(r)?' disabled':'')+' aria-label="Chọn '+esc(r[0])+'"><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span><span>'+esc(r[2])+'</span></div>').join('');
 return head(give?'Giao xe':'Trả xe','',goBtn('Danh sách','handover/'+(give?'give':'return'),'back'))+
 steps(['Chọn tài sản','Ảnh từng tài sản','Xác nhận'],0,true)+
 '<div class="form hand-fields"><div class="field"><label>Hợp đồng <span style="color:var(--accent-ink)">*</span></label><div class="field-ico"><input value="'+esc(c.id)+' / '+esc(c.renter)+'" readonly>'+I('search')+'</div></div><div class="field"><label>'+(give?'Ngày giao':'Ngày trả')+'</label><div class="field-ico"><input value="18/12/2026" readonly>'+I('cal')+'</div></div></div>'+
 card('','<h2 class="asset-h">'+(give?'Tick tài sản cần giao':'Tick tài sản cần trả')+'</h2>'+list)+
 '<div class="hand-foot"><p class="hand-note">'+n+' tài sản được chọn / '+(give?'Giao một phần':'Trả một phần')+'</p>'+goBtn('Tiếp tục: ảnh tài sản',next,'check',true)+'</div>';
}
function handoverPhotos(c,mode){
 const give=mode==='give';
 const items=give?[['29A1-456.78','Xe máy / Honda Vision','Ảnh giao xe máy'],['30A-456.78','Ô tô / VinFast VF 5','Ảnh giao ô tô'],['PIN xe máy','PIN xe máy','Ảnh giao pin']]:[['29A1-456.78','Xe máy / Honda Vision','Ảnh trả xe máy'],['PIN xe máy','PIN xe máy','Ảnh trả pin']];
 return head(give?'Ảnh giao xe':'Ảnh trả xe','Mỗi tài sản có ảnh và ghi chú riêng. Không dùng ảnh của luồng kia.',goBtn('Quay lại','handover/'+(give?'give':'return')+'/'+c.id,'back'))+
 steps(['Chọn tài sản','Ảnh từng tài sản','Xác nhận'],1,true)+
 items.map(([p,s,l])=>card(p,'<p class="cell-sub">'+esc(s)+'</p>'+upload(l))).join('')+
 btn(give?'Xác nhận giao xe':'Xác nhận trả xe','data-act="save" data-id="handover/'+(give?'give':'return')+'"','check',true);
}
const chargeRows=[
 {name:'Sửa chữa',asset:'29A1-456.78',amount:'+200.000 đ',handle:'Trừ cọc',base:'0 đ',op:'Cộng (+)',coef:'200.000 đ',how:'Khấu trừ cọc',why:'Hư hỏng khi trả xe'},
 {name:'Phạt nguội',asset:'30A-456.78',amount:'+150.000 đ',handle:'Trừ cọc',base:'',op:'Cộng (+)',coef:'150.000 đ',how:'Trừ cọc',why:''},
 {name:'Giảm tiền thuê',asset:'29B1-214.56',amount:'-50.000 đ',handle:'Trừ giảm',base:'',op:'Trừ (-)',coef:'50.000 đ',how:'Trừ giảm',why:''}
];
function chargeNew(c,index){
 const r=chargeRows[index]==null?chargeRows[0]:chargeRows[index];
 const editing=chargeRows[index]!=null;
 return head(editing?'Sửa truy thu':'Chi tiết hợp đồng - thêm truy thu','',goBtn('Hợp đồng','contracts/'+c.id+'/charges','back'))+
 card('Thông tin chi tiết',fields([['Hạng mục',r.name,1],['Tài sản / phạm vi',r.asset],['Số tiền gốc',r.base],['Phép tính',r.op],['Số tiền / hệ số',r.coef],['Kết quả điều chỉnh',r.amount],['Cách xử lý',r.how],['Lý do',r.why,1]])+'<div class="row">'+btn('Hủy','data-go="contracts/'+c.id+'/charges"')+btn('Lưu vào hợp đồng','data-act="save" data-id="contracts/'+c.id+'/charges"','check',true)+'</div>');
}

function fleetChip(key,text,list,icon){
 return '<div class="dd'+(key==='month'?' month-on':'')+'"><button type="button" class="dd-btn" data-act="dd-toggle" aria-haspopup="listbox" aria-expanded="false"><b>'+esc(text)+'</b>'+I(icon||'chevron')+'</button><div class="dd-menu" role="listbox">'+list.map(v=>'<button type="button" role="option" data-act="dd-pick" data-ui="'+key+'" data-value="'+esc(v)+'"'+((key==='fst'?ui.fst||'Tất cả':text)===v?' aria-selected="true"':'')+'>'+esc(v)+'</button>').join('')+'</div></div>';
}
function fleetKpis(items){return '<div class="grid kpis">'+items.map(([l,v,d])=>'<article class="card kpi fleet-kpi"><span class="kpi-l">'+esc(l)+'</span><strong>'+esc(v)+'</strong><span class="kpi-d">'+esc(d)+'</span></article>').join('')+'</div>'}
function fleetHome(type){
 const bike=type==='bike';
 const label=bike?'Xe máy':'Ô tô';
 const counts=bike?['68','46','18','4']:['32','24','6','2'];
 const status=ui.fst||'Tất cả';
 return head('Tổng quan',label)+
 '<div class="filters fleet-tools">'+fleetChip('month',ui.month,['Tháng 12/2026'],'cal')+fleetChip('store',ui.store||'Toàn bộ cửa hàng',['Toàn bộ cửa hàng'])+fleetChip('fst','Trạng thái: '+status,['Tất cả','Đang thuê','Còn trống','Bảo dưỡng'])+btn('Bộ lọc','data-act="filter"','filter')+btn('Xuất Excel','data-act="excel"','download')+'</div>'+
 fleetKpis([['Tổng xe',counts[0],'100% đội xe'],['Đang thuê',counts[1],bike?'68% sử dụng':'75% sử dụng'],['Công nợ',bike?'16 tr':'19 tr','Còn phải thu'],['Bảo dưỡng',counts[3],'Xe đang bảo dưỡng']])+
 '<div class="grid two fleet-charts">'+card('Trạng thái đội xe',donut([{name:'Đang thuê',n:+counts[1],color:'var(--fleet-rent)'},{name:'Còn trống',n:+counts[2],color:'var(--fleet-free)'},{name:'Bảo dưỡng',n:+counts[3],color:'var(--fleet-fix)'}],+counts[0],'xe'))+card('Phát sinh / thực thu theo tuần (tr đ)',bars(financeWeeks.labels,[{name:'Phát sinh',values:bike?[25,28,32,35]:[28,30,32,35]},{name:'Thực thu',values:bike?[22,24,27,31]:[24,26,27,29],tone:'blue'}]))+'</div>'+(bike?card('Doanh số theo thời gian',saleChart(),saleTools()):'');
}
function vehiclesPage(type){
 const bike=type==='bike';
 const list=bike?bikes:cars;
 const label=bike?'Xe máy':'Ô tô';
 const sk='vq-'+type, ss='vs-'+type, sb='vb-'+type;
 const changed=!!String(ui[sk]||'').trim()||(ui[ss]&&ui[ss]!=='Tất cả')||(ui[sb]&&ui[sb]!=='Tất cả');
 const shown=list.filter(v=>textOk(sk,v.plate+' '+v.model)&&keep(ss,'Tất cả',v.status)&&keep(sb,'Tất cả',v.model.split(' ')[0]));
 const rows=shown.map(v=>[link(v.plate,type+'/vehicle/'+encodeURIComponent(v.plate)),esc(v.model),esc(v.price),pill(v.status)]);
 const idle=bike?'68':'32';
 return head('Danh sách xe',label,goBtn('Thêm xe',type+'/vehicle-new','plus',true)+btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+seek(sk,'Biển số, hãng hoặc dòng xe')+drop(ss,'Trạng thái',ui[ss]||'Tất cả',opts('Tất cả',list.map(v=>v.status)))+drop(sb,'Hãng xe',ui[sb]||'Tất cả',opts('Tất cả',list.map(v=>v.model.split(' ')[0])))+'<span class="cell-sub">'+(changed?shown.length+' kết quả':idle+' kết quả')+'</span>'+goBtn('Nhập Excel',type+'/import','download')+'</div>'+
 table(['Biển số','Dòng xe',bike?'Giá thuê/ngày':'Giá thuê/tháng','Trạng thái'],rows,changed?shown.length+' kết quả':'1–5 / '+idle+' kết quả');
}
function vehicleForm(type,plate){
 const bike=type==='bike';
 const v=(bike?bikes:cars).find(x=>x.plate===plate)||(bike?bikes:cars)[0];
 return head('Thêm / sửa xe',bike?'Xe máy':'Ô tô',goBtn('Danh sách',type+'/vehicles','back'))+
 card('Thông tin chi tiết',fields([['Biển số',v.plate,1],['Hãng / dòng xe',v.model,1],['Năm sản xuất',v.year],['Màu sắc',v.color],[bike?'Giá thuê/ngày':'Giá thuê/tháng',v.price,1],['Trạng thái',v.status]])+upload('Ảnh đại diện xe')+'<div class="row">'+btn('Hủy','data-go="'+type+'/vehicles"')+btn('Lưu phương tiện','data-act="save" data-id="'+type+'/vehicles"','check',true)+'</div>');
}
function vehicleDetail(type,plate){
 const bike=type==='bike';
 const list=bike?bikes:cars;
 const v=list.find(x=>x.plate===plate)||list[0];
 return head('Chi tiết xe',bike?'Xe máy':'Ô tô',goBtn('Danh sách',type+'/vehicles','back')+goBtn('Cập nhật',type+'/vehicle/'+encodeURIComponent(v.plate)+'/edit','edit',true))+
 '<div class="detail-top"><div class="who"><span class="av lg veh" aria-hidden="true">'+I(bike?'bike':'car')+'</span><div><h2>'+esc(v.plate)+'</h2><p>'+esc(v.model)+'</p></div></div>'+pill(v.status)+'</div>'+
 card('Thông tin hồ sơ',moneyRows([['Dòng xe',v.model],['Năm sản xuất',v.year],[bike?'Giá thuê/ngày':'Giá thuê/tháng',v.price],['Hợp đồng hiện tại','HĐ-0025']]))+
 '<div class="row">'+goBtn('Thư viện ảnh xe',type+'/vehicle/'+encodeURIComponent(v.plate)+'/photos','camera')+goBtn('Giấy tờ xe',type+'/vehicle/'+encodeURIComponent(v.plate)+'/docs','doc')+'</div>';
}
function photoPage(type,plate){
 const slots=type==='car'?['Ảnh trước','Ảnh sau','Bên trái','Bên phải','Nội thất','Ảnh bổ sung']:['Ảnh trước','Ảnh sau','Bên trái','Bên phải','Yên xe','Ảnh bổ sung'];
 return head('Thư viện ảnh xe',type==='bike'?'Xe máy':'Ô tô',goBtn('Chi tiết xe',type+'/vehicle/'+encodeURIComponent(plate),'back'))+
 '<p class="cell-sub">Chọn hoặc tải ảnh vào đúng vị trí</p><div class="grid two">'+slots.map(upload).join('')+'</div>'+btn('Lưu ảnh','data-act="save" data-id="'+type+'/vehicle/'+encodeURIComponent(plate)+'"','check',true);
}
function docsPage(type,plate){
 const bike=type==='bike';
 return head('Giấy tờ xe',bike?'Xe máy':'Ô tô',goBtn('Chi tiết xe',type+'/vehicle/'+encodeURIComponent(plate),'back'))+
 card('Thông tin chi tiết',fields([['Phương tiện',plate||(bike?'29A1-456.78':'30A-456.78')],['Loại giấy tờ',bike?'Bảo hiểm':'Đăng kiểm',1],['Số giấy tờ','•••• 7251',1],['Ngày hết hạn',bike?'30/06/2027':'18/12/2026',1]])+upload('Ảnh giấy tờ')+'<div class="row">'+btn('Hủy','data-go="'+type+'/vehicles"')+btn('Lưu giấy tờ','data-act="save" data-id="'+type+'/vehicles"','check',true)+'</div>');
}
function docAlerts(type){
 const bike=type==='bike';
 const raw=bike?[['29A1-456.78','Bảo hiểm','18/12/2026','Sắp hết hạn'],['29B1-214.56','Đăng ký','21/12/2026','Sắp hết hạn'],['30F1-879.32','Bảo hiểm','12/12/2026','Hết hạn'],['29C1-302.15','Bảo hiểm','27/12/2026','Sắp hết hạn'],['29D1-665.12','Đăng ký','15/12/2026','Hết hạn']]:[['30A-456.78','Đăng kiểm','18/12/2026','Sắp hết hạn'],['30K-214.56','Bảo hiểm','21/12/2026','Sắp hết hạn'],['29H-879.32','Đăng ký','12/12/2026','Hết hạn'],['30G-302.15','Bảo hiểm','27/12/2026','Sắp hết hạn'],['30E-665.12','Đăng kiểm','15/12/2026','Hết hạn']];
 const dk='dq-'+type, dt='dt-'+type, dh='dh-'+type;
 const changed=!!String(ui[dk]||'').trim()||(ui[dt]&&ui[dt]!=='Tất cả')||(ui[dh]&&ui[dh]!=='cần xử lý');
 const rows=raw.filter(r=>textOk(dk,r[0]+' '+r[1])&&keep(dt,'Tất cả',r[1])&&keep(dh,'cần xử lý',r[3]));
 return head('Cảnh báo giấy tờ',bike?'Xe máy':'Ô tô',btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+seek(dk,'Biển số, số giấy tờ')+drop(dt,'Loại giấy tờ',ui[dt]||'Tất cả',opts('Tất cả',raw.map(r=>r[1])))+drop(dh,'Hạn',ui[dh]||'cần xử lý',['cần xử lý',...new Set(raw.map(r=>r[3]))])+'<span class="cell-sub">'+(changed?rows.length+' kết quả':'8 kết quả')+'</span></div>'+
 table(['Biển số','Giấy tờ','Hết hạn','Trạng thái'],rows.map(r=>[link(r[0],type+'/vehicle/'+encodeURIComponent(r[0])+'/docs'),esc(r[1]),esc(r[2]),pill(r[3])]),changed?rows.length+' kết quả':'1–5 / 8 kết quả');
}
function importPage(type){
 const label=type==='bike'?'xe máy':'ô tô';
 return head('Import Excel '+label,type==='bike'?'Xe máy':'Ô tô',goBtn('Danh sách',type+'/vehicles','back'))+
 card('2 Kiểm tra dữ liệu','<p>danh_sach_xe.xlsx</p><p class="cell-sub">25 dòng / 2 dòng cần sửa · 23 dòng hợp lệ, 2 dòng lỗi</p>'+table(['Dòng','Lỗi'],[['6','Biển số trùng'],['19','Thiếu giá thuê']].map(r=>r.map(esc))))+
 '<div class="row">'+btn('Tải mẫu','data-act="excel"','download')+btn('Tải danh sách lỗi','data-act="excel"','download')+btn('Nhập 23 dòng hợp lệ','data-act="save" data-id="'+type+'/vehicles"','check',true)+'</div>';
}
function moneyRows(rows){return rows.map(([l,v])=>'<div class="metric-row"><span>'+esc(l)+'</span><b>'+esc(v)+'</b></div>').join('')}
function debtBars(labels,values,note){
 const nums=values.filter(v=>v!=null);
 const max=Math.max(1,...nums);
 const wide=labels.length>6?' months':'';
 return '<div class="legend"><span><i class="square"></i>Còn nợ</span></div><div class="debt-chart'+wide+'" style="grid-template-columns:repeat('+labels.length+',minmax(0,1fr))">'+labels.map((lb,i)=>{
  const v=values[i];
  const bar=v==null?'':'<b>'+v+'</b><i style="height:'+Math.max(16,Math.round(v/max*168))+'px"></i>';
  return '<div class="debt-col"><span class="debt-stack">'+bar+'</span><span>'+esc(lb)+'</span></div>';
 }).join('')+'</div><p class="growth-note">'+esc(note)+'</p>';
}
function debtChart(type){
 const all=type==='bike'?[2,3,4,7]:[3,5,4,7];
 const weeks=['01–07','08–14','15–21','22–31'];
 const mode=ui.debtMode||'week';
 if(mode==='month'){
  const values=Array(12).fill(null);
  values[11]=all.reduce((a,b)=>a+b,0);
  return debtBars(['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'],values,'Tháng 12/2026 · còn nợ '+values[11]+' tr. Các tháng khác chưa có số.');
 }
 const pick=ui.debtWeek||'Tất cả';
 const labels=pick==='Tất cả'?weeks:[pick];
 const values=pick==='Tất cả'?all:[all[weeks.indexOf(pick)]];
 return debtBars(labels,values,'Phải thu = đã thu + còn nợ');
}
function debtChartTools(){
 const mode=ui.debtMode||'week';
 const seg='<div class="sale-seg"><button type="button" data-act="debt-mode" data-value="week" aria-selected="'+(mode==='week'?'true':'false')+'">Theo tuần</button><button type="button" data-act="debt-mode" data-value="month" aria-selected="'+(mode==='month'?'true':'false')+'">Theo tháng</button></div>';
 const weeks=mode==='week'?salePick('debtWeek','Tất cả',ui.debtWeek||'Tất cả',[['Tất cả','Tất cả tuần'],['01–07','01–07'],['08–14','08–14'],['15–21','15–21'],['22–31','22–31']]):'';
 return '<div class="sale-tools">'+seg+weeks+'</div>';
}
function vndNum(s){return Number(String(s).replace(/\./g,'').replace(/[^\d]/g,''))||0}
function vnd(n){return n.toLocaleString('vi-VN')+' đ'}
function contractOf(name){
 const hit=contracts.filter(c=>c.renter===name);
 return hit.length?hit.map(c=>link(c.id,'contracts/'+c.id)).join(' '):'—';
}
function contractIds(name){return contracts.filter(c=>c.renter===name).map(c=>c.id).join(' ')}
function collected(name,type){
 const rows=[];
 if(type!=='car'){bikePeriods.forEach(r=>{if(r[1]===name&&r[5]==='Đã thu')rows.push(r[4])});pinPeriodsRows.forEach(r=>{if(r[1]===name&&r[5]==='Đã thu')rows.push(r[4])})}
 if(type!=='bike')carPeriods.forEach(r=>{if(r[1]===name&&r[5]==='Đã thu')rows.push(r[4])});
 if(!rows.length)return '—';
 return vnd(rows.reduce((s,v)=>s+vndNum(v),0));
}
function debtList(type){
 const raw=type==='bike'?bikeDebts:carDebts;
 const q='dq-'+type, ky='dky-'+type, st='dst-'+type;
 const changed=!!String(ui[q]||'').trim()||(ui[ky]&&ui[ky]!=='Tất cả')||(ui[st]&&ui[st]!=='Tất cả');
 const rows=raw.filter(r=>textOk(q,r.name+' '+r.id+' '+contractIds(r.name))&&keep(ky,'Tất cả',r.due)&&keep(st,'Tất cả',r.status));
 return '<div class="filters">'+seek(q,'Tên, SĐT, biển số, hợp đồng')+drop(ky,'Kỳ',ui[ky]||'Tất cả',opts('Tất cả',raw.map(r=>r.due)))+drop(st,'Trạng thái',ui[st]||'Tất cả',opts('Tất cả',raw.map(r=>r.status)))+'<span class="cell-sub">'+(changed?rows.length+' kết quả':'12 kết quả')+'</span></div>'+
 table(['Người thuê','Mã hợp đồng','Số xe','Kỳ đến hạn','Tổng đã thu','Tổng còn nợ','Trạng thái',''],rows.map(r=>[link(r.name,'renters/'+r.id),contractOf(r.name),String(r.vehicles),esc(r.due),esc(collected(r.name,type)),'<b>'+esc(r.amount)+'</b>',pill(r.status),link('Thu tiền',type+'/debt/'+r.id)]),changed?rows.length+' kết quả':'1–5 / 12 kết quả')+'<p class="growth-note">Tổng đã thu chỉ cộng kỳ trạng thái Đã thu. Kỳ một phần chưa tách số.</p>';
}
function debtKpis(items){return '<div class="grid kpis">'+items.map(([l,v,to])=>'<button type="button" class="card kpi fleet-kpi debt-kpi" data-go="'+to+'"><span class="kpi-l">'+esc(l)+'</span><strong>'+esc(v)+'</strong>'+I('go')+'</button>').join('')+'</div>'}
function debtsHome(type){
 const bike=type==='bike';
 const label=bike?'Xe máy':'Ô tô';
 const scope='Toàn bộ '+label.toLowerCase();
 return head('Tổng hợp công nợ','')+
 '<div class="filters fleet-tools debt-tools">'+fleetChip('month',ui.month||'Tháng 12/2026',['Tháng 12/2026'],'cal')+fleetChip('dscope',ui.dscope||scope,[scope])+btn('Bộ lọc','data-act="filter"','filter')+btn('Xuất Excel','data-act="excel"','download')+'</div>'+
 debtKpis([['Phải thu',bike?'120 tr':'125 tr',type+'/debts/rent'],['Đã thu',bike?'104 tr':'106 tr',type+'/debts/rent'],['Còn nợ',bike?'16 tr':'19 tr',type+'/debts/renters'],['Hợp đồng',bike?'24':'18','contracts']])+
 card((ui.debtMode||'week')==='month'?'Còn nợ theo tháng (triệu đ)':'Còn nợ theo tuần phát sinh (triệu đ)',debtChart(type),debtChartTools())+
 debtList(type);
}
function rentPeriods(type){
 const bike=type==='bike';
 const raw=bike?bikePeriods:carPeriods;
 const pk='pk-'+type, ps='ps-'+type;
 const changed=(ui[ps]&&ui[ps]!=='Tất cả');
 const rows=raw.filter(r=>keep(ps,'Tất cả',r[5])).map(r=>[link(r[0],type+'/debts/rent/KY-01'),esc(r[1]),esc(r[2]),esc(r[3]),'<b>'+esc(r[4])+'</b>',pill(r[5])]);
 return head('Kỳ thu tiền thuê',(bike?'Thứ Năm hằng tuần':'Ngày 10, 20 và 30')+'. Mỗi xe, mỗi kỳ chỉ một khoản phải thu.',goBtn('Công nợ',type+'/debts','back')+btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+drop(pk,'Kỳ',ui[pk]||'Tháng này',['Tháng này'])+drop(ps,'Trạng thái',ui[ps]||'Tất cả',opts('Tất cả',raw.map(r=>r[5])))+'</div>'+
 table(['Kỳ thu','Người thuê','Biển số','Hạn thu','Phải thu','Trạng thái'],rows,changed?rows.length+' kết quả':'1–5 / 42 kết quả');
}
function periodDetail(type){
 const bike=type==='bike';
 return head('Chi tiết kỳ thu tiền xe','Bỏ đơn giá trên màn này. Điều chỉnh ngoại lệ phải có lý do.',goBtn('Danh sách kỳ',type+'/debts/rent','back'))+
 card('Thông tin chi tiết',fields([['Hợp đồng','HĐ-0025'],['Biển số',bike?'29A1-456.78':'30A-456.78'],['Kỳ thuê',bike?'17–23/12/2026':'10–19/12/2026'],['Hạn thu',bike?'17/12/2026':'20/12/2026'],['Số ngày tính tiền',bike?'7':'10'],['Tiền thuê phải thu',bike?'840.000 đ':'4.000.000 đ'],['Lý do điều chỉnh','']])+btn('Lưu điều chỉnh kỳ','data-act="save"','check',true));
}
function pinPeriods(){
 const changed=ui.pins&&ui.pins!=='Tất cả';
 const rows=pinPeriodsRows.filter(r=>keep('pins','Tất cả',r[5])).map(r=>[esc(r[0]),esc(r[1]),esc(r[2]),esc(r[3]),'<b>'+esc(r[4])+'</b>',pill(r[5])]);
 return head('Kỳ thu tiền pin','Thu pin mỗi mùng 5, thu trước một tháng. Khoản pin không cộng vào tiền thuê xe.',goBtn('Công nợ','bike/debts','back')+btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+drop('month','Tháng',ui.month,['Tháng 12/2026'])+drop('pins','Trạng thái',ui.pins||'Tất cả',opts('Tất cả',pinPeriodsRows.map(r=>r[5])))+'</div>'+
 table(['Kỳ pin','Người thuê','Gói','Hạn thu','Phải thu','Trạng thái'],rows,changed?rows.length+' kết quả':'1–5 / 5 kết quả');
}
function renterDebts(type){
 const rows=(type==='bike'?bikeDebts:carDebts).map(r=>[link(r.name,'renters/'+r.id),contractOf(r.name),String(r.vehicles),esc(r.due),esc(collected(r.name,type)),'<b>'+esc(r.amount)+'</b>',pill(r.status),link('Thu tiền',type+'/debt/'+r.id)]);
 return head('Công nợ người thuê','Chỉ phần '+(type==='bike'?'xe máy':'ô tô')+' trong module này.',goBtn('Công nợ',type+'/debts','back')+btn('Xuất Excel','data-act="excel"','download'))+
 table(['Người thuê','Mã hợp đồng','Số xe','Kỳ đến hạn','Tổng đã thu','Tổng còn nợ','Trạng thái',''],rows,'1–5 / 12 kết quả');
}
function debtPerson(type,key){
 const debts=type==='bike'?bikeDebts:carDebts;
 const byId=debts.find(r=>r.id===key);
 if(byId)return byId;
 const period=(type==='bike'?bikePeriods:carPeriods).find(r=>r[2]===key);
 return debts.find(r=>period&&r.name===period[1])||debts[0];
}
function debtPlates(type,person){
 const fromPeriod=(type==='bike'?bikePeriods:carPeriods).filter(r=>r[1]===person.name).map(r=>r[2]);
 const extra=person.id==='KH-0025'?(type==='bike'?['29A1-456.78','29B1-214.56']:['30A-456.78']):[];
 return [...new Set([...extra,...fromPeriod])];
}
function debtModel(plate){return { '29A1-456.78':'Honda Vision','29B1-214.56':'Honda Air Blade','30A-456.78':'VinFast VF 5' }[plate]||'';}
function debtLines(type,plate){
 const bike=type==='bike';
 if(bike&&(plate==='29A1-456.78'||plate==='29B1-214.56'))return [['Tiền thuê xe','840.000 đ'],['Tiền pin đến hạn','175.000 đ'],['Đối soát App','-100.000 đ'],['Nợ kỳ trước','200.000 đ']];
 if(plate==='30A-456.78')return [['Tiền thuê xe','4.000.000 đ'],['Tiền pin đến hạn','0 đ'],['Đối soát App','-100.000 đ'],['Nợ kỳ trước','200.000 đ']];
 const period=(bike?bikePeriods:carPeriods).find(r=>r[2]===plate);
 return [['Kỳ thu',period?period[0]:''],['Hạn thu',period?period[3]:''],['Phải thu kỳ',period?period[4]:'']];
}
function debtGroup(type,plates){
 return plates.map(p=>'<div class="debt-veh"><h3>'+esc(p)+(debtModel(p)?'<span>'+esc(debtModel(p))+'</span>':'')+'</h3>'+moneyRows(debtLines(type,p))+'</div>').join('');
}
function debtAdjust(type){
 const bike=type==='bike';
 return card('Điều chỉnh phí kỳ này','<div class="debt-adjust">'+specNote('Không tự ghi phạt. Miễn kỳ này khi quản lý đồng ý. Chặn chia cho 0.')+fields([['Phép tính','Cộng'],['Số tiền hoặc hệ số',bike?'50.000 đ':'200.000 đ'],['Lý do','Phí quá hạn kỳ này'],['Miễn phí quá hạn kỳ này','Không']])+'<div class="totals"><b>Tổng phải thu sau điều chỉnh</b><strong>'+(bike?'1.165.000 đ':'4.300.000 đ')+'</strong></div>'+goBtn('Ghi nhận thanh toán',type+'/payment/KH-0025','check',true)+'</div>');
}
function debtDetail(type,key){
 key=decodeURIComponent(key||'');
 const person=debtPerson(type,key);
 const plates=debtPlates(type,person);
 const bike=type==='bike';
 const an=person.id==='KH-0025';
 const lead=an?'HĐ-0025 / '+person.name+' · '+plates.length+' xe':person.name+' · '+person.id;
 return head('Chi tiết công nợ theo xe',lead,goBtn('Công nợ',type+'/debts','back')+(an?goBtn('Phiếu thu',type+'/invoice/KH-0025','doc',true):goBtn('Ghi nhận thanh toán',type+'/payment/'+person.id,'check',true)))+
 (an?card('Xe trong hợp đồng',debtGroup(type,plates)+'<div class="totals"><b>Cơ sở cộng / trừ</b><strong>'+(bike?'1.115.000 đ':'4.100.000 đ')+'</strong></div>')+debtAdjust(type):card('Các khoản',debtGroup(type,plates)));
}
function invoice(type){
 const bike=type==='bike';
 const lines=bike?[['Tiền thuê xe','840.000 đ'],['Thuê pin đến hạn','175.000 đ'],['Đối soát App','-100.000 đ'],['Nợ kỳ trước','200.000 đ'],['Phí quá hạn đã ghi nhận','50.000 đ']]:[['Tiền thuê xe','4.000.000 đ'],['Thuê pin đến hạn','0 đ'],['Đối soát App','-100.000 đ'],['Nợ kỳ trước','200.000 đ'],['Phí quá hạn đã ghi nhận','200.000 đ']];
 const total=bike?'1.165.000 đ':'4.300.000 đ';
 return head('Phiếu thu tiền người thuê','Copy nội dung gửi Zalo. Thiếu dữ liệu App thì cảnh báo, vẫn cho xuất khi đã xác nhận.',goBtn('Công nợ',type+'/debts','back')+btn('Copy nội dung','data-act="copy" data-id="'+total+'"','copy',true))+
 card('Phiếu','<div class="invoice"><h2>PHIẾU THÔNG BÁO THU TIỀN</h2><p>Nguyễn Văn An · KH-0025</p>'+warn('Chưa có App kỳ hiện tại. Có thể tiếp tục.')+moneyRows(lines)+'<div class="totals"><b>Tổng cộng</b><strong>'+total+'</strong></div></div>');
}
function payment(type,id){
 const list=type==='bike'?bikeDebts:carDebts;
 const r=list.find(x=>x.id===id)||list[0];
 const an=r.id==='KH-0025';
 const bike=type==='bike';
 return head('Ghi nhận thanh toán',r.name+' · '+r.id,goBtn('Công nợ',type+'/debts','back'))+
 card('Thông tin chi tiết',fields([['Người thuê',r.name,1],['Phiếu thu',an?'PT-0128':''],['Tổng phải thu',r.amount],['Tiền đã nhận',an?(bike?'800.000 đ':'3.000.000 đ'):'',1],['Còn nợ',an?(bike?'365.000 đ':'1.300.000 đ'):r.amount],['Ghi chú',an?'Khách thanh toán một phần':'']])+upload('Ảnh bill thanh toán')+btn('Xác nhận đã thu','data-act="save" data-id="'+type+'/debts"','check',true));
}
const maintBook={
 bike:[['29A1-456.78','Thay dầu','12.000 km','03/10/2026','Chờ'],['29B1-214.56','Kiểm tra phanh','25.000 km','15/11/2026','Đang làm'],['30F1-879.32','Lốp xe','18.000 km','08/10/2026','Chờ'],['29C1-302.15','Bảo dưỡng định kỳ','30.000 km','12/09/2026','Hoàn tất'],['29D1-665.12','Kiểm tra điện','8.000 km','01/12/2026','Chờ']],
 car:[['30A-456.78','Thay dầu','12.000 km','03/10/2026','Chờ'],['30K-214.56','Kiểm tra phanh','25.000 km','15/11/2026','Đang làm'],['29H-879.32','Lốp xe','18.000 km','08/10/2026','Chờ'],['30G-302.15','Bảo dưỡng định kỳ','30.000 km','12/09/2026','Hoàn tất'],['30E-665.12','Kiểm tra điện','8.000 km','01/12/2026','Chờ']]
};
function maintOn(type,plate,index){const k='maint-'+type+'-'+plate;return ui[k]==null?index<2:ui[k]==='1'}
function maintShown(type){
 const mk='mq-'+type, ms='ms-'+type;
 return maintBook[type].map((r,i)=>({r,i})).filter(x=>textOk(mk,x.r[0]+' '+x.r[1])&&keep(ms,'Tất cả',x.r[4]));
}
function maintPickCount(type){return maintShown(type).filter(x=>maintOn(type,x.r[0],x.i)).length}
const costBook={
 bike:{'29A1-456.78':{kind:'Sửa chữa',day:'17/12/2026',amount:'240.000 đ',note:'Sửa chữa / thay phụ tùng',ace:'120.000 đ',renter:'120.000 đ'}},
 car:{'30A-456.78':{kind:'Sửa chữa',day:'17/12/2026',amount:'240.000 đ',note:'Sửa chữa / thay phụ tùng',ace:'120.000 đ',renter:'120.000 đ'}}
};
function costCell(type,plate){
 const to=encodeURIComponent(plate);
 return costBook[type][plate]?btn('Xem phiếu chi','data-go="'+type+'/costs/'+to+'"','doc'):btn('Thêm phiếu chi','data-go="'+type+'/costs/new/'+to+'"','plus');
}
function maintenance(type){
 const shown=maintShown(type);
 const picked=maintPickCount(type);
 const all=shown.length>0&&picked===shown.length;
 const status=ui['ms-'+type]||'Tất cả';
 const body=shown.length?shown.map(x=>'<tr><td class="tick"><input type="checkbox" data-act="maint-pick" data-id="'+esc(x.r[0])+'"'+(maintOn(type,x.r[0],x.i)?' checked':'')+' aria-label="Chọn '+esc(x.r[0])+'"></td><td class="plate">'+esc(x.r[0])+'</td><td>'+esc(x.r[1])+'</td><td>'+esc(x.r[2])+'</td><td>'+esc(x.r[3])+'</td><td>'+pill(x.r[4])+'</td><td>'+costCell(type,x.r[0])+'</td></tr>').join(''):'<tr><td colspan="7">Không có dữ liệu phù hợp.</td></tr>';
 return head('Lịch bảo dưỡng','')+
 '<div class="filters maint-tools">'+seek('mq-'+type,'Biển số, hạng mục')+drop('ms-'+type,'','Trạng thái: '+status,['Trạng thái: Tất cả','Trạng thái: Chờ','Trạng thái: Đang làm','Trạng thái: Hoàn tất'])+'<div class="dd maint-month"><button type="button" class="dd-btn" data-act="dd-toggle" aria-haspopup="listbox" aria-expanded="false"><b>Tháng 12/2026</b>'+I('cal')+'</button><div class="dd-menu" role="listbox"><button type="button" role="option" data-act="dd-pick" data-ui="month" data-value="Tháng 12/2026" aria-selected="true">Tháng 12/2026'+I('check')+'</button></div></div>'+goBtn('Thêm lịch',type+'/maintenance/new','plus',true)+'</div>'+
 '<div class="maint-bar"><span>'+picked+' lịch đã chọn</span>'+btn('Cập nhật trạng thái','data-act="maint-apply"','',true)+'</div>'+
 '<section class="card table-card maint-table"><div class="table-wrap"><table><thead><tr><th class="tick"><input type="checkbox" data-act="maint-all"'+(all?' checked':'')+' aria-label="Chọn tất cả"></th><th>Biển số</th><th>Hạng mục</th><th>Km bảo dưỡng</th><th>BD gần nhất</th><th>Trạng thái</th><th>Phiếu chi phí</th></tr></thead><tbody>'+body+'</tbody></table></div><div class="table-footer"><span>'+shown.length+' lịch bảo dưỡng / '+picked+' đã chọn</span></div></section>';
}
function maintenanceNew(type){
 const bike=type==='bike';
 return head('Thêm lịch',bike?'Xe máy':'Ô tô',goBtn('Bảo dưỡng',type+'/maintenance','back'))+
 card('Thông tin chi tiết','<div class="form"><div class="field"><label>Biển số</label><input data-maint="plate" value="'+(bike?'29A1-456.78':'30A-456.78')+'"></div><div class="field"><label>Hạng mục</label><input data-maint="item" value=""></div><div class="field"><label>Km bảo dưỡng</label><input data-maint="km" value=""></div><div class="field"><label>BD gần nhất</label><input data-maint="day" value=""></div><div class="field"><label>Trạng thái</label><select data-maint="status"><option>Chờ</option><option>Đang làm</option><option>Hoàn tất</option></select></div></div><div class="row">'+btn('Hủy','data-go="'+type+'/maintenance"')+btn('Lưu lịch','data-act="maint-add"','check',true)+'</div>');
}
function costs(type,plate,adding){
 const bike=type==='bike';
 plate=plate||(bike?'29A1-456.78':'30A-456.78');
 const row=costBook[type][plate];
 if(!adding&&row)return head('Phiếu chi phí',plate,goBtn('Bảo dưỡng',type+'/maintenance','back'))+
 card('Thông tin chi tiết',moneyRows([['Xe',plate],['Loại chi phí',row.kind],['Ngày phát sinh',row.day],['Số tiền',row.amount],['ACE chịu',row.ace||''],['Người thuê chịu',row.renter||''],['Ghi chú',row.note]]));
 return head('Phiếu chi phí',plate,goBtn('Bảo dưỡng',type+'/maintenance','back'))+
 card('Thông tin chi tiết','<div class="form"><div class="field"><label>Xe</label><input data-cost="plate" value="'+esc(plate)+'" readonly></div><div class="field"><label>Loại chi phí</label><input data-cost="kind" value=""></div><div class="field"><label>Ngày phát sinh</label><input data-cost="day" value=""></div><div class="field"><label>Số tiền</label><input data-cost="amount" value=""></div><div class="field"><label>ACE chịu</label><input data-cost="ace" value=""></div><div class="field"><label>Người thuê chịu</label><input data-cost="renter" value=""></div><div class="field"><label>Ghi chú</label><input data-cost="note" value=""></div></div>'+upload('Ảnh bill sửa chữa')+'<div class="row">'+btn('Hủy','data-go="'+type+'/maintenance"')+btn('Lưu phiếu chi','data-act="cost-save"','check',true)+'</div>');
}
function reduction(type){
 return head('Giảm tiền thuê khi sửa chữa',type==='bike'?'Xe máy':'Ô tô',goBtn('Bảo dưỡng',type+'/maintenance','back'))+
 card('Thông tin chi tiết',fields([['Xe',type==='bike'?'29A1-456.78':'30A-456.78',1],['Hợp đồng','HĐ-0025'],['Ngày nằm xưởng','2 ngày'],['Tổng chi phí','240.000 đ'],['Bên chịu chi phí','Cả hai bên'],['ACE chịu','120.000 đ'],['Người thuê chịu','120.000 đ'],['Lý do','Hãng sửa chữa / chia chi phí']])+upload('Ảnh bill sửa chữa')+btn('Lưu giảm tiền thuê','data-act="save" data-id="'+type+'/maintenance"','check',true));
}
function appRows(type){
 const bike=type==='bike';
 return bike?[['Nguyễn Văn An','29A1-456.78','-100.000 đ','ACE phải trả'],['Trần Minh Đức','29B1-214.56','240.000 đ','Khách phải trả'],['Lê Thu Hà','30F1-879.32','-80.000 đ','ACE phải trả'],['Phạm Quốc Huy','29C1-302.15','65.000 đ','Khách phải trả'],['Vũ Minh Trang','29D1-665.12','0 đ','Đã cân bằng']]:[['Nguyễn Văn An','30A-456.78','-100.000 đ','ACE phải trả'],['Trần Minh Đức','30K-214.56','240.000 đ','Khách phải trả'],['Lê Thu Hà','29H-879.32','-80.000 đ','ACE phải trả'],['Phạm Quốc Huy','30G-302.15','65.000 đ','Khách phải trả'],['Vũ Minh Trang','30E-665.12','0 đ','Đã cân bằng']];
}
const xanhDays=['2026-12-03','2026-12-04','2026-12-05','2026-12-06','2026-12-07','2026-12-08','2026-12-09'];
const xanhPays=['cash','cash','cash','international_card','momo','shopee_pay','zalo'];
const xanhFees=[[22000,0,5000,0,17000],[25000,0,6000,0,19000],[31000,0,7000,0,24000],[37000,10000,11000,0,36000]];
const xanhMoney=n=>{const s=String(n),neg=s.startsWith('-'),d=(neg?s.slice(1):s).replace(/\B(?=(\d{3})+(?!\d))/g,'.');return (neg?'-':'')+d};
const xanhHeads=['Mã đơn','Trạng thái','Dịch vụ','Thời điểm','SĐT tài xế','Xe','Biển số','SAP','Km','Thanh toán','Phí gốc','Phụ phí','Giảm giá','Tip','Tổng phí'];
const xanhTongHeads=['SĐT','Biển số','Doanh số','Phí nền tảng 25%','Khuyến mại','Phí tiền mặt','Tiền ví App','Số cuốc BH','Tiền BH','Tip','Thu / hoàn tài xế'];
function xanhOrdersOf(drivers,service,alt){const rows=drivers.flatMap((d,i)=>[0,1,2].map(k=>{const fee=xanhFees[(i+k)%xanhFees.length];const day=xanhDays[(i+k)%xanhDays.length];return ['ORD-'+day.slice(8)+'-'+String(i*3+k+1).padStart(2,'0'),'COMPLETED',i===drivers.length-1&&k===2?alt:service,day+' '+String(8+k).padStart(2,'0')+':15:00',d[0],d[2],d[1],d[3],(2+((i+k)%8)).toFixed(2),xanhPays[(i+k)%xanhPays.length],...fee.map(xanhMoney)]}));if(rows.length>8){rows[2][0]=rows[0][0];rows[5][0]=rows[1][0];rows[8][0]=rows[4][0]}if(rows.length>4){rows[rows.length-2][6]='';rows[rows.length-1][6]=''}return rows}
function xanhIssues(rows){const seen={};const out=[];rows.forEach((r,i)=>{if(!r[6])out.push([String(i+1),r[0]+' · '+r[4],'Chưa khớp biển số','Cần sửa']);else if(seen[r[0]])out.push([String(i+1),r[0],'Trùng Order ID','Bỏ trùng']);else seen[r[0]]=1});return out}
const xanhBikeDrivers=[['+84962859875','89AC50945','EVO','bike101'],['+84386745548','89AC50934','EVO','bike121'],['+84386059363','89AC50931','EVO','bike161'],['+84862589174','89AC50870','FELIZII','bike115'],['+84372435417','89AC39931','EVO','bike73'],['+84965530508','89AC50897','FELIZII','bike139'],['+84869218275','89AC50946','EVO','ace8'],['+84339704520','89AC50914','EVO','bike133'],['+84812768589','89AC50942','EVO','bike175']];
const xanhCarDrivers=[['090 ••• 1234','30A-456.78','Hyundai Accent','KH-0025'],['091 ••• 2458','30K-214.56','Toyota Vios','KH-0026'],['093 ••• 6821','29H-879.32','Kia Sonet','KH-0027'],['098 ••• 3201','30G-302.15','VinFast VF 5','KH-0028'],['097 ••• 9945','30E-665.12','Hyundai i10','KH-0029']];
const xanhBikeOrders=xanhOrdersOf(xanhBikeDrivers,'Green Bike','Bship Bike');
const xanhCarOrders=xanhOrdersOf(xanhCarDrivers,'Green Car','Green Car');
const xanhBikeTong=[['+84339704520','89AC50914','2.059.000','514.750','500.000','81.000','581.000','25','25.000','0','-41.250'],['+84372435417','89AC39931','2.660.000','665.000','634.000','0','634.000','37','37.000','0','68.000'],['+84386059363','89AC50931','4.296.000','1.074.000','1.034.000','146.000','1.180.000','40','40.000','0','-66.000'],['+84386745548','89AC50934','4.294.000','1.073.500','1.032.000','81.000','1.113.000','53','53.000','0','13.500'],['+84812768589','89AC50942','172.000','43.000','40.000','0','40.000','4','4.000','0','7.000'],['+84862589174','89AC50870','4.055.000','1.013.750','977.000','40.000','1.017.000','44','44.000','0','40.750'],['+84869218275','89AC50946','1.734.000','433.500','407.000','378.000','785.000','33','33.000','0','-318.500'],['+84962859875','89AC50945','7.879.000','1.969.750','1.883.000','2.007.000','3.890.000','123','123.000','40.000','-1.837.250'],['+84965530508','89AC50897','2.833.000','708.250','699.000','351.000','1.050.000','48','48.000','0','-293.750'],['Grand Total','','29.982.000','7.495.500','7.206.000','3.084.000','10.290.000','407','407.000','40.000','-2.427.500']];
const xanhCarTong=[['090 ••• 1234','30A-456.78','','','','','','3','','','-100.000'],['091 ••• 2458','30K-214.56','','','','','','3','','','240.000'],['093 ••• 6821','29H-879.32','','','','','','3','','','-80.000'],['098 ••• 3201','30G-302.15','','','','','','3','','','65.000'],['097 ••• 9945','30E-665.12','','','','','','3','','','0'],['Grand Total','','','','','','','15','','','125.000']];
const xanhBook=[
 {id:'xanh-3-9',file:'3-9 thang 12 ace.xlsx',period:'03–09/12/2026',kind:'Xe máy',orders:xanhBikeOrders,sheets:[{name:'Đơn hàng',headers:xanhHeads,rows:xanhBikeOrders},{name:'Tổng hợp',headers:xanhTongHeads,rows:xanhBikeTong}]},
 {id:'xanh-3-9-car',file:'3-9 thang 12 oto.xlsx',period:'03–09/12/2026',kind:'Ô tô',orders:xanhCarOrders,sheets:[{name:'Đơn hàng',headers:xanhHeads,rows:xanhCarOrders},{name:'Tổng hợp',headers:xanhTongHeads,rows:xanhCarTong}]}
];
function xanhFiles(type){return xanhBook.filter(f=>f.kind===(type==='bike'?'Xe máy':'Ô tô'))}
function xanhPack(type){return xanhFiles(type)[0]}
function appHome(type){
 const bike=type==='bike';
 const files=xanhFiles(type);
 const form=card('Nhập file Excel','<div class="form"><div class="field"><label>Nguồn dữ liệu</label><input value="Excel Xanh SM" readonly></div><div class="field"><label>Loại xe</label><input value="'+(bike?'Xe máy':'Ô tô')+'" readonly></div><div class="field"><label>Từ ngày</label><input value="03/12/2026" readonly></div><div class="field"><label>Đến ngày</label><input value="09/12/2026" readonly></div></div>'+'<label class="upload">'+I('download')+'<strong>Chọn tệp Excel (.xlsx)</strong><small>Bấm để chọn file</small><input type="file" accept=".xlsx,.xls"></label>'+'<div class="row">'+btn('Nhập file','data-act="xanh-import" data-id="'+type+'"','download',true)+'</div>');
 const rows=files.map(f=>[esc(f.file),esc(f.period),esc(f.kind),String(f.sheets[0].rows.length),btn('Xem chi tiết','data-go="'+type+'/app/file/'+f.id+'"','doc')]);
 return head('Xanh SM',bike?'Xe máy':'Ô tô')+form+(files.length?table(['Tệp import','Kỳ','Loại xe','Số dòng','Chi tiết'],rows,files.length+' tệp'):'<section class="card"><div class="empty">Chưa có file import.</div></section>');
}
function appFile(type,id){
 const file=xanhBook.find(f=>f.id===id);
 if(!file||file.kind!==(type==='bike'?'Xe máy':'Ô tô'))return head('Xanh SM','')+'<section class="card"><div class="empty">Không có file này.</div></section>';
 const sheet=file.sheets.find(s=>s.name===ui.xsheet)||file.sheets[0];
 const q=String(ui.xq||'').trim().toLowerCase();
 const filtered=sheet.rows.filter(r=>!q||r.join(' ').toLowerCase().includes(q));
 const size=20, pages=Math.max(1,Math.ceil(filtered.length/size));
 const cur=Math.min(Math.max(1,parseInt(ui.xpage||'1',10)||1),pages);
 const slice=filtered.slice((cur-1)*size,cur*size);
 const tabs=file.sheets.map(s=>'<button type="button" data-act="xsheet" data-value="'+esc(s.name)+'"'+(s.name===sheet.name?' aria-selected="true"':'')+'>'+esc(s.name)+'</button>').join('');
 const body=slice.length?slice.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+sheet.headers.length+'">Không có dòng phù hợp.</td></tr>';
 const from=filtered.length?(cur-1)*size+1:0, to=Math.min(cur*size,filtered.length);
 return head(file.file,file.period+' · '+file.kind+' · '+filtered.length+' dòng',goBtn('Lịch sử',type+'/app','back'))+
 '<nav class="tabs">'+tabs+'</nav>'+
 '<div class="filters">'+seek('xq','Order ID, biển số, số điện thoại')+'</div>'+
 '<section class="card table-card xanh-table"><div class="table-wrap"><table><thead><tr>'+sheet.headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table></div><div class="table-footer"><span>'+from+'–'+to+' / '+filtered.length+' dòng</span><span class="xanh-pager">'+(cur>1?btn('Trước','data-act="xpage" data-value="'+(cur-1)+'"'):'')+(cur<pages?btn('Sau','data-act="xpage" data-value="'+(cur+1)+'"'):'')+'</span></div></section>';
}
function appCheck(type){
 const pack=xanhPack(type), issues=xanhIssues(pack.orders);
 const badPlate=issues.filter(r=>r[2]==='Chưa khớp biển số').length;
 const dup=issues.filter(r=>r[2]==='Trùng Order ID').length;
 const ok=pack.orders.length-issues.length;
 return head('Kiểm tra dữ liệu App',pack.file+' · '+pack.period,goBtn('Nhập',type+'/app','back')+btn('Xuất Excel','data-act="excel"','download'))+
 kpis([['Hợp lệ',ok+' dòng','','check'],['Chưa khớp',badPlate+' dòng','','alert'],['Trùng mã',dup+' dòng','','doc']])+
 table(['Hạng mục','Nội dung','Kết quả'],[['Order ID / thời điểm','Kiểm tra giao dịch và kỳ',pill('Đã kiểm tra')],['Điện thoại / biển số / SAP','Khớp tài xế trong file',pill(badPlate+' lỗi')],['Phương thức / số tiền','Kiểm tra trường bắt buộc',pill('Đã kiểm tra')],['Phí App / KM / tip','Kiểm tra nguồn phí',pill('Cần xác nhận')]].map(r=>r))+
 '<div class="row">'+goBtn('Xem lỗi',type+'/app/errors')+goBtn('Xác nhận nhập',type+'/app/confirm','check',true)+'</div>';
}
function appErrors(type){
 const pack=xanhPack(type), raw=xanhIssues(pack.orders);
 const changed=!!String(ui.eq||'').trim()||(ui.et&&ui.et!=='Tất cả');
 const rows=raw.filter(r=>textOk('eq',r[1]+' '+r[2])&&keep('et','Tất cả',r[2]));
 return head('Lỗi dữ liệu App',pack.file+' · '+pack.period,goBtn('Kiểm tra',type+'/app/check','back')+btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+seek('eq','Order ID, biển số, lỗi')+drop('et','Loại lỗi',ui.et||'Tất cả',opts('Tất cả',raw.map(r=>r[2])))+drop('eper','Kỳ',ui.eper||'03–09/12',['03–09/12'])+'<span class="cell-sub">'+(changed?rows.length+' kết quả':raw.length+' kết quả')+'</span></div>'+
 table(['Dòng','Biển số / Order','Lỗi','Xử lý'],rows.map(r=>[esc(r[0]),esc(r[1]),esc(r[2]),pill(r[3])]),changed?rows.length+' kết quả':'1–'+raw.length+' / '+raw.length+' kết quả');
}
function appConfirm(type){
 const pack=xanhPack(type), issues=xanhIssues(pack.orders);
 const ok=pack.orders.length-issues.length;
 return head('Xác nhận nhập dữ liệu App',pack.file+' · '+pack.period,goBtn('Quay lại sửa lỗi',type+'/app/errors','back'))+
 card('Kết quả kiểm tra Excel','<p>Kỳ '+pack.period+' · '+pack.kind+'</p>'+kpis([['Dòng hợp lệ',String(ok),'','check'],['Dòng lỗi / trùng',String(issues.length),'','alert']])+warn(issues.length+' dòng lỗi/trùng không được nhập. Chỉ dòng hợp lệ cập nhật công nợ.')+'<p>Tôi đã kiểm tra và đồng ý chỉ nhập dòng hợp lệ.</p>'+btn('Nhập '+ok+' dòng hợp lệ','data-act="save" data-id="'+type+'/app/reconcile"','check',true));
}
function appManual(){return head('Ghi nhận App ô tô','Ô tô',goBtn('Xanh SM','car/app','back'))+card('Thông tin chi tiết',fields([['Hợp đồng','HĐ-0025',1],['Biển số','30A-456.78'],['Kỳ đối soát','10–19/12/2026'],['Phí thu người thuê','30%'],['Số đối soát có dấu','-100.000 đ'],['Nguồn / lý do','Bảng đối soát cung cấp']])+'<div class="row">'+btn('Hủy','data-go="car/app"')+btn('Lưu đối soát','data-act="save" data-id="car/app/reconcile"','check',true)+'</div>');}
function reconcile(type){
 const raw=appRows(type);
 const ak='aq-'+type, as='as-'+type;
 const changed=!!String(ui[ak]||'').trim()||(ui[as]&&ui[as]!=='Tất cả');
 const rows=raw.filter(r=>textOk(ak,r[0]+' '+r[1])&&keep(as,'Tất cả',r[3])).map(r=>[link(r[0],type+'/app/detail'),esc(r[1]),'03–09/12','<b>'+esc(r[2])+'</b>',pill(r[3])]);
 return head('Đối soát App',type==='bike'?'Xe máy':'Ô tô',goBtn('Chi tiết',type+'/app/detail','doc',true)+btn('Xuất Excel','data-act="excel"','download'))+
 '<div class="filters">'+seek(ak,'Tên, biển số, SĐT, HĐ')+drop('aper','Kỳ',ui.aper||'03–09/12',['03–09/12'])+drop(as,'Trạng thái',ui[as]||'Tất cả',opts('Tất cả',raw.map(r=>r[3])))+'<span class="cell-sub">'+(changed?rows.length+' kết quả':'5 kết quả')+'</span></div>'+
 table(['Người thuê','Biển số','Kỳ','Số đối soát','Trạng thái'],rows,changed?rows.length+' kết quả':'1–5 / 5 kết quả');
}
function reconcileDetail(type){
 return head('Chi tiết đối soát App',type==='bike'?'Xe máy':'Ô tô',goBtn('Quay lại',type+'/app/reconcile','back')+goBtn('Ghi nhận vào công nợ',type+'/app/adjust','check',true))+
 '<p>Nguyễn Văn An · KH-0025</p><p><b>ACE phải trả / bù trừ người thuê</b></p>'+
 moneyRows([['Phí thu từ người thuê','250.000 đ'],['Khuyến mại / không tiền mặt','-340.000 đ'],['Phí bảo hiểm','10.000 đ'],['Tip','-20.000 đ'],['Tổng cộng','-100.000 đ']]);
}
function appAdjust(type){return head('Điều chỉnh App sau đối soát',type==='bike'?'Xe máy':'Ô tô',goBtn('Đối soát',type+'/app/reconcile','back'))+card('Thông tin chi tiết',fields([['Kỳ đã chốt','03–09/12/2026'],['Hợp đồng / xe','HĐ-0025 / '+(type==='bike'?'29A1-456.78':'30A-456.78')],['Số App trước đó','-100.000 đ'],['Số điều chỉnh','20.000 đ'],['Lý do','Bổ sung giao dịch xác minh',1],['Phiếu đã xuất','PT-0128']])+'<div class="row">'+btn('Hủy','data-go="'+type+'/app/reconcile"')+btn('Lưu điều chỉnh','data-act="save"','check',true)+'</div>');}

function finPoint(){
 const year=finBook[ui.finYear]?ui.finYear:'2026';
 const i=ui.finFocus==null?11:Number(ui.finFocus);
 const book=finBook[year];
 const prevI=i===0?11:i-1;
 const prevYear=i===0?String(+year-1):year;
 const prev=finBook[prevYear]?{label:saleMonthLabels[prevI]+'/'+prevYear,arise:finBook[prevYear].arise[prevI],got:finBook[prevYear].got[prevI]}:null;
 return {year,i,label:saleMonthLabels[i]+'/'+year,arise:book.arise[i],got:book.got[i],prev};
}
function finPct(part,total){const n=Math.round(part/total*1000)/10;return String(n).replace('.',',')+'%'}
function finSigned(n){return (n>0?'+':'')+n+' tr'}
function financeKpis(){
 const p=finPoint();
 const debt=p.arise-p.got;
 const cost=p.year==='2026'&&p.i===11;
 return kpis([['Tiền thuê & pin',p.arise+' tr','Phát sinh '+p.label,'wallet'],['Thực thu',p.got+' tr',finPct(p.got,p.arise)+' phải thu','check'],['Công nợ',debt+' tr',finPct(debt,p.arise)+' phải thu','alert','finance/debts'],['Chi phí ACE',cost?'45 tr':'—',cost?'Theo sổ chi':'Chưa có sổ chi','doc']]);
}
function financeDashFilters(){
 const p=finPoint();
 const cur='Tháng '+(p.i+1)+'/'+p.year;
 const list=[];
 finYears.forEach(y=>{for(let n=1;n<=12;n++)list.push('Tháng '+n+'/'+y)});
 return '<div class="filters">'+drop('finPick','Tháng',cur,list)+drop('type','Loại xe',ui.type,['Tất cả loại xe','Xe máy','Ô tô'])+drop('fstore','Cửa hàng',ui.fstore||'Tất cả',['Tất cả','Cửa hàng ACE'])+drop('fstat','Trạng thái',ui.fstat||'Tất cả',['Tất cả','Còn nợ','Đã thu'])+'</div>';
}
const finBook={'2024':{arise:[70,74,78,82,86,90,94,100,106,112,118,124],got:[60,63,66,70,74,78,82,86,90,94,98,102]},'2025':{arise:[96,100,104,108,112,116,120,128,136,144,152,160],got:[82,86,90,94,98,102,106,112,118,124,130,136]},'2026':{arise:[118,130,142,154,166,178,190,205,218,225,232,245],got:[99,110,121,132,143,154,165,179,187,193,201,210]}};
const finYears=['2024','2025','2026'];
const finId=kind=>kind||'all';
const finModeOf=kind=>ui['fin-mode-'+finId(kind)]||'month';
const finYearOf=kind=>{const y=ui['fin-year-'+finId(kind)];return finBook[y]?y:'2026'};
const finYearOn=(kind,year)=>ui['fin-y-'+finId(kind)+'-'+year]!=='0';
const finMonthOn=(kind,i)=>{const v=ui['fin-m-'+finId(kind)+'-'+i];return v==null?i>=6:v!=='0'};
function finTools(kind){
 const id=finId(kind);
 const mode=finModeOf(kind);
 const year=finYearOf(kind);
 const seg='<div class="sale-seg"><button type="button" data-act="fin-mode" data-id="'+id+'" data-value="month" aria-selected="'+(mode==='month'?'true':'false')+'">Theo tháng</button><button type="button" data-act="fin-mode" data-id="'+id+'" data-value="year" aria-selected="'+(mode==='year'?'true':'false')+'">Theo năm</button></div>';
 const pick=mode==='month'?salePick('fin-year-'+id,'2026','Năm '+year,finYears.map(y=>[y,y]))+'<div class="fin-months">'+saleMonthLabels.map((lb,i)=>'<button type="button" class="sale-year'+(finMonthOn(kind,i)?' on':'')+'" data-act="fin-month" data-id="'+id+'" data-value="'+i+'" aria-pressed="'+(finMonthOn(kind,i)?'true':'false')+'">'+lb+'</button>').join('')+'</div>':'<div class="sale-years">'+finYears.map(y=>'<button type="button" class="sale-year'+(finYearOn(kind,y)?' on':'')+'" data-act="fin-year" data-id="'+id+'" data-value="'+y+'" aria-pressed="'+(finYearOn(kind,y)?'true':'false')+'">'+y+'</button>').join('')+'</div>';
 return '<div class="sale-tools fin-tools">'+seg+pick+'</div>';
}
function finFleet(year,i,kind){
 const arise=finBook[year].arise[i];
 const got=finBook[year].got[i];
 const bikeArise=Math.round(arise*120/245);
 const bikeGot=Math.round(got*104/210);
 if(kind==='bike')return{arise:bikeArise,got:bikeGot};
 if(kind==='car')return{arise:arise-bikeArise,got:got-bikeGot};
 return{arise,got};
}
function finChart(kind){
 const mode=finModeOf(kind);
 const year=finYearOf(kind);
 const years=mode==='year'?finYears.filter(y=>finYearOn(kind,y)):[year];
 const months=saleMonthLabels.map((lb,i)=>({lb,i})).filter(m=>mode==='year'||finMonthOn(kind,m.i));
 const w=760,h=268,padL=52,padR=16,padT=22,padB=32;
 const vals=years.flatMap(y=>months.flatMap(m=>{const row=finFleet(y,m.i,kind);return[row.arise,row.got]}));
 const max=Math.max(10,...vals);
 const step=max<=40?10:20;
 let top=Math.ceil(max/step)*step;
 if(max/top>0.92)top+=step;
 const slot=(w-padL-padR)/Math.max(1,months.length);
 const X=i=>padL+slot*(i+.5);
 const Y=v=>padT+(h-padT-padB)*(1-v/top);
 const base=Y(0);
 let ticks='';
 for(let t=0;t<=top;t+=step){const yy=Y(t);ticks+='<line class="ggrid" x1="'+padL+'" y1="'+yy.toFixed(1)+'" x2="'+(w-padR)+'" y2="'+yy.toFixed(1)+'"/><text class="gaxis" x="'+(padL-8)+'" y="'+(yy+4).toFixed(1)+'" text-anchor="end">'+t+'</text>'}
 const labs=months.map((m,i)=>'<text class="glab" x="'+X(i).toFixed(1)+'" y="'+(h-10)+'" text-anchor="middle">'+m.lb+'</text>').join('');
 let marks='';
 if(mode==='month'){
  const bw=Math.min(16,slot*.28);
  marks=months.map((m,i)=>{const row=finFleet(year,m.i,kind);return [['arise',row.arise,-1],['got',row.got,1]].map(([k,v,side])=>{const yy=Y(v);const x=X(i)+side*(bw/2+2)-bw/2;const name=k==='got'?'Thực thu':'Phát sinh';return '<rect class="gbar '+(k==='got'?'got':'')+'" x="'+x.toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+(base-yy).toFixed(1)+'" rx="4"><title>'+year+' '+m.lb+' '+name+': '+v+' tr</title></rect><text class="gval" x="'+(x+bw/2).toFixed(1)+'" y="'+(yy-6).toFixed(1)+'" text-anchor="middle">'+v+'</text>'}).join('')}).join('');
 }else{
  marks=years.map(y=>{const line=(key,cls)=>{const pts=months.map((m,i)=>X(i).toFixed(1)+','+Y(finFleet(y,m.i,kind)[key]).toFixed(1)).join(' ');const dots=months.map((m,i)=>'<circle class="gdot y'+y+' '+cls+'" cx="'+X(i).toFixed(1)+'" cy="'+Y(finFleet(y,m.i,kind)[key]).toFixed(1)+'" r="3.2"><title>'+y+' '+m.lb+' '+(key==='got'?'Thực thu':'Phát sinh')+': '+finFleet(y,m.i,kind)[key]+' tr</title></circle>').join('');return '<polyline class="gline y'+y+' '+cls+'" points="'+pts+'"/>'+dots};return line('arise','')+line('got','got')}).join('');
 }
 const legend=mode==='month'?'<div class="legend"><span><i class="square"></i>Phát sinh</span><span><i class="square got"></i>Thực thu</span></div>':'<div class="legend">'+years.map(y=>'<span><i class="square y'+y+'"></i>'+y+' phát sinh</span><span><i class="square y'+y+' got"></i>'+y+' thực thu</span>').join('')+'</div>';
 const label=kind==='bike'?'Xe máy':kind==='car'?'Ô tô':'Tổng';
 const note=kind==='bike'?'T12/2026: phát sinh 120 tr, thực thu 104 tr. Tháng khác chia theo tỷ lệ tháng 12, là minh họa.':kind==='car'?'T12/2026: phát sinh 125 tr, thực thu 106 tr. Tháng khác chia theo tỷ lệ tháng 12, là minh họa.':'T7–T12/2026 giữ số dashboard. T12: phát sinh 245 tr, thực thu 210 tr. Mốc khác là minh họa.';
 return legend+'<svg class="growth" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+' phát sinh và thực thu, đơn vị triệu đồng"><text class="gaxis" x="'+padL+'" y="14" text-anchor="end">tr</text>'+ticks+marks+labs+'</svg><p class="growth-note">'+esc(note)+'</p>';
}
function financeDash(){
 const p=finPoint();
 const debt=p.arise-p.got;
 const balance='Phát sinh '+p.arise+' tr = thực thu '+p.got+' tr + công nợ '+debt+' tr';
 const delta=p.prev?'So với '+p.prev.label+': phát sinh '+finSigned(p.arise-p.prev.arise)+', thực thu '+finSigned(p.got-p.prev.got):'';
 return head('Tài chính tổng hợp','Tất cả loại xe',btn('Bộ lọc','data-act="filter"','filter')+btn('Xuất Excel','data-act="excel"','download',true))+financeDashFilters()+financeKpis()+'<p class="fin-balance">'+esc(balance)+'</p>'+(delta?'<p class="growth-note fin-delta">'+esc(delta)+'</p>':'')+'<div class="grid two">'+[['Tổng hợp · phát sinh và thực thu (triệu đ)'],['Xe máy · phát sinh và thực thu (triệu đ)','bike'],['Ô tô · phát sinh và thực thu (triệu đ)','car']].map(([title,kind])=>card(title,finChart(kind),finTools(kind)).replace('<section class="card">','<section class="card span-2">')).join('')+card('Phải thu theo loại xe',debtSplit())+'</div>';
}
function financeDebts(){
 const changed=!!String(ui.fq||'').trim()||(ui.fs&&ui.fs!=='Tất cả');
 const list=debtPeople.filter(r=>textOk('fq',r.name+' '+r.id+' '+contractIds(r.name))&&keep('fs','Tất cả',r.status));
 return head('Công nợ tổng hợp người thuê','Tất cả loại xe',btn('Bộ lọc','data-act="filter"','filter')+btn('Xuất Excel','data-act="excel"','download'))+'<div class="filters">'+seek('fq','Tên, SĐT, biển số, hợp đồng')+drop('type','Loại xe',ui.type,['Tất cả loại xe','Xe máy','Ô tô'])+drop('fs','Còn nợ',ui.fs||'Tất cả',opts('Tất cả',debtPeople.map(r=>r.status)))+'<span class="cell-sub">'+(changed?list.length+' kết quả':'12 kết quả')+'</span></div>'+table(['Người thuê','Mã hợp đồng','Xe máy','Ô tô','Tổng đã thu','Tổng còn nợ','Trạng thái'],list.map(r=>[link(r.name,'renters/'+r.id),contractOf(r.name),esc(r.bike),esc(r.car),esc(collected(r.name,'all')),'<b>'+esc(r.total)+'</b>',pill(r.status)]),changed?list.length+' kết quả':'1–5 / 12 kết quả')+'<p class="growth-note">Tổng đã thu chỉ cộng kỳ trạng thái Đã thu. Kỳ một phần chưa tách số.</p>';
}
function xanhDong(n){return xanhMoney(n)+' đ'}
function financeAppLinks(){
 return card('Nguồn dữ liệu','<div class="list-row"><div><b>Xe máy</b><div class="cell-sub">'+esc(xanhWeek.file)+' · '+esc(xanhWeek.period)+'</div></div>'+link('Xem xe máy','bike/app')+'</div><div class="list-row"><div><b>Ô tô</b><div class="cell-sub">Chưa có file tuần này</div></div>'+link('Xem ô tô','car/app')+'</div><div class="list-row"><div><b>App chưa nhập</b><div class="cell-sub">Kỳ 10–16/12</div></div><span>Còn thiếu</span></div>');
}
function financeApp(){
 const kind=ui.type||'Tất cả loại xe';
 const tab=ui.xfin||'Tổng quan';
 const filters='<div class="filters">'+drop('month','Tháng',ui.month,['Tháng 12/2026'])+drop('type','Loại xe',kind,['Tất cả loại xe','Xe máy','Ô tô'])+'</div>';
 const top=head('Xanh SM',xanhWeek.file+' · '+xanhWeek.period,btn('Bộ lọc','data-act="filter"','filter')+btn('Xuất Excel','data-act="excel"','download'))+filters;
 if(kind==='Ô tô')return top+'<section class="card"><div class="empty">Chưa có file Xanh SM ô tô.</div></section>'+financeAppLinks();
 const tabs='<nav class="tabs">'+['Tổng quan','Tài xế','Đơn hàng'].map(name=>'<button type="button" data-act="xfin" data-value="'+name+'"'+(tab===name?' aria-selected="true"':'')+'>'+name+'</button>').join('')+'</nav>';
 const t=xanhWeek.totals;
 let body='';
 if(tab==='Tài xế'){
  const rows=xanhWeek.drivers.map(d=>[esc(d.phone),esc(d.plate),esc(d.sap),esc(d.vehicle),String(d.orders),esc(xanhDong(d.sales)),esc(xanhDong(d.platform)),esc(xanhDong(d.promo)),esc(xanhDong(d.cashFee)),esc(xanhDong(d.wallet)),String(d.insN),esc(xanhDong(d.insAmt)),esc(xanhDong(d.tip)),'<b>'+esc(xanhDong(d.settle))+'</b>']);
  rows.push(['<b>Grand Total</b>','','','',String(xanhWeek.orders),'<b>'+esc(xanhDong(t.sales))+'</b>',esc(xanhDong(t.platform)),esc(xanhDong(t.promo)),esc(xanhDong(t.cashFee)),esc(xanhDong(t.wallet)),String(t.insN),esc(xanhDong(t.insAmt)),esc(xanhDong(t.tip)),'<b>'+esc(xanhDong(t.settle))+'</b>']);
  body=table(['SĐT','Biển số','SAP','Xe','Số đơn','Doanh số','Phí nền tảng 25%','Khuyến mại','Phí tiền mặt','Tiền ví App','Số cuốc BH','Tiền BH','Tip','Thu / hoàn'],rows,xanhWeek.driversN+' tài xế')+
  '<p class="growth-note">Biển số lấy từ sheet order. Sheet tong hop để trống cột biển. Số âm: công ty phải trả tài xế. Chưa khớp hợp đồng ACE.</p>';
 }else if(tab==='Đơn hàng'){
  const q=String(ui.xq||'').trim().toLowerCase();
  const filtered=xanhWeek.rows.filter(r=>!q||r.join(' ').toLowerCase().includes(q));
  const size=20, pages=Math.max(1,Math.ceil(filtered.length/size));
  const cur=Math.min(Math.max(1,parseInt(ui.xpage||'1',10)||1),pages);
  const slice=filtered.slice((cur-1)*size,cur*size);
  const moneyCols={10:1,11:1,12:1,13:1,14:1,15:1};
  const bodyRows=slice.length?slice.map(r=>'<tr>'+r.map((c,i)=>'<td>'+esc(moneyCols[i]?xanhDong(c):i===8?Number(c).toFixed(2):c)+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+xanhWeek.heads.length+'">Không có dòng phù hợp.</td></tr>';
  const from=filtered.length?(cur-1)*size+1:0, to=Math.min(cur*size,filtered.length);
  body='<div class="filters">'+seek('xq','Mã đơn, biển số, SĐT tài xế, SAP')+'</div>'+
  '<section class="card table-card xanh-table"><div class="table-wrap"><table><thead><tr>'+xanhWeek.heads.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+bodyRows+'</tbody></table></div><div class="table-footer"><span>'+from+'–'+to+' / '+filtered.length+' dòng</span><span class="xanh-pager">'+(cur>1?btn('Trước','data-act="xpage" data-value="'+(cur-1)+'"'):'')+(cur<pages?btn('Sau','data-act="xpage" data-value="'+(cur+1)+'"'):'')+'</span></div></section>'+
  '<p class="growth-note">Không hiện SĐT khách và địa chỉ đón trả.</p>';
 }else{
  const dayRows=xanhWeek.days.map(d=>[esc(d.label),String(d.orders),esc(xanhDong(d.sales))]);
  const payRows=xanhWeek.pays.map(p=>[esc(p.name),String(p.orders),esc(xanhDong(p.pay))]);
  body=kpis([['Đơn hoàn tất',String(xanhWeek.orders),xanhWeek.from.slice(0,10)+' – '+xanhWeek.to.slice(0,10),'check'],['Tài xế',String(xanhWeek.driversN),xanhWeek.kind,'user'],['Doanh số',xanhDong(t.sales),'Tổng phí sheet tong hop','wallet'],['Thu / hoàn',xanhDong(t.settle),'Âm là công ty trả tài xế','alert']])+
  '<div class="grid two">'+
  card('Số chốt kỳ',moneyRows([['Phí nền tảng 25%',xanhDong(t.platform)],['Khuyến mại',xanhDong(t.promo)],['Phí tiền mặt',xanhDong(t.cashFee)],['Tiền ví App',xanhDong(t.wallet)],['Bảo hiểm',t.insN+' cuốc · '+xanhDong(t.insAmt)],['Tip',xanhDong(t.tip)],['Quãng đường',String(xanhWeek.distance).replace('.',',')+' km']]))+
  card('Kiểm tra file',moneyRows([['Đơn COMPLETED',String(xanhWeek.orders-xanhWeek.notDone)],['Trùng Order ID',String(xanhWeek.dup)],['Thiếu biển số',String(xanhWeek.blankPlate)],['Thiếu SAP',String(xanhWeek.blankSap)],['Có bảo hiểm OPES',String(xanhWeek.insured)],['Không có mã bảo hiểm',String(xanhWeek.uninsured)]]))+
  '</div>'+
  '<div class="grid two">'+
  card('Đơn theo ngày',bars(xanhWeek.days.map(d=>d.label),[{name:'Số đơn',values:xanhWeek.days.map(d=>d.orders)}],' đơn'))+
  card('Doanh số theo ngày',table(['Ngày','Số đơn','Doanh số'],dayRows))+
  '</div>'+
  '<div class="grid two">'+
  card('Thanh toán',table(['Phương thức','Số đơn','Khách trả'],payRows))+
  card('Dịch vụ và xe',moneyRows(xanhWeek.services.map(s=>[s.name,s.orders+' đơn']).concat(xanhWeek.vehicles.map(s=>[s.name,s.orders+' đơn']))))+
  '</div>'+financeAppLinks();
 }
 return top+tabs+body;
}
function settingsSchedule(){return head('Cài đặt lịch thu','')+card('Thông tin chi tiết',fields([['Thu xe máy','Thứ Năm hằng tuần','lock'],['Thu ô tô','Ngày 10, 20, 30','lock'],['Thu pin','Mùng 5 hằng tháng','lock'],['Nhắc trước hạn','1 ngày'],['Nhắc quá hạn','Mỗi ngày']])+'<div class="row">'+btn('Hủy','data-go="dashboard"')+btn('Lưu lịch thu','data-act="save"','check',true)+'</div>');}
function settingsPenalty(){return head('Cài đặt phí quá hạn','')+card('Thông tin chi tiết',fields([['Ô tô ngày 1 / 2 / 3','200k / 300k / 400k'],['Xe máy ngày 1 / 2 / 3','50k / 100k / 150k'],['Từ ngày 4','Nhập tay']])+'<div class="row">'+btn('Hủy','data-go="settings/schedule"')+btn('Lưu mức gợi ý','data-act="save"','check',true)+'</div>');}
function settingsApp(){return head('Cấu hình chi phí App','')+card('Thông tin chi tiết',fields([['Chi phí App ACE ô tô','12%',1],['Chi phí App ACE xe máy','12%',1]])+'<div class="row">'+btn('Hủy','data-go="settings/schedule"')+btn('Lưu cấu hình','data-act="save"','check',true)+'</div>');}
function settingsUsers(){
 const raw=Object.entries(staffAccounts).map(([id,a])=>[id,a.name,a.role,a.status]);
 const changed=!!String(ui.uq||'').trim()||(ui.ur&&ui.ur!=='Tất cả')||(ui.us&&ui.us!=='Tất cả');
 const list=raw.filter(r=>textOk('uq',r[0]+' '+r[1])&&keep('ur','Tất cả',r[2])&&keep('us','Tất cả',r[3]));
 return head('Quản trị người dùng','',goBtn('Tạo tài khoản','settings/user','plus',true))+'<div class="filters">'+seek('uq','Tên đăng nhập, họ tên')+drop('ur','Vai trò',ui.ur||'Tất cả',opts('Tất cả',raw.map(r=>r[2])))+drop('us','Trạng thái',ui.us||'Tất cả',opts('Tất cả',raw.map(r=>r[3])))+'<span class="cell-sub">'+(changed?list.length+' kết quả':'5 kết quả')+'</span></div>'+table(['Tài khoản','Họ tên','Vai trò','Trạng thái'],list.map(r=>[esc(r[0]),esc(r[1]),esc(r[2]),pill(r[3])]),changed?list.length+' kết quả':'1–5 / 5 kết quả');
}
function settingsUser(){return head('Tạo / sửa tài khoản','',goBtn('Danh sách','settings/users','back'))+card('Thông tin chi tiết',fields([['Tên đăng nhập','xemay',1],['Họ và tên','Trần Minh Đức',1],['Số điện thoại','091 ••• 2458'],['Vai trò',['Nhân viên xe máy','Nhân viên ô tô','Nhân viên xe máy & ô tô','Admin'],'userRole'],['Trạng thái','Hoạt động'],['Mật khẩu ban đầu','••••••••']])+'<div class="row">'+btn('Hủy','data-go="settings/users"')+btn('Lưu tài khoản','data-act="save" data-id="settings/users"','check',true)+'</div>');}
function settingsRoles(){return head('Phân quyền','4 vai trò')+table(['Quyền','Admin','Nhân viên xe máy','Nhân viên ô tô','Nhân viên xe máy & ô tô'],[['Tổng quan / tài chính','Có','Không','Không','Không'],['Người thuê','Có','Có','Có','Có'],['Hợp đồng','Có','Có','Có','Có'],['Xe máy','Có','Có','Không','Có'],['Ô tô','Có','Không','Có','Có'],['Hệ thống','Đầy đủ','Chỉ mật khẩu','Chỉ mật khẩu','Chỉ mật khẩu']].map(r=>r.map(esc)));}
function settingsPassword(){return head('Đổi mật khẩu','')+card('Thông tin chi tiết',fields([['Mật khẩu hiện tại','••••••••',1],['Mật khẩu mới','••••••••',1],['Xác nhận mật khẩu','••••••••',1]])+'<div class="row">'+btn('Hủy','data-go="'+roleHome()+'"')+btn('Đổi mật khẩu','data-act="save"','check',true)+'</div>');}
function settingsLogs(){
 const raw=[['admin','Cập nhật','HĐ-0025','17/12 09:41'],['xemay','Tạo','GN-0157','17/12 09:28'],['oto','Ghi nhận thu','PT-0128','17/12 09:15'],['xemay','Cập nhật','29A1-456.78','17/12 08:56'],['admin','Đăng nhập','Tài khoản','17/12 08:30']];
 const changed=!!String(ui.lq||'').trim()||(ui.la&&ui.la!=='Tất cả');
 const list=raw.filter(r=>textOk('lq',r.join(' '))&&keep('la','Tất cả',r[1]));
 return head('Nhật ký hoạt động','')+'<div class="filters">'+seek('lq','Tài khoản, đối tượng, thao tác')+drop('lday','Thời gian',ui.lday||'Hôm nay',['Hôm nay'])+drop('la','Thao tác',ui.la||'Tất cả',opts('Tất cả',raw.map(r=>r[1])))+'<span class="cell-sub">'+(changed?list.length+' kết quả':'68 kết quả')+'</span></div>'+table(['Tài khoản','Thao tác','Đối tượng','Thời gian'],list.map(r=>r.map(esc)),changed?list.length+' kết quả':'1–5 / 68 kết quả');
}

function fleet(type,rest){
 const plate=rest[1]?decodeURIComponent(rest[1]):'';
 const key=rest[0]||'overview';
 if(key==='overview')return fleetHome(type);
 if(key==='notifications')return dueNotices(type);
 if(key==='vehicles')return vehiclesPage(type);
 if(key==='vehicle-new')return vehicleForm(type);
 if(key==='vehicle'&&rest[2]==='edit')return vehicleForm(type,plate);
 if(key==='vehicle'&&rest[2]==='photos')return photoPage(type,plate);
 if(key==='vehicle'&&rest[2]==='docs')return docsPage(type,plate);
 if(key==='vehicle')return vehicleDetail(type,plate);
 if(key==='docs')return docAlerts(type);
 if(key==='import')return importPage(type);
 if(key==='debts'&&rest[1]==='rent'&&rest[2])return periodDetail(type);
 if(key==='debts'&&rest[1]==='rent')return rentPeriods(type);
 if(key==='debts'&&rest[1]==='pin')return pinPeriods();
 if(key==='debts'&&rest[1]==='renters')return renterDebts(type);
 if(key==='debts')return debtsHome(type);
 if(key==='debt')return debtDetail(type,plate);
 if(key==='invoice')return invoice(type);
 if(key==='payment')return payment(type,rest[1]||'KH-0025');
 if(key==='maintenance'&&rest[1]==='new')return maintenanceNew(type);
 if(key==='maintenance')return maintenance(type);
 if(key==='costs'&&rest[1]==='new')return costs(type,decodeURIComponent(rest[2]||''),true);
 if(key==='costs')return costs(type,decodeURIComponent(rest[1]||''),false);
 if(key==='reduction')return reduction(type);
 if(key==='app'&&rest[1]==='file')return appFile(type,rest[2]);
 if(key==='app'&&rest[1]==='check')return appCheck(type);
 if(key==='app'&&rest[1]==='errors')return appErrors(type);
 if(key==='app'&&rest[1]==='confirm')return appConfirm(type);
 if(key==='app'&&rest[1]==='manual')return appManual();
 if(key==='app'&&rest[1]==='reconcile')return reconcile(type);
 if(key==='app'&&rest[1]==='detail')return reconcileDetail(type);
 if(key==='app'&&rest[1]==='adjust')return appAdjust(type);
 if(key==='app')return appHome(type);
 return fleetHome(type);
}
function renderPage(){
 const p=route.split('/');
 if(route==='dashboard')return dashboard();
 if(route==='notifications')return notifications();
 if(route==='renters')return rentersPage();
 if(route==='renters/new')return renterForm();
 if(p[0]==='renters'&&p[1]){
  const r=findRenter(p[1]); if(!r)return missing();
  if(p[2]==='edit')return renterForm(r);
  if(p[2]==='cccd')return renterCccd(r);
  if(p[2]==='detail')return renterDetail(r,p[3]==='assets'?'assets':p[3]==='payments'?'payments':'overview');
  if(p[2]==='pins')return pinHistory(r);
  if(p[2]==='pin')return pinAction(r);
  return renterProfile(r);
 }
 if(route==='contracts')return contractsPage();
 if(route==='contracts/new')return contractNew(0);
 if(route==='contracts/new/assets')return contractNew(1);
 if(route==='contracts/new/fees')return contractNew(2);
 if(route==='contracts/new/files')return contractNew(3);
 if(p[0]==='contracts'&&p[1]){
  const c=findContract(decodeURIComponent(p[1])); if(!c)return missing();
  if(p[2]==='assets')return contractDetail(c,'assets');
  if(p[2]==='charges')return contractDetail(c,'charges');
  if(p[2]==='charge-new')return chargeNew(c);
  if(p[2]==='charge')return chargeNew(c,Number(p[3]));
  if(p[2]==='settlement')return contractDetail(c,'settlement');
  if(p[2]==='maintenance')return contractMaint(c);
  return contractDetail(c,'overview');
 }
 if(route==='handover')return handHome();
 if(p[0]==='handover'&&(p[1]==='give'||p[1]==='return')){
  if(!p[2])return handoverList(p[1]);
  const c=findContract(decodeURIComponent(p[2])); if(!c)return missing();
  if(p[3]==='photos')return handoverPhotos(c,p[1]);
  return handoverForm(c,p[1]);
 }
 if(p[0]==='handover'&&p[1]){
  const c=findContract(decodeURIComponent(p[1])); if(!c)return missing();
  if(p[2]==='give')return handoverForm(c,'give');
  if(p[2]==='give-photos')return handoverPhotos(c,'give');
  if(p[2]==='return')return handoverForm(c,'return');
  if(p[2]==='return-photos')return handoverPhotos(c,'return');
  return handoverDetail(c);
 }
 if(p[0]==='bike'||p[0]==='car')return fleet(p[0],p.slice(1));
 if(route==='finance'||route==='finance/overview')return financeDash();
 if(route==='finance/debts')return financeDebts();
 if(route==='finance/app')return financeApp();
 if(route==='settings'||route==='settings/schedule')return settingsSchedule();
 if(route==='settings/penalty')return settingsPenalty();
 if(route==='settings/app')return settingsApp();
 if(route==='settings/users')return settingsUsers();
 if(route==='settings/user')return settingsUser();
 if(route==='settings/roles')return settingsRoles();
 if(route==='settings/password')return settingsPassword();
 if(route==='settings/logs')return settingsLogs();
 return missing();
}
function missing(){return '<div class="empty">Không tìm thấy màn này. '+goBtn('Về trang của bạn',roleHome())+'</div>'}
function searchModal(){
 const items=[...navGroups.flatMap(g=>(g.children||[[g.name,g.id]]).map(([n,t])=>[g.name+' · '+n,t])),...renters.map(r=>[r.name+' · '+r.id,'renters/'+r.id]),...contracts.map(c=>[c.id+' · '+c.renter,'contracts/'+c.id])].filter(([,t])=>roleOk(t));
 $('#modal-root').innerHTML='<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="Tìm kiếm"><div class="modal-header"><div><h2>Tìm kiếm</h2></div><button class="iconbtn" data-act="modal-close" aria-label="Đóng">'+I('close')+'</button></div><div class="modal-body"><div class="inp">'+I('search')+'<input id="q" placeholder="Tên, biển số, hợp đồng hoặc màn hình"></div><div id="hits" style="margin-top:12px"></div></div></section></div>';
 const draw=()=>{const q=($('#q').value||'').toLowerCase();$('#hits').innerHTML=items.filter(x=>x[0].toLowerCase().includes(q)).slice(0,12).map(([n,t])=>'<div class="list-row">'+link(n,t)+'</div>').join('')||'<div class="empty">Không có kết quả.</div>'};
 $('#q').oninput=draw;draw();$('#q').focus();
}
function accountModal(){
 $('#modal-root').innerHTML='<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="Tài khoản"><div class="modal-header"><div><h2>'+esc(role)+'</h2><p>Demo nội bộ · 18/12/2026</p></div><button class="iconbtn" data-act="modal-close" aria-label="Đóng">'+I('close')+'</button></div><div class="modal-body"><p>'+esc({'Admin':'Toàn bộ menu.','Nhân viên xe máy':'Người thuê, hợp đồng, xe máy. Hệ thống chỉ đổi mật khẩu.','Nhân viên ô tô':'Người thuê, hợp đồng, ô tô. Hệ thống chỉ đổi mật khẩu.','Nhân viên xe máy & ô tô':'Người thuê, hợp đồng, xe máy và ô tô. Hệ thống chỉ đổi mật khẩu.'}[role]||'')+'</p></div><div class="modal-footer"><button class="btn" data-act="modal-close">Đóng</button><button class="btn pri" data-act="logout">Đăng xuất</button></div></section></div>';
}
function closeModal(){$('#modal-root').innerHTML=''}
function maintModal(type){
 const picked=maintPickCount(type);
 const cur=ui['maint-to-'+type]||'Hoàn tất';
 $('#modal-root').innerHTML='<div class="modal-backdrop"><section class="modal maint-pop" role="dialog" aria-modal="true" aria-label="Chọn trạng thái"><div class="modal-header"><div><h2>Chọn trạng thái</h2><p>'+picked+' lịch đã chọn</p></div><button class="iconbtn" type="button" data-act="modal-close" aria-label="Đóng">'+I('close')+'</button></div><div class="modal-body"><div class="maint-opts">'+['Chờ','Đang làm','Hoàn tất'].map(s=>'<button type="button" class="maint-opt'+(s===cur?' on':'')+'" data-act="maint-choose" data-value="'+s+'">'+pill(s)+'</button>').join('')+'</div></div><div class="modal-footer"><button class="btn" type="button" data-act="modal-close">Hủy</button><button class="btn pri" type="button" data-act="maint-confirm">Cập nhật</button></div></section></div>';
}
function filterModal(){
 $('#modal-root').innerHTML='<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="Khoảng ngày"><div class="modal-header"><div><h2>Khoảng ngày</h2></div><button class="iconbtn" type="button" data-act="modal-close" aria-label="Đóng">'+I('close')+'</button></div><div class="modal-body" id="filter-form">'+datePair()+'</div><div class="modal-footer"><button class="btn" type="button" data-act="filter-reset">Đặt lại</button><button class="btn pri" type="button" data-act="filter-apply">Áp dụng</button></div></section></div>';
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-go],[data-act]');
 if(!el){document.querySelectorAll('.dd.open').forEach(d=>{d.classList.remove('open');d.querySelector('.dd-btn')?.setAttribute('aria-expanded','false')});if(e.target.classList&&e.target.classList.contains('modal-backdrop'))closeModal();else if(calOpen&&!(e.target.closest&&e.target.closest('.cal'))){calOpen='';if($('#filter-form'))filterModal();else render()}return}
 if(el.dataset.go){e.preventDefault();closeModal();const id=notices.find(n=>n.to===el.dataset.go);if(id&&!readIds.includes(id.id)){readIds.push(id.id);saveRead()}go(el.dataset.go);return}
 const act=el.dataset.act;
 if(act==='menu')document.body.classList.toggle('nav-open');
 else if(act==='modal-close')closeModal();
 else if(act==='search')searchModal();
 else if(act==='account')accountModal();
 else if(act==='logout'){session=false;try{localStorage.removeItem('ace-session')}catch(err){}closeModal();render()}
 else if(act==='excel')toast('Đã chuẩn bị tệp Excel minh họa.');
 else if(act==='filter')filterModal();
 else if(act==='filter-reset'){ui.month='Tháng 12/2026';ui.type='Tất cả loại xe';ui.from='01/12/2026';ui.to='18/12/2026';closeModal();render()}
 else if(act==='filter-apply'){closeModal();render();toast('Đã áp dụng bộ lọc.')}
 else if(act==='dd-toggle'){const box=el.closest('.dd');const open=box.classList.contains('open');document.querySelectorAll('.dd.open').forEach(d=>{d.classList.remove('open');d.querySelector('.dd-btn')?.setAttribute('aria-expanded','false')});if(!open){box.classList.add('open');el.setAttribute('aria-expanded','true')}}
 else if(act==='dd-pick'){const raw=el.dataset.value;const key=el.dataset.ui;ui[key]=raw.indexOf('Trạng thái: ')===0?raw.slice(12):raw;if(key==='finPick'){const m=/Tháng (\d+)\/(\d+)/.exec(raw);if(m){ui.finYear=m[2];ui.finFocus=String(+m[1]-1)}}if($('#filter-form'))filterModal();else render()}
 else if(act==='maint-pick'){const type=route.startsWith('car/')?'car':'bike';ui['maint-'+type+'-'+el.dataset.id]=el.checked?'1':'0';render()}
 else if(act==='maint-all'){const type=route.startsWith('car/')?'car':'bike';maintShown(type).forEach(x=>{ui['maint-'+type+'-'+x.r[0]]=el.checked?'1':'0'});render()}
 else if(act==='maint-apply'){const type=route.startsWith('car/')?'car':'bike';if(!maintPickCount(type)){toast('Chọn ít nhất một lịch.');return}if(!ui['maint-to-'+type])ui['maint-to-'+type]='Hoàn tất';maintModal(type)}
 else if(act==='maint-choose'){const type=route.startsWith('car/')?'car':'bike';ui['maint-to-'+type]=el.dataset.value;maintModal(type)}
 else if(act==='maint-confirm'){const type=route.startsWith('car/')?'car':'bike';const target=ui['maint-to-'+type]||'Hoàn tất';let n=0;maintShown(type).forEach(x=>{if(!maintOn(type,x.r[0],x.i))return;x.r[4]=target;if(target==='Hoàn tất')x.r[3]='18/12/2026';n++});closeModal();render();toast(n?'Đã cập nhật '+n+' lịch.':'Chọn ít nhất một lịch.')}
 else if(act==='xanh-import'){go(el.dataset.id+'/app/check');return}
 else if(act==='xfin'){ui.xfin=el.dataset.value;ui.xpage='1';render()}
 else if(act==='xsheet'){ui.xsheet=el.dataset.value;ui.xpage='1';render()}
 else if(act==='xpage'){ui.xpage=el.dataset.value;render()}
 else if(act==='cost-save'){const type=route.startsWith('car/')?'car':'bike';const plate=(document.querySelector('[data-cost="plate"]')?.value||'').trim();const amount=(document.querySelector('[data-cost="amount"]')?.value||'').trim();if(!plate||!amount){toast('Nhập số tiền.');return}costBook[type][plate]={kind:(document.querySelector('[data-cost="kind"]')?.value||'').trim(),day:(document.querySelector('[data-cost="day"]')?.value||'').trim(),amount,ace:(document.querySelector('[data-cost="ace"]')?.value||'').trim(),renter:(document.querySelector('[data-cost="renter"]')?.value||'').trim(),note:(document.querySelector('[data-cost="note"]')?.value||'').trim()};go(type+'/maintenance')}
 else if(act==='maint-add'){const type=route.startsWith('car/')?'car':'bike';const plate=(document.querySelector('[data-maint="plate"]')?.value||'').trim();const item=(document.querySelector('[data-maint="item"]')?.value||'').trim();if(!plate||!item){toast('Nhập biển số và hạng mục.');return}const km=(document.querySelector('[data-maint="km"]')?.value||'').trim();const day=(document.querySelector('[data-maint="day"]')?.value||'').trim();const status=document.querySelector('[data-maint="status"]')?.value||'Chờ';maintBook[type].push([plate,item,km,day,status]);ui['maint-'+type+'-'+plate]='0';go(type+'/maintenance')}
 else if(act==='date-open'){calOpen=calOpen===el.dataset.date?'':el.dataset.date;if($('#filter-form'))filterModal();else render()}
 else if(act==='date-pick'){ui[el.dataset.date]=el.dataset.value;calOpen='';if($('#filter-form'))filterModal();else render()}
 else if(act==='copy'){navigator.clipboard?.writeText('ACE | PHIẾU THÔNG BÁO THU TIỀN\nKhách: Nguyễn Văn An · KH-0025\nTỔNG CỘNG: '+(el.dataset.id||'1.165.000 đ'));toast('Đã copy nội dung phiếu thu.')}
 else if(act==='read'){if(!readIds.includes(el.dataset.id))readIds.push(el.dataset.id);saveRead();render();toast('Đã đánh dấu đã đọc.')}
 else if(act==='notices-read'){readIds=notices.map(n=>n.id);saveRead();render();toast('Đã đánh dấu đã đọc.')}
 else if(act==='save'){toast('Đã lưu minh họa. Dữ liệu này không phải số liệu thực.');if(el.dataset.id)go(el.dataset.id)}
 else if(act==='asset-pick'){ui['pick-'+el.dataset.id]=el.checked?'1':'0';render()}
 else if(act==='hand-pick'){ui[el.dataset.key]=el.checked?'1':'0';render()}
 else if(act==='sale-mode'){ui.saleMode=el.dataset.value;render()}
 else if(act==='debt-mode'){ui.debtMode=el.dataset.value;render()}
 else if(act==='sale-year'){const y=el.dataset.value;const on=saleYearList.filter(saleYearOn);if(!(on.length===1&&on[0]===y)){ui['sale-y-'+y]=saleYearOn(y)?'0':'1';render()}}
 else if(act==='fin-mode'){ui['fin-mode-'+(el.dataset.id||'all')]=el.dataset.value;render()}
 else if(act==='fin-year'){const kind=el.dataset.id||'all';const y=el.dataset.value;const on=finYears.filter(yy=>finYearOn(kind,yy));if(!(on.length===1&&on[0]===y)){ui['fin-y-'+kind+'-'+y]=finYearOn(kind,y)?'0':'1';render()}}
 else if(act==='fin-month'){const kind=el.dataset.id||'all';const i=+el.dataset.value;const was=finMonthOn(kind,i);if(was&&saleMonthLabels.filter((_,n)=>finMonthOn(kind,n)).length===1)return;ui['fin-m-'+kind+'-'+i]=was?'0':'1';render()}
 else if(act==='asset-drop'){ui['gone-'+el.dataset.id]='1';ui['pick-'+el.dataset.id]='0';render()}
 else if(act==='asset-add'){const back=contractAssets.find(r=>ui['gone-'+r[0]]==='1');if(!back){toast('Đã chọn đủ 5 tài sản.');return}ui['gone-'+back[0]]='0';ui['pick-'+back[0]]='1';render()}
});
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset||!el.dataset.flt)return;ui[el.dataset.flt]=el.value;if(el.dataset.flt==='xq')ui.xpage='1';const pos=el.selectionStart,key=el.dataset.flt;render();const next=document.querySelector('[data-flt="'+key+'"]');if(next){next.focus();try{next.setSelectionRange(pos,pos)}catch(err){}}});
document.addEventListener('change',e=>{const el=e.target;if(!el.matches||!el.matches('select[data-ui]'))return;ui[el.dataset.ui]=el.value});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const had=!!calOpen;calOpen='';closeModal();document.querySelectorAll('.dd.open').forEach(d=>d.classList.remove('open'));document.body.classList.remove('nav-open');if(had)render()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchModal()}});
window.addEventListener('hashchange',()=>{const r=decodeURIComponent(location.hash.slice(1));if(r&&r!==route)go(r)});
if(session)go(decodeURIComponent(location.hash.slice(1))||'dashboard');else render();
