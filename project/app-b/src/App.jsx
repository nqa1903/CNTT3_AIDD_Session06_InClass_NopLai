import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsScreen from './RoomsScreen.jsx';
import MyBookingsScreen from './MyBookingsScreen.jsx';

export default function App() {
  const [tab, setTab] = useState('book');
  const [preset, setPreset] = useState(null);

  return (
    <div>
      <div className="topbar">
        <span className="brand">Đặt phòng họp</span>
        <nav>
          <button className={tab === 'book' ? 'active' : ''} onClick={() => setTab('book')}>
            Đặt phòng
          </button>
          <button className={tab === 'rooms' ? 'active' : ''} onClick={() => setTab('rooms')}>
            Phòng họp
          </button>
          <button className={tab === 'mine' ? 'active' : ''} onClick={() => setTab('mine')}>
            Lịch của tôi
          </button>
        </nav>
      </div>
      {tab === 'book' && (
        <div className="page">
          <BookingForm preset={preset} />
        </div>
      )}
      {tab === 'rooms' && (
        <RoomsScreen
          onBookRoom={(roomId, date) => {
            setPreset({roomId, date});
            setTab('book');
          }}
        />
      )}
      {tab === 'mine' && <MyBookingsScreen />}
    </div>
  );
}
