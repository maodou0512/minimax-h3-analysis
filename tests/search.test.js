const test = require('node:test');
const assert = require('node:assert/strict');
const search = require('../web/search.js');
test('multi agent is a concept, not independent characters',()=>{
  for(const q of ['多 agent','多Agent','multi-agent','多智能体','"多 agent"']){
    const terms=search.parseQuery(q);
    assert.equal(terms.length,1);
    for(const value of ['多 Agent 协作','多Agent 协作','multi-agent systems','多智能体']) assert.equal(search.matches(value,terms),true,`${q}: ${value}`);
    assert.equal(search.matches('Agent 有很多工具',terms),false,q);
  }
});
test('multiple terms still require all terms and snippets show actual matches',()=>{
  const terms=search.parseQuery('多 agent 安全');
  assert.equal(search.matches('Agent 有很多工具，安全可靠',terms),false);
  const text='Agent 知识介绍。'.repeat(30)+'多 Agent 协作安全设计';
  assert.equal(search.matches(text,terms),true);
  const hit=search.findSnippet(text,terms);
  assert.match(hit.text,/多 Agent 协作安全/);
  assert.equal(new RegExp(hit.pattern,'i').test(hit.text),true);
  assert.equal(search.matches('Guardian Agent Passport',search.parseQuery('Guardian Passport')),true);
  assert.equal(search.matches('alpha beta',search.parseQuery('"alpha beta"')),true);
  assert.equal(search.matches('alpha x beta',search.parseQuery('"alpha beta"')),false);
});
