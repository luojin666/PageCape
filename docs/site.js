'use strict';
const views = {
  overview:['不同格式，一起打开','把文件夹拖进阅岬，选中文件按空格预览。用方向键换一份，按回车打开。','阅岬的文件总览中打开了 53 份文件，包括 Markdown 简报、CSV 表格、JSON 数据和文本日志'],
  reference:['文档和数据，并排阅读','左边读 Markdown 手记，右边展开 JSON 数据。两种格式各自保留适合阅读的排版。','左侧是排版后的海岸观察手记，右侧是同一份观测的 JSON 数据'],
  epub:['读到哪一章，记到哪一章','调到舒服的字号，按 ⌘B 加书签。下次打开这本书，从上次读到的地方继续。','图文 EPUB 电子书的章节与跨河插画'],
  ocr:['把图片上的字复制出来','翻到多页 TIFF 中需要的那一页，在 Mac 本机识别文字。复制前可以对照原图校正。','多页 TIFF 的图像和识别结果'],
  night:['夜里也能舒适阅读','从文档切换到代码，深色外观始终一致。也可以让阅岬跟随 Mac 的外观设置。','深色外观中的 Markdown 手记与 JSON 原始记录']
};
const buttons = Array.from(document.querySelectorAll('[data-scene]'));
const frame=document.querySelector('.screen'), picture=frame.querySelector('img'), dialog=document.querySelector('dialog');
function change(button){
  const key=button.dataset.scene, item=views[key];
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  frame.href=picture.src='assets/'+key+'.png';
  picture.alt=item[2];
  document.querySelector('figcaption strong').textContent=item[0];
  document.querySelector('figcaption span').textContent=item[1];
  picture.classList.remove('reveal');
  requestAnimationFrame(()=>picture.classList.add('reveal'));
}
buttons.forEach((b,i)=>{
  b.addEventListener('click',()=>change(b));
  b.addEventListener('keydown',event=>{
    const index={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:buttons.length-1}[event.key];
    if(index===undefined)return;
    event.preventDefault();
    const next=buttons[(index+buttons.length)%buttons.length];
    next.focus();change(next);
  });
});
frame.addEventListener('click',event=>{
  if(!dialog.showModal||event.metaKey||event.ctrlKey||event.shiftKey)return;
  event.preventDefault();
  const preview=dialog.querySelector('img');
  preview.src=dialog.querySelector('a').href=picture.src;
  preview.alt=picture.alt;
  dialog.showModal();
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const rows=Array.from(document.querySelectorAll('dl>div'));
document.querySelector('#filter').addEventListener('input',event=>{
  const value=event.target.value.trim().toLowerCase().replace(/^\./,'');
  const exact = value && rows.some(row => row.dataset.keys.split(' ').includes(value));
  rows.forEach(row=>{
    const keys = row.dataset.keys.split(' ');
    row.hidden = exact ? !keys.includes(value) : !(row.dataset.keys+' '+row.querySelector('dt').textContent.toLowerCase()).includes(value);
  });
  document.querySelector('#noresult').hidden=rows.some(row=>!row.hidden);
});
function revealDetails(){
  const target=document.getElementById(location.hash.slice(1));
  if(target?.tagName==='DETAILS')target.open=true;
}
addEventListener('hashchange',revealDetails);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{
  const target=document.getElementById(a.hash.slice(1));
  if(target?.tagName==='DETAILS')target.open=true;
}));
revealDetails();
