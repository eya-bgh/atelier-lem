import { useEffect, useState } from 'react'
import axios from 'axios'

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  
  const [showForm, setShowForm] = useState(false)
  const [newTestimonial, setNewTestimonial] = useState({
    name: '',
    content: '',
    rating: 5
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/testimonials')
      setTestimonials(res.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewTestimonial(prev => ({ ...prev, [name]: value }))
    setSubmitError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    
    if (!newTestimonial.name.trim() || !newTestimonial.content.trim()) {
      setSubmitError('Veuillez remplir tous les champs')
      return
    }

    setSubmitting(true)
    try {
      const testimonialToSubmit = {
        name: newTestimonial.name.trim(),
        role: 'Client',
        content: newTestimonial.content.trim(),
        rating: Number(newTestimonial.rating),
        isActive: false
      }
      
      await axios.post('http://localhost:5000/api/testimonials', testimonialToSubmit)
      
      setSubmitSuccess(true)
      setNewTestimonial({ name: '', content: '', rating: 5 })
      setShowForm(false)
      
      setTimeout(() => setSubmitSuccess(false), 4000)
    } catch (error) {
      setSubmitError('Une erreur est survenue')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <section className="py-16 bg-rouille/5">
        <div className="flex justify-center">
          <div className="w-6 h-6 border-2 border-rouille/30 border-t-rouille rounded-full animate-spin"></div>
        </div>
      </section>
    )
  }

  if (testimonials.length === 0 && !showForm) return null

  const current = testimonials[currentIndex]

  return (
    <section className="py-16 bg-rouille/5">
      <div className="max-w-3xl mx-auto px-4">

        <div className="text-center mb-8">
          <span className="text-rouille text-[10px] uppercase tracking-[0.3em]">
            Témoignages
          </span>
          <h2 className="text-2xl font-light text-gray-900 mt-2">
            Vos avis
          </h2>
        </div>

        {/* FORMULAIRE - s'affiche à la place du bouton */}
        {showForm ? (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-light text-gray-800">Partager mon expérience</h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {submitSuccess && (
              <div className="mb-4 p-3 bg-green-50 text-green-600 rounded-lg text-sm text-center">
                ✅ Merci pour votre avis ! Il sera publié après validation.
              </div>
            )}
            
            {submitError && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm text-center">
                ❌ {submitError}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={newTestimonial.name}
                    onChange={handleInputChange}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-rouille/50 focus:outline-none"
                    placeholder="Votre nom"
                    required
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value="Client"
                    disabled
                    className="w-full border border-gray-100 bg-gray-50 rounded-lg px-3 py-2 text-sm text-gray-400 cursor-not-allowed"
                  />
                </div>
              </div>
              
              <div>
                <textarea
                  name="content"
                  value={newTestimonial.content}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-rouille/50 focus:outline-none resize-none"
                  placeholder="Votre avis..."
                  required
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewTestimonial(prev => ({ ...prev, rating: star }))}
                      className="focus:outline-none"
                    >
                      <svg
                        className={`w-5 h-5 transition-colors ${star <= newTestimonial.rating ? 'text-rouille' : 'text-gray-200 hover:text-rouille/30'}`}
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    </button>
                  ))}
                </div>
                
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-rouille text-white text-sm rounded-lg font-light hover:bg-rouille/80 transition disabled:bg-gray-300"
                >
                  {submitting ? 'Envoi...' : 'Envoyer'}
                </button>
              </div>
            </form>
            <p className="text-gray-400 text-[10px] text-center mt-4">
              Votre avis sera modéré avant publication
            </p>
          </div>
        ) : (
          /* CARD témoignages + BOUTON EN BAS */
          <>
            {testimonials.length > 0 && (
              <div className="relative">
                <div className="bg-white rounded-xl shadow-sm px-6 py-8 md:px-10 md:py-10 text-center">
                  <p className="text-gray-600 italic text-sm md:text-base leading-relaxed max-w-xl mx-auto">
                    “{current.content}”
                  </p>

                  <div className="flex justify-center gap-1 mt-5">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-3.5 h-3.5 ${i < current.rating ? 'text-rouille' : 'text-gray-200'}`}
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>

                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-800">{current.name}</p>
                    <p className="text-[11px] text-gray-400">{current.role}</p>
                  </div>
                </div>

                {testimonials.length > 1 && (
                  <>
                    <button
                      onClick={prev}
                      className="absolute -left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border text-gray-400 hover:text-rouille transition flex items-center justify-center"
                    >
                      ‹
                    </button>
                    <button
                      onClick={next}
                      className="absolute -right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border text-gray-400 hover:text-rouille transition flex items-center justify-center"
                    >
                      ›
                    </button>
                    <div className="flex justify-center gap-1.5 mt-5">
                      {testimonials.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentIndex(i)}
                          className={`h-0.5 rounded-full transition-all ${
                            currentIndex === i ? 'w-5 bg-rouille' : 'w-2 bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
            
            {/* BOUTON EN BAS - UN SEUL */}
            <div className="text-center mt-8">
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 text-rouille text-sm hover:text-rouille/80 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Donner mon avis
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default Testimonials