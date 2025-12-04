import { useState } from 'react';
import { sendContactMessage } from '../config/api.js';

const initialState = { name: '', email: '', message: '' };

const ContactForm = () => {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.message.trim().length < 10) {
      setStatus({ loading: false, success: null, error: 'El mensaje debe tener al menos 10 caracteres.' });
      return;
    }
    setStatus({ loading: true, success: null, error: null });
    try {
      await sendContactMessage(form);
      setStatus({ loading: false, success: 'Mensaje enviado. Te responderé pronto.', error: null });
      setForm(initialState);
    } catch (error) {
      setStatus({ loading: false, success: null, error: error.message });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="section-card p-6 space-y-4 max-w-2xl mx-auto" autoComplete="on">
      <div className="grid md:grid-cols-2 gap-4">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Nombre
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2"
            minLength={2}
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2"
            required
          />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm font-medium">
        Mensaje
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows="4"
          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2"
          minLength={10}
          maxLength={2000}
          required
        />
      </label>
      <div className="flex items-center gap-3">
        <button type="submit" disabled={status.loading} className="btn-primary">
          {status.loading ? 'Enviando...' : 'Enviar mensaje'}
        </button>
        {status.success && <span className="text-sm text-green-600 dark:text-green-400">{status.success}</span>}
        {status.error && <span className="text-sm text-red-600">{status.error}</span>}
      </div>
    </form>
  );
};

export default ContactForm;
