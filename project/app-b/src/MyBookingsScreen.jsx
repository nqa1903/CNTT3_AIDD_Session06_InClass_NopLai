import {useEffect, useState} from 'react';
import {formatDate} from './formatDate.js';

export default function MyBookingsScreen() {
  const [bookings, setBookings] = useState([]);

  const load = () => fetch('/api/bookings').then((response) => response.json()).then(setBookings);

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    if (!window.confirm('Bạn có chắc muốn hủy lịch này?')) return;
    await fetch(`/api/bookings/${id}/cancel`, {method: 'POST'});
    load();
  };

  return (
    <div className="page">
      <h2>Lịch của tôi</h2>
      <div className="card-grid">
        {bookings.map((booking) => (
          <div className="card" key={booking.id}>
            <h3>{booking.title}</h3>
            <p>{booking.room_name}</p>
            <p>
              {formatDate(booking.date)} · {booking.start_time}–{booking.end_time}
            </p>
            <span className={`badge ${booking.status}`}>
              {booking.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}
            </span>
            {booking.status === 'booked' && (
              <div>
                <button className="btn-outline-danger" onClick={() => cancel(booking.id)}>
                  Hủy lịch
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
