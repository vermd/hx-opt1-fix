
import { CoreRuntime } from "@hx/runtime";
import MCQRegister from "@hx-activities/mcq";

const runtime = new CoreRuntime();
runtime.register(MCQRegister);

const content = {
  type: '@hx-activities/mcq@1.0.0',
  data: {
    question: 'Capital of India?',
    choices: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'],
    answerIndex: 1
  }
};

const root = document.getElementById('app')!;
runtime.mount(root, content);
