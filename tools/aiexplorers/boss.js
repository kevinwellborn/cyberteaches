// Boss round question makers for the AI Explorers self-study unit pages (ai-explorers/unit-N/), one per lesson.
// Each returns {q, a} for a number answer, or uses MC(q, options, rightIndex) for a tap answer.
// The code is pasted into the page as text by build-self.js, so it may only use R(a, b), pick(list) and MC().
module.exports = {
  2: {
    1: `()=>{if(R(0,1)){const a=R(1,9),b=R(2,6),c=R(2,6);return {q:\`print(\${a} + \${b} * \${c})\`,a:a+b*c}}const x=R(1,9),y=R(2,9);return {q:\`x = \${x}\\nx = x + \${y}\\nprint(x)\`,a:x+y}}`,
    2: `()=>{const t=R(5,20),x=R(1,25);if(R(0,1))return MC(\`x = \${x}\\nif x > \${t}:\\n    print("big")\\nelse:\\n    print("small")\`,['big','small'],x>t?0:1);const a=R(1,9),b=R(1,9);return MC(\`print(\${a} == \${b})\`,['True','False'],a===b?0:1)}`,
    3: `()=>{if(R(0,1)){const n=R(2,6);return {q:\`total = 0\\nfor i in range(1, \${n}):\\n    total = total + i\\nprint(total)\`,a:n*(n-1)/2}}const s=R(0,5),e=s+R(1,9);return {q:\`for i in range(\${s}, \${e}):\\n    print("hi")\\n\\nHow many times does it print hi?\`,a:e-s}}`,
    4: `()=>{if(R(0,1)){const a=Array.from({length:5},()=>R(1,40)),i=R(0,4);return {q:\`a = [\${a.join(', ')}]\\nprint(a[\${i}])\`,a:a[i]}}const m=R(2,5),b=R(0,9),x=R(1,9);return {q:\`def f(x):\\n    return \${m} * x + \${b}\\n\\nprint(f(\${x}))\`,a:m*x+b}}`
  }
};
