import {useEffect, useState} from 'react';

export default function RoomsScreen({onBookRoom}) {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  return (
    <div>
      <h2>Phòng họp</h2>
      <table>
        <thead>
          <tr><th>Tên phòng</th><th>Sức chứa</th><th></th></tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room.id}>
              <td>{room.name}</td>
              <td>{room.capacity}</td>
              <td><button onClick={() => onBookRoom(room.id)}>Đặt phòng</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
