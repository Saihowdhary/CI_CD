import { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch('http://localhost:3000/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save data');
      }

      setMessage({ type: 'success', text: 'Person added successfully.' });
      setFormData({ name: '', age: '' });
    } catch (error) {
      console.error('Error:', error);
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Could not save this person. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>Connectly</span>
        </div>
        <span className="topbar-note">People management</span>
      </header>

      <main className="main-content">
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">People</p>
          <h1 id="page-title">Make a new connection.</h1>
          <p className="intro-copy">
            Add someone to your people list. Their details will be saved and ready
            whenever you need them.
          </p>
        </section>

        <div className="content-grid">
          <section className="form-card" aria-labelledby="form-title">
            <div className="card-heading">
              <h2 id="form-title">Add a person</h2>
              <p>Enter a few details to get started.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-fields">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="age">Age</label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="0"
                    placeholder="e.g. 28"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    required
                  />
                </div>
              </div>
              <button className="submit-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Add person'}
                {!isSubmitting && <span className="submit-arrow" aria-hidden="true">→</span>}
              </button>
              {message && (
                <p className={`form-message ${message.type}`} role="status" aria-live="polite">
                  {message.text}
                </p>
              )}
            </form>
          </section>

          <aside className="info-card">
            <div className="info-icon" aria-hidden="true">✦</div>
            <div className="info-copy">
              <h2>Good things start with a hello.</h2>
              <p>
                Keep the important details together and make it easier to stay
                connected.
              </p>
            </div>
            <span className="info-caption">A little more personal, a lot more organized.</span>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;