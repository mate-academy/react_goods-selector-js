/* eslint-disable max-len */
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
  const [good, setGood] = useState('Jam');

  return (
    <main className="section container">
      <h1 className="title is-flex is-align-items-center">
        {good === '' ? 'No goods selected' : `${good} is selected`}
        {good !== '' && (
          <button
            onClick={() => setGood('')}
            data-cy="ClearButton"
            type="button"
            className="delete ml-3"
          />
        )}
      </h1>

      <table className="table">
        <tbody>
          {goods.map(goodName => (
            <tr
              data-cy="Good"
              className={
                goodName === good ? 'has-background-success-light' : ''
              }
            >
              <td>
                <button
                  onClick={
                    goodName === good
                      ? () => setGood('')
                      : () => setGood(goodName)
                  }
                  data-cy={goodName === good ? 'RemoveButton' : 'AddButton'}
                  type="button"
                  className={goodName === good ? 'button is-info' : 'button'}
                >
                  {goodName !== good ? '+' : '-'}
                </button>
              </td>

              <td data-cy="GoodTitle" className="is-vcentered">
                {goodName}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};
