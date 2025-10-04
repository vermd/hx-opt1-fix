
import { createActivity } from '@hx/sdk';
import type { HXActivityImpl, HXContext } from '@hx/runtime';

type MCQData = {
  question: string;
  choices: string[];
  answerIndex: number;
};

function render(root: HTMLElement, data: MCQData, ctx: HXContext) {
  root.innerHTML = '';
  const q = document.createElement('h3');
  q.textContent = data.question;

  const ul = document.createElement('ul');
  ul.style.listStyle = 'none';
  let selected = -1;

  data.choices.forEach((c, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = c;
    btn.onclick = () => {
      selected = i;
      Array.from(ul.querySelectorAll('button')).forEach(b => b.removeAttribute('data-selected'));
      btn.setAttribute('data-selected', 'true');
    };
    li.appendChild(btn);
    ul.appendChild(li);
  });

  const submit = document.createElement('button');
  submit.textContent = 'Submit';
  const feedback = document.createElement('div');

  submit.onclick = () => {
    const correct = selected === data.answerIndex;
    feedback.textContent = correct ? '✅ Correct' : '❌ Try again';
    ctx.emit('score', { raw: correct ? 1 : 0, max: 1 });
    ctx.xapi({
      verb: 'answered',
      success: correct,
      response: selected,
    });
  };

  root.append(q, ul, submit, feedback);
}

const impl: HXActivityImpl = {
  render,
  getScore: () => null
};

export default createActivity({
  name: '@hx-activities/mcq',
  version: '1.0.0',
  capabilities: ['scoring']
}, impl);
