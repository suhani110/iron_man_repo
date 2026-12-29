import { useDispatch, useSelector } from 'react-redux';
import { setText } from '../store';

export default function ComponentB() {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.text.value);

  return (
    <section>
      <h2>Component B</h2>
      <input type="text" value={value} placeholder="Type something"
        onChange={(e) => dispatch(setText(e.target.value))} />
    </section>
  );
}