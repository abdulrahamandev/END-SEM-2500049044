import './App.css'

const flights = [
  {
    airline: 'Skyline Airways',
    number: 'SA 248',
    departure: '10:35 AM',
    arrival: '6:20 AM',
    duration: '10h 45m',
    stops: 'Nonstop',
    price: '$648',
  },
  {
    airline: 'Northstar Air',
    number: 'NA 102',
    departure: '1:15 PM',
    arrival: '9:40 AM',
    duration: '11h 25m',
    stops: 'Nonstop',
    price: '$592',
  },
  {
    airline: 'Pacific & Co.',
    number: 'PC 876',
    departure: '8:50 AM',
    arrival: '5:05 AM',
    duration: '12h 15m',
    stops: '1 stop',
    price: '$521',
  },
]

function FlightCard({ flight }) {
  return (
    <article className="flight-card">
      <div className="airline">
        <h2>{flight.airline}</h2>
        <p>{flight.number} · Economy</p>
      </div>

      <div className="time">
        <strong>{flight.departure}</strong>
        <span>San Francisco (SFO)</span>
      </div>

      <div className="duration">
        <span>{flight.duration}</span>
        <span className="line">✈</span>
        <span>{flight.stops}</span>
      </div>

      <div className="time">
        <strong>{flight.arrival}</strong>
        <span>London (LHR) · next day</span>
      </div>

      <div className="price">
        <strong>{flight.price}</strong>
        <span>round trip / person</span>
      </div>
    </article>
  )
}

function App() {
  return (
    <main className="page">
      <header className="header">
        <p className="logo">✈ FlyAway</p>
        <p>Simple flight search</p>
      </header>

      <section className="search">
        <p className="label">YOUR TRIP</p>
        <h1>San Francisco <span>→</span> London</h1>
        <p>June 14–22 · 1 traveler · Economy</p>
      </section>

      <section className="results">
        <h2>Available flights</h2>
        {flights.map((flight) => (
          <FlightCard key={flight.number} flight={flight} />
        ))}
        <p className="note">Prices include taxes and fees.</p>
      </section>
    </main>
  )
}

export default App
