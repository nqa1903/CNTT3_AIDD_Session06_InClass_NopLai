import {useEffect, useState} from 'react';

export default function MyBookingsScreen() {
  const [bookings, setBookings] = useState([]);

  const load = () => fetch('/api/bookings').then((response) => response.json()).then(setBookings);

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    await fetch(`/api/bookings/${id}`, {method: 'DELETE'});
    load();
  };

  return (
    <div>
      <h2>Lịch của tôi</h2>
      <table>
        <thead>
          <tr><th>Nội dung</th><th>Phòng</th><th>Ngày</th><th>Giờ</th><th></th></tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.title}</td>
              <td>{booking.room_name}</td>
              <td>{new Date(booking.date).toLocaleDateString()}</td>
              <td>{booking.start_time}–{booking.end_time}</td>
              <td><button onClick={() => cancel(booking.id)}>Hủy</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
