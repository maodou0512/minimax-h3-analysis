(function(root){
  const multiAgent = /(?:多\s*[-‐‑–—]?\s*agent(?:s)?|multi\s*[-‐‑–—]?\s*agent(?:s)?|多智能体)/ig;
  function escapeRegExp(text){return text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
  function parseQuery(query){
    // Keep this domain term intact even when users insert spaces or hyphens.
    const normalized=query.trim().replace(multiAgent, '\u0001');
    return (normalized.match(/"[^"]+"|“[^”]+”|\u0001|[^\s\u0001]+/g)||[]).map(part=>{
      if(part.replace(/^["“]|["”]$/g,'')==='\u0001')return {label:'多 Agent',pattern:'(?:多\\s*[-‐‑–—]?\\s*agent(?:s)?|multi\\s*[-‐‑–—]?\\s*agent(?:s)?|多智能体)'};
      const value=part.replace(/^["“]|["”]$/g,'');
      return {label:value,pattern:escapeRegExp(value).replace(/\s+/g,'\\s+')};
    }).filter(t=>t.label);
  }
  function plainText(text){return text.replace(/<[^>]*>/g,' ').replace(/[#*|>`\[\]]/g,' ').replace(/\s+/g,' ');}
  function matches(text,terms){return terms.every(t=>new RegExp(t.pattern,'i').test(text));}
  function findSnippet(text,terms){
    const content=plainText(text);
    if(!terms.length)return null;
    const patterns=terms.map(t=>t.pattern);
    const spans=[];
    for(const pattern of patterns){const re=new RegExp(pattern,'ig');let m;while((m=re.exec(content))!==null){spans.push({start:m.index,end:m.index+m[0].length});if(!m[0].length)re.lastIndex++;}}
    if(!spans.length)return null;
    // Prefer the earliest window containing all terms, then the earliest actual hit.
    const sorted=spans.sort((a,b)=>a.start-b.start);
    let index=sorted[0].start;
    for(const hit of sorted){const window=content.slice(Math.max(0,hit.start-55),hit.start+155);if(matches(window,terms)){index=hit.start;break;}}
    const start=Math.max(0,index-55),end=Math.min(content.length,index+155);
    return {text:content.slice(start,end),before:start>0,after:end<content.length,pattern:patterns.join('|')};
  }
  const api={parseQuery,plainText,matches,findSnippet};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.learningSearch=api;
})(typeof window!=='undefined'?window:globalThis);
