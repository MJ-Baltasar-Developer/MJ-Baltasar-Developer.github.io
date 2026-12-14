import { content } from './content';

export function App() {
  return (
    <main>
      <p>{content.kicker}</p>
      <h1>{content.name}</h1>
      <p>{content.title}</p>
      <p>{content.pitch}</p>
    </main>
  );
}

export default App;
