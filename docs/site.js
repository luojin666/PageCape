'use strict';
const views = {
  reference:['从结论跳回原文','点一下报告里的本地引用，右栏就会打开对应文件，标出引用的行。','左栏的海岸观察手记引用了右栏的 JSON 观测记录，原文第 13 至 19 行已高亮'],
  overview:['几十个文件，一眼找到','按 ⇧⌘O 打开总览，输入文件名或目录。方向键选择，按空格快速预览。','按五列排列的 53 份观测文件，重名文件标出了所在目录'],
  epub:['读到哪一章，记到哪一章','在章节间跳转，按 ⌘B 加书签。再打开同一本书，可以从上次的位置接着读。','图文 EPUB 电子书的章节与跨河插画'],
  ocr:['把图片上的字复制出来','翻到多页 TIFF 中需要的那一页，在 Mac 本机识别文字。复制前可以对照原图校正。','多页 TIFF 的图像和识别结果'],
  night:['夜里读，保留对照视野','在设置里选择深色外观，也可以跟随系统切换。文档和数据仍能并排看。','深色外观中的 Markdown 手记与 JSON 原始记录']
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
  rows.forEach(row=>{row.hidden=!(row.dataset.keys+' '+row.querySelector('dt').textContent.toLowerCase()).includes(value)});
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
