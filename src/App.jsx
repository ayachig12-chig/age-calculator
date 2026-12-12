import { useState } from 'react'
import './App.css'

function App() {
  const [birthDate, setBirthDate] = useState('')
  const [age, setAge] = useState(null)
  const [error, setError] = useState('')

  const calculateAge = () => {
    if (!birthDate) {
      setError('Veuillez sélectionner votre date de naissance.')
      setAge(null)
      return
    }

    const today = new Date()
    const birth = new Date(birthDate)

    if (birth > today) {
      setError('La date de naissance ne peut pas être dans le futur.')
      setAge(null)
      return
    }

    setError('')

    let years = today.getFullYear() - birth.getFullYear()
    let months = today.getMonth() - birth.getMonth()
    let days = today.getDate() - birth.getDate()

    if (days < 0) {
      months--
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += lastMonth.getDate()
    }
    if (months < 0) {
      years--
      months += 12
    }

    const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24))
    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate())
    if (nextBirthday < today) nextBirthday.setFullYear(today.getFullYear() + 1)
    const daysToBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24))

    setAge({ years, months, days, totalDays, daysToBirthday })
  }

  const reset = () => {
    setBirthDate('')
    setAge(null)
    setError('')
  }

  return (
    <div className="app">
      <header>
        <h1>Calculateur <span>d'Âge</span></h1>
        <p>Découvrez votre âge exact en années, mois et jours</p>
      </header>

      <div className="card">
        <label>Date de naissance</label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <div className="buttons">
          <button className="btn-primary" onClick={calculateAge}>Calculer mon âge</button>
          <button className="btn-secondary" onClick={reset}>Réinitialiser</button>
        </div>
      </div>

      {age && (
        <div className="result-card">
          <p className="result-title">Votre âge est</p>
          <div className="age-grid">
            <div><strong>{age.years}</strong><span>Ans</span></div>
            <div><strong>{age.months}</strong><span>Mois</span></div>
            <div><strong>{age.days}</strong><span>Jours</span></div>
          </div>

          <div className="infos">
            <div><span>📅 Total en jours</span><strong>{age.totalDays.toLocaleString()} jours</strong></div>
            <div><span>🎂 Prochain anniversaire</span><strong>Dans {age.daysToBirthday} jours</strong></div>
          </div>
        </div>
      )}

      {!age && !error && <p className="hint">Sélectionnez votre date de naissance pour commencer</p>}

      <footer>Développé avec React • Calculateur d'Âge Pro</footer>
    </div>
  )
}

export default App