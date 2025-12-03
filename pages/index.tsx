import Head from 'next/head'
import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollAnimation from '../components/ScrollAnimation'

export default function Home() {
  const [formData, setFormData] = useState({
    naam: '',
    email: '',
    telefoon: '',
    adres: '',
    bericht: ''
  })

  const [showForm, setShowForm] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Bedankt voor uw aanvraag! Wij nemen binnen 24 uur contact met u op.')
    setShowForm(false)
  }

  return (
    <>
      <Head>
        <title>Loodgietersbedrijf Heerhugowaard - 24/7 Loodgieter Service</title>
        <meta name="description" content="Uw betrouwbare loodgieter in Heerhugowaard en omgeving. 24/7 bereikbaar voor spoedhulp! Forsythialaan 72, 1702TD Heerhugowaard" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-900 font-poppins">
        {/* Navigation */}
        <motion.nav 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="bg-white shadow-lg fixed w-full z-50"
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold">
                  <span className="text-gray-800">LOODGIETERSBEDRIJF</span>
                  <span className="text-[#1e5fa8]"> J. EISDEN</span>
                </h1>
                <p className="text-gray-600 text-sm ml-2 font-medium hidden sm:block">Heerhugowaard</p>
              </div>
              
              <div className="hidden md:flex items-center space-x-8">
                <a href="#home" className="text-gray-700 hover:text-[#1e5fa8] transition font-medium">HOME</a>
                <a href="#diensten" className="text-gray-700 hover:text-[#1e5fa8] transition font-medium">DIENSTEN</a>
                <a href="#over-ons" className="text-gray-700 hover:text-[#1e5fa8] transition font-medium">OVER ONS</a>
                <a href="#reviews" className="text-gray-700 hover:text-[#1e5fa8] transition font-medium">REVIEWS</a>
                <a href="#werkgebied" className="text-gray-700 hover:text-[#1e5fa8] transition font-medium">WERKGEBIED</a>
                <a href="#contact" className="text-gray-700 hover:text-[#1e5fa8] transition font-medium">CONTACT</a>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <div 
          id="home"
          className="relative min-h-screen flex items-center"
          style={{ 
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("/hero-plumber.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="container mx-auto px-6 pt-20">
            <div className="max-w-4xl">
              {/* Left Content */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-white"
              >
                <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                  Loodgieter Nodig?<br />
                  <span className="text-[#1e5fa8]">24/7 Bereikbaar</span><br />
                  Snel & Betrouwbaar in de Regio!
                </h2>
                
                <p className="text-xl mb-8 text-gray-200 font-maven">
                  Spoedreparatie nodig? Lekkage ontdekt? Verstopte afvoer? 
                  J. Eisden Loodgietersbedrijf staat dag en nacht voor u klaar. 
                  Bel direct voor snelle hulp van een ervaren vakman!
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <span className="text-[#1e5fa8] text-2xl">✓</span>
                    <p className="text-lg font-maven">Binnen 30 minuten ter plaatse bij spoed</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-[#1e5fa8] text-2xl">✓</span>
                    <p className="text-lg font-maven">Transparante prijzen zonder verrassingen</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-[#1e5fa8] text-2xl">✓</span>
                    <p className="text-lg font-maven">Erkend vakman met 20+ jaar ervaring</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <motion.a
                    href="tel:0641448799"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#1e5fa8] hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition text-lg inline-flex items-center"
                  >
                    📞 Bel Direct: 06 41448799
                  </motion.a>
                  <p className="text-lg text-gray-300">Ook WhatsApp beschikbaar</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <section id="diensten" className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <ScrollAnimation>
              <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
                Duurzaam wonen met <span className="text-[#1e5fa8]">Loodgieter J. Eisden</span>
              </h2>
              <p className="text-center text-gray-600 mb-12 text-lg font-maven max-w-3xl mx-auto">
                Van kleine reparaties tot complete renovaties - wij zorgen voor vakkundig loodgieterswerk 
                met oog voor kwaliteit en duurzaamheid.
              </p>
            </ScrollAnimation>
            
            <div className="grid md:grid-cols-3 gap-8">
              <ScrollAnimation delay={0.1}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all"
                >
                  <div className="text-[#1e5fa8] text-6xl mb-4">🔧</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Spoedreparaties 24/7</h3>
                  <p className="text-gray-600 font-maven">
                    Lekkage? Gesprongen leiding? Geen warm water? Wij komen direct!
                  </p>
                </motion.div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all"
                >
                  <div className="text-[#1e5fa8] text-6xl mb-4">🚿</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Badkamer & Sanitair</h3>
                  <p className="text-gray-600 font-maven">
                    Complete badkamerrenovaties van ontwerp tot oplevering. 
                    Modern sanitair voor elk budget.
                  </p>
                </motion.div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.3}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all"
                >
                  <div className="text-[#1e5fa8] text-6xl mb-4">🔥</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">CV & Verwarming</h3>
                  <p className="text-gray-600 font-maven">
                    Installatie en onderhoud van CV-ketels, radiatoren en vloerverwarming 
                    voor optimaal comfort.
                  </p>
                </motion.div>
              </ScrollAnimation>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <ScrollAnimation delay={0.4}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all"
                >
                  <div className="text-[#1e5fa8] text-6xl mb-4">🏗️</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Complete Projecten</h3>
                  <p className="text-gray-600 font-maven">
                    Van A tot Z uw complete badkamer- of keukenrenovatie. 
                    Inclusief tegelwerk, elektra en projectcoördinatie.
                  </p>
                </motion.div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.5}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all"
                >
                  <div className="text-[#1e5fa8] text-6xl mb-4">🚰</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Rioleringsdiensten</h3>
                  <p className="text-gray-600 font-maven">
                    Ontstoppingen, camera-inspectie en rioolvervanging.
                    Preventief onderhoud voor probleemloos afvoersysteem.
                  </p>
                </motion.div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.6}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all"
                >
                  <div className="text-[#1e5fa8] text-6xl mb-4">💧</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Waterleiding & Kranen</h3>
                  <p className="text-gray-600 font-maven">
                    Aanleg nieuwe leidingen, vervangen van kranen en 
                    installatie van waterontharders voor optimale waterkwaliteit.
                  </p>
                </motion.div>
              </ScrollAnimation>
            </div>

            <ScrollAnimation delay={0.7}>
              <div className="text-center mt-12">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="tel:0641448799" 
                  className="inline-block bg-[#1e5fa8] hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition shadow-lg"
                >
                  📞 BEL DIRECT: 06 41448799
                </motion.a>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* Over Ons Section */}
        <section id="over-ons" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <ScrollAnimation>
              <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
                Over <span className="text-[#1e5fa8]">J. Eisden</span>
              </h2>
              <p className="text-center text-gray-600 mb-12 text-lg font-maven max-w-3xl mx-auto">
                Uw vertrouwde loodgieter in Heerhugowaard sinds 2021
              </p>
            </ScrollAnimation>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <ScrollAnimation delay={0.1}>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Professioneel & Betrouwbaar</h3>
                  <p className="text-gray-600 mb-4 font-maven">
                    Loodgietersbedrijf J. Eisden is opgericht in juli 2021 door Jaïr Eisden. Als eenmanszaak 
                    sta ik voor persoonlijke service en vakmanschap. Met mijn jarenlange ervaring in de 
                    loodgieterij garandeer ik u professioneel werk tegen eerlijke prijzen.
                  </p>
                  <p className="text-gray-600 mb-4 font-maven">
                    Gevestigd aan de Forsythialaan 72 in Heerhugowaard, bedien ik particulieren en bedrijven 
                    in heel Noord-Holland Noord. Van kleine reparaties tot grote renovaties - geen klus is 
                    te klein of te groot.
                  </p>
                  <div className="space-y-2 mt-6">
                    <p className="flex items-center"><span className="text-[#1e5fa8] mr-2">✓</span> KvK nummer: 83424938</p>
                    <p className="flex items-center"><span className="text-[#1e5fa8] mr-2">✓</span> Sinds 2021 actief</p>
                    <p className="flex items-center"><span className="text-[#1e5fa8] mr-2">✓</span> Erkend vakman</p>
                    <p className="flex items-center"><span className="text-[#1e5fa8] mr-2">✓</span> 24/7 bereikbaar voor spoed</p>
                  </div>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Onze Aanpak</h3>
                  <p className="text-gray-600 mb-4 font-maven">
                    Bij J. Eisden Loodgietersbedrijf staat de klant centraal. Ik neem de tijd om uw 
                    situatie te begrijpen en kom met de beste oplossing. Transparantie in prijzen en 
                    duidelijke communicatie zijn mijn prioriteit.
                  </p>
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-bold text-gray-800 mb-3">Wat klanten zeggen:</h4>
                    <blockquote className="italic text-gray-600 mb-2">
                      "Professioneel, grondig, betrouwbaar en vriendelijk. Jaïr is betrokken en 
                      gaat door totdat zijn werk af is. Zeer tevreden!"
                    </blockquote>
                    <p className="text-sm text-gray-500">- Tevreden klant</p>
                  </div>

                  <div className="mt-6">
                    <h4 className="font-bold text-gray-800 mb-3">Contact:</h4>
                    <p className="text-gray-600"><strong>Telefoon:</strong> 06 41448799</p>
                    <p className="text-gray-600"><strong>Mobiel:</strong> 06 41448799</p>
                    <p className="text-gray-600"><strong>Website:</strong> eisdenloodgieter.nl</p>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <ScrollAnimation>
              <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
                Wat Klanten Over Ons Zeggen
              </h2>
              <p className="text-center text-gray-600 mb-12 text-lg font-maven">
                Meer dan 250+ tevreden klanten in Heerhugowaard en omgeving
              </p>
            </ScrollAnimation>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <ScrollAnimation delay={0.1}>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex text-yellow-400 mb-2">⭐⭐⭐⭐⭐</div>
                  <p className="text-sm text-gray-500 mb-3">7 juli 2025</p>
                  <p className="text-gray-700 mb-4 italic font-maven">
                    "Badkamer deels gerenoveerd met moderne materialen. Prima resultaat: ligbad eruit 
                    en prachtige inloopdouche erin. Onvoorziene tegenslagen bij de uitvoering werden 
                    soepel en geheel naar wens opgepakt en uitgevoerd."
                  </p>
                  <p className="font-bold text-gray-800">- Rob van Haarlem</p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.2}>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex text-yellow-400 mb-2">⭐⭐⭐⭐⭐</div>
                  <p className="text-sm text-gray-500 mb-3">25 november 2024</p>
                  <p className="text-gray-700 mb-4 italic font-maven">
                    "Redder in nood. Vanmorgen gebeld en nu is de lekkage al verholpen. 
                    Vriendelijk, betrouwbaar en kennis van zaken (kundig)."
                  </p>
                  <p className="font-bold text-gray-800">- Patricia Pijnaker</p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={0.3}>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex text-yellow-400 mb-2">⭐⭐⭐⭐⭐</div>
                  <p className="text-sm text-gray-500 mb-3">12 oktober 2024</p>
                  <p className="text-gray-700 mb-4 italic font-maven">
                    "Uitstekende service! Snel ter plaatse, vakkundig werk geleverd en zeer 
                    vriendelijk. Prijs-kwaliteit verhouding is perfect. Aanrader!"
                  </p>
                  <p className="font-bold text-gray-800">- Ahmed Yilmaz</p>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-[#1e5fa8]">
          <div className="container mx-auto px-6 text-center">
            <ScrollAnimation>
              <h2 className="text-4xl font-bold text-white mb-6">
                Heeft u een loodgieter nodig?
              </h2>
              <p className="text-xl text-white mb-8 font-maven max-w-2xl mx-auto">
                Neem vandaag nog contact op voor een vrijblijvende offerte of direct hulp bij spoed!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowForm(!showForm)}
                className="inline-block bg-white text-[#1e5fa8] font-bold py-4 px-8 rounded-lg text-xl hover:shadow-xl transition cursor-pointer"
              >
                {showForm ? 'Verberg formulier' : 'Vraag offerte aan'}
              </motion.button>
            </ScrollAnimation>

            {/* Offerte formulier */}
            {showForm && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="mt-12 max-w-2xl mx-auto"
              >
                <div className="bg-white/10 backdrop-blur p-8 rounded-lg shadow-2xl">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Vul uw gegevens in voor een offerte
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      name="naam"
                      placeholder="Uw naam"
                      value={formData.naam}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/90 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-600 transition"
                      required
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="email"
                        name="email"
                        placeholder="E-mailadres"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/90 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-600 transition"
                        required
                      />
                      
                      <input
                        type="tel"
                        name="telefoon"
                        placeholder="Telefoonnummer"
                        value={formData.telefoon}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/90 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-600 transition"
                        required
                      />
                    </div>

                    <input
                      type="text"
                      name="adres"
                      placeholder="Adres / Postcode"
                      value={formData.adres}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/90 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-600 transition"
                      required
                    />

                    <textarea
                      name="bericht"
                      placeholder="Beschrijf uw klus of probleem..."
                      value={formData.bericht}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-white/90 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-600 transition resize-none"
                      required
                    ></textarea>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-white text-[#1e5fa8] font-bold py-4 rounded-lg transition duration-300 text-lg uppercase tracking-wider hover:bg-gray-100"
                    >
                      Verstuur Offerte Aanvraag
                    </motion.button>
                  </form>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* Werkgebied Section */}
        <section id="werkgebied" className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <ScrollAnimation>
              <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
                Ons <span className="text-[#1e5fa8]">Werkgebied</span>
              </h2>
              <p className="text-center text-gray-600 mb-12 text-lg font-maven max-w-3xl mx-auto">
                Snel ter plaatse in heel Noord-Holland Noord
              </p>
            </ScrollAnimation>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <ScrollAnimation delay={0.1}>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Hoofdgebied</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center"><span className="text-[#1e5fa8] mr-2">📍</span> Heerhugowaard</li>
                    <li className="flex items-center"><span className="text-[#1e5fa8] mr-2">📍</span> Alkmaar</li>
                    <li className="flex items-center"><span className="text-[#1e5fa8] mr-2">📍</span> Langedijk</li>
                    <li className="flex items-center"><span className="text-[#1e5fa8] mr-2">📍</span> Sint Pancras</li>
                  </ul>
                </div>
              </ScrollAnimation>
              
              <ScrollAnimation delay={0.2}>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Ook actief in</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center"><span className="text-[#1e5fa8] mr-2">📍</span> Broek op Langedijk</li>
                    <li className="flex items-center"><span className="text-[#1e5fa8] mr-2">📍</span> Zuid-Scharwoude</li>
                    <li className="flex items-center"><span className="text-[#1e5fa8] mr-2">📍</span> Noord-Scharwoude</li>
                    <li className="flex items-center"><span className="text-[#1e5fa8] mr-2">📍</span> Waarland</li>
                  </ul>
                </div>
              </ScrollAnimation>
            </div>
            
            <ScrollAnimation delay={0.3}>
              <div className="text-center mt-8">
                <p className="text-lg text-gray-700">
                  <strong>Binnen 30 minuten ter plaatse</strong> bij spoed in het hoofdgebied!
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Contact</h3>
                <p className="font-maven">Forsythialaan 72<br/>1702TD Heerhugowaard<br/>Nederland</p>
                <p className="mt-2 font-maven">Tel: 06 41448799<br/>KvK: 000049591088<br/>info@loodgieterheerhugowaard.nl</p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4">Diensten</h3>
                <ul className="space-y-2 font-maven">
                  <li><a href="#diensten" className="hover:text-[#1e5fa8] transition">Spoedreparaties 24/7</a></li>
                  <li><a href="#diensten" className="hover:text-[#1e5fa8] transition">Badkamer & Sanitair</a></li>
                  <li><a href="#diensten" className="hover:text-[#1e5fa8] transition">CV & Verwarming</a></li>
                  <li><a href="#diensten" className="hover:text-[#1e5fa8] transition">Complete Projecten</a></li>
                  <li><a href="#diensten" className="hover:text-[#1e5fa8] transition">Rioleringsdiensten</a></li>
                  <li><a href="#diensten" className="hover:text-[#1e5fa8] transition">Waterleiding & Kranen</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4">Werkgebied</h3>
                <p className="font-maven">Heerhugowaard, Alkmaar,<br/>Langedijk, Broek op Langedijk<br/>Noord-Holland (30km)</p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4">24/7 Spoedhulp</h3>
                <p className="text-2xl font-bold text-[#1e5fa8]">06 41448799</p>
                <p className="mt-2 font-maven">Ook buiten kantooruren!</p>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 text-center">
              <p className="font-maven">&copy; 2024 Loodgietersbedrijf Heerhugowaard - Eenmanszaak - KvK: 000049591088</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}