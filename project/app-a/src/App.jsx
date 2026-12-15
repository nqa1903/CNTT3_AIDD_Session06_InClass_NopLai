import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsScreen from './RoomsScreen.jsx';
import MyBookingsScreen from './MyBookingsScreen.jsx';

export default function App() {
  const [tab, setTab] = useState('book');
  const [presetRoomId, setPresetRoomId] = useState(null);

  return (
    <main>
      <h1>Đặt phòng họp</h1>
      <nav>
        <button onClick={() => setTab('book')}>Đặt phòng</button>
        <button onClick={() => setTab('rooms')}>Phòng họp</button>
        <button onClick={() => setTab('mine')}>Lịch của tôi</button>
      </nav>
      {tab === 'book' && <BookingForm presetRoomId={presetRoomId} />}
      {tab === 'rooms' && (
        <RoomsScreen
          onBookRoom={(roomId) => {
            setPresetRoomId(roomId);
            setTab('book');
          }}
        />
      )}
      {tab === 'mine' && <MyBookingsScreen />}
    </main>
  );
}
