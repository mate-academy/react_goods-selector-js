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
  const [isGoodSelected, setIsGoodSelected] = useState(true);

  return (
    <main className="section container">
      <h1 className="title is-flex is-align-items-center">
        {isGoodSelected ? (
          <>
            {`${selectedGood} is selected`}
            <button
              data-cy="ClearButton"
              type="button"
              className="delete ml-3"
              onClick={() => {
                setIsGoodSelected(false);
                setSelectedGood('');
              }}
            />
          </>
        ) : (
          'No goods selected'
        )}
      </h1>

      <table className="table">
        <tbody>
          {goods.map(good => (
            <tr
              data-cy="Good"
              className={
                isGoodSelected &&
                selectedGood === good &&
                'has-background-success-light'
              }
            >
              <td>
                {selectedGood === good ? (
                  <button
                    data-cy="RemoveButton"
                    type="button"
                    className="button is-info"
                    onClick={() => {
                      setIsGoodSelected(false);
                      setSelectedGood('');
                    }}
                  >
                    -
                  </button>
                ) : (
                  selectedGood !== good && (
                    <button
                      data-cy="AddButton"
                      type="button"
                      className="button"
                      onClick={() => {
                        setIsGoodSelected(true);
                        setSelectedGood(good);
                      }}
                    >
                      +
                    </button>
                  )
                )}
              </td>

              <td data-cy="GoodTitle" className="is-vcentered">
                {good}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};
