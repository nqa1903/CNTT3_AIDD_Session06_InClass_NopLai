import {useEffect, useState} from 'react';
import {today} from './formatDate.js';

export default function RoomsScreen({onBookRoom}) {
  const [date, setDate] = useState(today());
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch(`/api/rooms?date=${date}`).then((response) => response.json()).then(setRooms);
  }, [date]);

  return (
    <div className="page">
      <h2>Phòng họp</h2>
      <div className="date-filter">
        <label>
          Ngày: <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
      </div>
      <div className="card-grid">
        {rooms.map((room) => (
          <div className="card" key={room.id}>
            <h3>{room.name}</h3>
            <p>Sức chứa: {room.capacity} người</p>
            <p>
              {room.bookedSlots.length === 0
                ? 'Còn trống cả ngày'
                : room.bookedSlots.map((slot) => `${slot.start_time}–${slot.end_time} đã đặt`).join(', ')}
            </p>
            <button className="btn-primary" onClick={() => onBookRoom(room.id, date)}>
              Đặt phòng này
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
