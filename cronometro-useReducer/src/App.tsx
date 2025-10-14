import { useReducer, useEffect } from 'react';
import './App.css';

type LapTime = {
  id: number;
  time: string;
};

type State = {
  seconds: number;
  minutes: number;
  lapTime: LapTime[];
  running: boolean;
};

type Action =
  | { type: 'TIEMPO_LAP' }
  | { type: 'GUARDAR_LAP' }
  | { type: 'STOP' }
  | { type: 'REINICIO' };

const initialState: State = {
  seconds: 0,
  minutes: 0,
  lapTime: [],
  running: true,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'TIEMPO_LAP':
      if (!state.running) return state;
      if (state.seconds === 59) {
        return { ...state, seconds: 0, minutes: state.minutes + 1 };
      }
      return { ...state, seconds: state.seconds + 1 };

    case 'GUARDAR_LAP':
      const time = `${state.minutes.toString().padStart(2, '0')}:${state.seconds
        .toString()
        .padStart(2, '0')}`;
      const newLap: LapTime = { id: state.lapTime.length + 1, time };
      return { ...state, lapTime: [...state.lapTime, newLap], seconds: 0, minutes: 0 };

    case 'STOP':
      return { ...state, seconds: 0, minutes: 0, running: false };

    case 'REINICIO':
      return initialState;

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (!state.running) return;

    const interval = setInterval(() => {
      dispatch({ type: 'TIEMPO_LAP' });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.running]);

  return (
    <div className="card w-96 shadow-sm">
      <div className="flex justify-center items-center p-4">
        <h1>
          {state.minutes.toString().padStart(2, '0')}:{state.seconds.toString().padStart(2, '0')}
        </h1>
      </div>
      <div className="card-body">
        <div className="flex flex-row justify-between">
          <button className="btn bg-green-500" onClick={() => dispatch({ type: 'GUARDAR_LAP' })}>
            LAP
          </button>
          <button className="btn bg-red-500" onClick={() => dispatch({ type: 'STOP' })}>
            STOP
          </button>
        </div>
      </div>
      <div className="gap-2">
        {state.lapTime.map((lap) => (
          <div key={lap.id} className="mt-2 bg-gray-300 rounded-lg flex justify-between p-4">
            <p>{lap.id}</p>
            <p>{lap.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
