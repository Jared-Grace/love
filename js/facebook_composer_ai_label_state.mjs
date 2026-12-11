export async function facebook_composer_ai_label_state(page) {
  "$plain page";
  "What the open box for a new post says its AI label is: 'on', 'off', or 'missing' when no AI label can be read at all.";
  "★ TWO SHAPES ARE READ, BECAUSE FACEBOOK HAS SHOWN BOTH. Since 2026-12-09 the label is a switch in the box itself, its words beginning 'Add AI label' and its aria-checked saying true or false. Before that it was a button reading 'AI label off' that opened a page of its own, and reading 'AI label' once on. A label that can be read neither way is 'missing', so a caller that needs it one way stops rather than guessing.";
  "BROWSER-SERIALIZED - do NOT auto-canonicalize";
  let r = await page.evaluate(
    "(function(){var ds=[].slice.call(document.querySelectorAll('[role=dialog]'));for(var k=ds.length-1;k>=0;k--){var d=ds[k];var s=[].slice.call(d.querySelectorAll('[role=switch]')).find(function(x){return (x.innerText||'').trim().indexOf('Add AI label')===0});if(s){var c=s.getAttribute('aria-checked');if(c==='true')return 'on';if(c==='false')return 'off';return 'missing'}var bs=[].slice.call(d.querySelectorAll('[role=button],button'));var names=bs.map(function(x){return (x.getAttribute('aria-label')||'')+' | '+(x.innerText||'').trim()});if(names.some(function(n){return n.indexOf('AI label off')>=0}))return 'off';if(names.some(function(n){return n.indexOf('AI label')===0}))return 'on'}return 'missing'})()",
  );
  return r;
}
