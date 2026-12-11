import cn from 'classnames';
import 'bulma/css/bulma.css';
import './App.scss';
import { useState } from 'react';

export const goods = [
  'Dumplings',
  'Carrot',
  'Eggs',
  'Ice cream',
  'Apple',
  'Bread',
  'Fish',
  'Honey',
  'Jam',
  'Garlic',
];

export const App = () => {
  const [selected, setSelected] = useState('Jam');

  return (
    <main className="section container">
      <h1 className="title is-flex is-align-items-center">
        {selected === '' ? 'No goods selected' : `${selected} is selected`}

        {selected !== '' && (
          <button
            data-cy="ClearButton"
            type="button"
            className="delete ml-3"
            onClick={() => {
              setSelected('');
            }}
          />
        )}
      </h1>

      <table className="table">
        <tbody>
          {goods.map(x => (
            <tr
              data-cy="Good"
              className={selected === x && 'has-background-success-light'}
            >
              <td>
                <button
                  data-cy={selected === x ? 'RemoveButton' : 'AddButton'}
                  type="button"
                  className={cn('button', { 'is-info': selected === x })}
                  onClick={() => {
                    setSelected(selected === x ? '' : x);
                  }}
                >
                  {selected === x ? '-' : '+'}
                </button>
              </td>

              <td data-cy="GoodTitle" className="is-vcentered">
                {x}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};
