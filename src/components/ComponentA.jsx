import ComponentB from './ComponentB';
import ComponentC from './ComponentC';

export default function ComponentA() {
  return (
    <main className="card">
      <h1>React + Redux Demo</h1>
      <ComponentB />
      <ComponentC />
    </main>
  );
}