async function createPaste(){
  const content=document.getElementById("content").value;
  const ttl=document.getElementById("ttl").value;
  const views=document.getElementById("views").value;
  const res=await fetch("/api/pastes",{method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify({content,ttl_seconds:ttl?Number(ttl):undefined,max_views:views?Number(views):undefined})});
  const data=await res.json();
  document.getElementById("result").innerHTML=res.ok?`<a href="${data.url}">${data.url}</a>`:data.error;
}