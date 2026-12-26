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
  const [selectedGood, setSelectedGood] = useState('Jam');

  return (
    <main className="section container">
      <h1 className="title is-flex is-align-items-center">
        {selectedGood === ''
          ? 'No goods selected'
          : `${selectedGood} is selected`}
        {selectedGood !== '' && (
          <button
            onClick={() => setSelectedGood('')}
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
                goodName === selectedGood ? 'has-background-success-light' : ''
              }
            >
              <td>
                <button
                  onClick={
                    goodName === selectedGood
                      ? () => setSelectedGood('')
                      : () => setSelectedGood(goodName)
                  }
                  data-cy={
                    goodName === selectedGood ? 'RemoveButton' : 'AddButton'
                  }
                  type="button"
                  className={
                    goodName === selectedGood ? 'button is-info' : 'button'
                  }
                >
                  {goodName !== selectedGood ? '+' : '-'}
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
