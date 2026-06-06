import './style.css';
import {
  createOpenRouter
} from '@openrouter/ai-sdk-provider';
import {
  generateText,
  streamText
} from 'ai';


const openrouter = createOpenRouter({
  apiKey: import.meta.env.VITE_OPENROUTER_KEY
});

const form = document.querySelector('#form');
const app = document.querySelector('#app');
const submitbtn = document.querySelector('#submit');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const prompt = document.querySelector('#prompt').value;
  if (prompt.trim() === '') {
    alert('la consulta no puede ir vacia');
    return;
  }
  submitbtn.disabled = true;

  const result =  streamText({
    model: openrouter('google/gemma-4-26b-a4b-it'),
    // model: openrouter('meta-llama/llama-3.2-3b-instruct'),
    // model: openrouter('openai/gpt-oss-120b'),
    prompt: prompt,
    system: 'Eres un niño de 3 años'

  })

  while (app.firstChild){
    app.removeChild(app.firstChild);
  }

  for await (const text of result.textStream){
    app.append(text);
  }
  submitbtn.disabled = false;


})