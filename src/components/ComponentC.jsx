import { useSelector } from 'react-redux';

export default function ComponentC() {
  const value = useSelector((state) => state.text.value);

  return (
    <section>
      <h2>Component C</h2>
      <p>{value || 'Nothing typed yet'}</p>
    </section>
  );
}