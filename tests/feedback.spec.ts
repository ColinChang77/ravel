import { test, expect } from '@playwright/test';
import type { Note } from '../lib/data';
const screenshotDir=process.env.UPDATE_SCREENSHOTS==='1'?'docs/screenshots':'.next/test-results/screenshots';
for (const width of [1440,390]) {
 test(`owner feedback ${width}`, async ({page})=>{
  await page.setViewportSize({width,height:1000});
  await page.goto('http://localhost:3100');
  const nav=async(name:string)=>page.getByRole('navigation').getByRole('button',{name,exact:true}).click();
  await nav('匯入收藏');
  await page.getByRole('button',{name:'文字',exact:true}).click();
  await page.getByLabel('想保留的原文').fill('英文單字 English vocabulary 練習');
  await page.getByLabel('新增標籤').fill('我的課堂');
  await page.getByRole('button',{name:'加入標籤',exact:true}).click();
  await page.getByRole('button',{name:'產生摘要與標籤',exact:true}).click();
  await expect(page.getByLabel('編輯摘要標題')).toBeVisible();
  await expect(page.getByText('已歸類・英文學習')).toBeVisible();
  await expect(page.getByLabel('移除標籤 ETF',{exact:true})).toHaveCount(0);
  await expect(page.getByLabel('移除標籤 我的課堂',{exact:true})).toBeVisible();
  await page.getByLabel('編輯摘要標題').click();
  await page.getByLabel('摘要標題',{exact:true}).fill('A 我的英文筆記');
  await page.getByLabel('摘要標題',{exact:true}).press('Enter');
  await page.getByLabel('編輯摘要標題').click();
  await page.getByLabel('摘要標題',{exact:true}).fill('取消修改');
  await page.getByLabel('摘要標題',{exact:true}).press('Escape');
  await expect(page.getByLabel('編輯摘要標題')).toContainText('A 我的英文筆記');
  await page.getByLabel('編輯摘要標題').click();
  await page.getByLabel('摘要標題',{exact:true}).fill('A 英文筆記已修改');
  await page.getByRole('heading',{name:'AI 摘要',exact:true,level:3}).click();
  await page.getByLabel('移除標籤 英文單字',{exact:true}).click();
  await page.getByLabel('新增標籤').fill('專注');
  await page.getByRole('button',{name:'加入標籤',exact:true}).click();
  await page.reload();await nav('AI 摘要');
  await expect(page.getByLabel('編輯摘要標題')).toContainText('A 英文筆記已修改');
  await expect(page.getByLabel('移除標籤 專注',{exact:true})).toBeVisible();
  await nav('個人知識庫');
  for(const sort of ['oldest','title','tags','newest']) {
   await page.getByLabel('摘要排序').selectOption(sort);
   const stored:Note[]=await page.evaluate(()=>JSON.parse(localStorage.getItem('ravel-demo-v2')!).notes);
   const expected=[...stored].sort((a,b)=>sort==='oldest'?(a.createdAt||'').localeCompare(b.createdAt||''):sort==='title'?a.title.localeCompare(b.title,'zh-TW'):sort==='tags'?b.tags.length-a.tags.length:(b.createdAt||'').localeCompare(a.createdAt||''));
   await expect(page.locator('.notecard h3')).toHaveText(expected.map(n=>n.title));
  }
  await page.getByLabel('摘要排序').selectOption('tags');
  await page.getByLabel('摘要排序').selectOption('title');
  await page.getByLabel('標籤篩選').selectOption('我的課堂');
  await expect(page.locator('.notecard')).toHaveCount(1);
  await page.screenshot({path:`${screenshotDir}/03-library-${width===390?'mobile':'desktop'}.png`,fullPage:true});
  await page.reload();await nav('個人知識庫');await expect(page.getByLabel('摘要排序')).toHaveValue('title');
  await nav('知識地圖');
  const node=page.locator('.react-flow__node').filter({hasText:'A 英文筆記已修改'});
  await expect(node).toBeVisible();
  await page.waitForTimeout(500);
  await node.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const before=await node.boundingBox();
  const positions=await page.locator('.react-flow__node').evaluateAll(els=>els.map(el=>el.getAttribute('style')));
  await page.mouse.move(before!.x+before!.width/2,before!.y+before!.height/2);await page.waitForTimeout(600);
  await expect(node.locator('.conceptnode')).toHaveClass(/focused/);
  for(let i=0;i<15;i++){await page.mouse.move(before!.x+20+i,before!.y+30);await page.waitForTimeout(20);}
  expect(await node.boundingBox()).toEqual(before);
  expect(await page.locator('.react-flow__node').evaluateAll(els=>els.map(el=>el.getAttribute('style')))).toEqual(positions);
  await expect(node.locator('.conceptnode')).toHaveClass(/focused/);
  await page.screenshot({path:`${screenshotDir}/04-map-${width===390?'mobile':'desktop'}.png`,fullPage:true});
  await nav('AI 摘要');
  await page.screenshot({path:`${screenshotDir}/02-summary-${width===390?'mobile':'desktop'}.png`,fullPage:true});
  await page.getByRole('button',{name:'刪除摘要',exact:true}).click();
  await page.getByRole('button',{name:'取消',exact:true}).click();
  await expect(page.getByLabel('編輯摘要標題')).toBeVisible();
  await page.getByRole('button',{name:'刪除摘要',exact:true}).click();
  await page.getByRole('button',{name:'確認刪除',exact:true}).click();
  await expect(page.locator('.notecard').filter({hasText:'A 英文筆記已修改'})).toHaveCount(0);
  await page.getByRole('button',{name:'復原',exact:true}).click();
  await nav('AI 摘要');await expect(page.getByLabel('編輯摘要標題')).toContainText('A 英文筆記已修改');
  await page.getByRole('button',{name:'刪除摘要',exact:true}).click();await page.getByRole('button',{name:'確認刪除',exact:true}).click();
  await nav('知識地圖');await expect(page.getByText('A 英文筆記已修改',{exact:true})).toHaveCount(0);
  await page.reload();await nav('個人知識庫');await expect(page.locator('.notecard')).toHaveCount(24);
  await page.getByRole('button',{name:'重設示範資料',exact:true}).last().click();await page.getByRole('button',{name:'確認重設',exact:true}).click();
  await nav('匯入收藏');
  await page.getByRole('button',{name:'文字',exact:true}).click();
  await page.getByLabel('想保留的原文').fill('今天路邊看到一朵小花');
  await page.getByRole('button',{name:'產生摘要與標籤',exact:true}).click();
  await expect(page.getByText('已歸類・未分類')).toBeVisible();
  await expect(page.locator('.tageditor .tag')).toHaveCount(0);
  await nav('匯入收藏');await page.screenshot({path:`${screenshotDir}/01-import-${width===390?'mobile':'desktop'}.png`,fullPage:true});
 });
 test(`map visibility remains stable ${width}`,async({page})=>{
  await page.setViewportSize({width,height:1000});await page.goto('http://localhost:3100');
  const nav=async(name:string)=>page.getByRole('navigation').getByRole('button',{name,exact:true}).click();
  for(const edited of [false,true]) {
   if(edited){
    await nav('AI 摘要');
    await page.getByLabel('新增標籤').fill('hover 回歸');
    await page.getByRole('button',{name:'加入標籤',exact:true}).click();
   }
   await nav('知識地圖');
   const node=page.locator('.react-flow__node[data-id="note-0"]');
   await expect(node).toBeVisible();await node.scrollIntoViewIfNeeded();
   await page.mouse.move(0,0);await page.waitForTimeout(500);
   const positions=await page.locator('.react-flow__node').evaluateAll(els=>els.map(el=>(el as HTMLElement).style.transform));
   await page.evaluate(()=>{
    const nodes=Array.from(document.querySelectorAll<HTMLElement>('.react-flow__node'));
    const stats={hiddenMutations:0,hiddenFrames:0,frames:0};
    const observer=new MutationObserver(records=>{
     for(const record of records){
      if(record.target instanceof HTMLElement && record.target.matches('.react-flow__node') &&
       (record.target.style.visibility==='hidden'||/visibility:\s*hidden/.test(record.oldValue||'')))stats.hiddenMutations++;
     }
    });
    observer.observe(document.querySelector('.map')!,{subtree:true,attributes:true,attributeFilter:['style'],attributeOldValue:true});
    let running=true;
    function sample(){if(!running)return;stats.frames++;if(nodes.some(n=>getComputedStyle(n).visibility==='hidden'))stats.hiddenFrames++;requestAnimationFrame(sample);}
    requestAnimationFrame(sample);
    (window as typeof window & {stopHoverProbe?:()=>typeof stats}).stopHoverProbe=()=>{running=false;observer.disconnect();return stats;};
   });
   await node.hover();
   await expect(node.locator('.conceptnode')).toHaveClass(/focused/);
   await page.waitForTimeout(2000);
   await page.mouse.move(0,0);await page.waitForTimeout(250);
   const stats=await page.evaluate(()=>(window as typeof window & {stopHoverProbe:()=>{hiddenMutations:number;hiddenFrames:number;frames:number}}).stopHoverProbe());
   expect(stats.frames).toBeGreaterThan(10);
   expect(stats.hiddenMutations,`edited=${edited}`).toBe(0);
   expect(stats.hiddenFrames,`edited=${edited}`).toBe(0);
   expect(await page.locator('.react-flow__node').evaluateAll(els=>els.map(el=>(el as HTMLElement).style.transform))).toEqual(positions);
   console.log(JSON.stringify({width,edited,...stats}));
  }
 });
 test(`seed topic and obsolete filter ${width}`,async({page})=>{
  await page.setViewportSize({width,height:1000});await page.goto('http://localhost:3100');
  const nav=async(name:string)=>page.getByRole('navigation').getByRole('button',{name,exact:true}).click();
  await nav('AI 摘要');
  await page.getByLabel('新增標籤').fill('唯一測試標籤');await page.getByRole('button',{name:'加入標籤',exact:true}).click();
  await expect(page.getByText('已歸類・ETF 入門')).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ravel-demo-v2')!).notes.find((n:Note)=>n.id==='note-0').topic)).toBe('ETF 入門');
  await page.getByLabel('編輯摘要標題').click();await page.getByLabel('摘要標題',{exact:true}).fill('不可儲存');
  // Force a blur even if the browser does not naturally emit one on unmount.
  await page.getByLabel('摘要標題',{exact:true}).evaluate(el=>{el.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));el.dispatchEvent(new FocusEvent('focusout',{bubbles:true}));});
  await expect(page.getByLabel('編輯摘要標題')).not.toContainText('不可儲存');
  await nav('個人知識庫');await expect(page.locator('.segmented').getByRole('button',{name:'ETF',exact:true})).toHaveCount(0);
  await page.getByLabel('標籤篩選').selectOption('唯一測試標籤');await page.locator('.notecard').click();
  await page.getByLabel('移除標籤 唯一測試標籤',{exact:true}).click();await nav('個人知識庫');await expect(page.getByLabel('標籤篩選')).toHaveValue('全部');
  await nav('AI 摘要');while(await page.locator('.tageditor .tag').count())await page.locator('.tageditor .tag').first().click();
  await expect(page.getByText('已歸類・ETF 入門')).toBeVisible();
  await page.getByLabel('新增標籤').fill('刪除篩選');await page.getByRole('button',{name:'加入標籤',exact:true}).click();
  await nav('個人知識庫');await page.getByLabel('標籤篩選').selectOption('刪除篩選');await page.locator('.notecard').click();
  await page.getByRole('button',{name:'刪除摘要',exact:true}).click();await page.getByRole('button',{name:'確認刪除',exact:true}).click();await expect(page.getByLabel('標籤篩選')).toHaveValue('全部');
  await expect(page.locator('.notecard')).toHaveCount(23);
 });
 test(`empty storage and legacy ${width}`,async({page})=>{
  await page.setViewportSize({width,height:900});await page.goto('http://localhost:3100');await page.waitForTimeout(300);
  await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ravel-demo-v2')!);s.notes=[];s.selected='';delete s.sort;localStorage.setItem('ravel-demo-v2',JSON.stringify(s));});
  await page.reload();await page.getByRole('navigation').getByRole('button',{name:'個人知識庫',exact:true}).click();await expect(page.getByLabel('摘要排序')).toHaveValue('newest');
  await page.getByRole('navigation').getByRole('button',{name:'AI 摘要',exact:true}).click();await expect(page.getByLabel('編輯摘要標題')).toContainText('尚無收藏');
  await page.reload();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('ravel-demo-v2')!).notes.length)).toBe(0);
 });
}
