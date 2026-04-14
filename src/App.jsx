import { useState, useEffect } from 'react'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', service: '', message: ''
  })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleFormChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `Ime: ${formData.name}%0ATelefon: ${formData.phone}%0AEmail: ${formData.email}%0AUsluga: ${formData.service}%0APoruka: ${formData.message}`
    window.open(`https://wa.me/381641295258?text=${text}`, '_blank')
  }

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { label: 'Početna', id: 'hero' },
    { label: 'Proizvodi', id: 'services' },
    { label: 'Zašto mi', id: 'why-us' },
    { label: 'Cene', id: 'pricing' },
    { label: 'Utisci', id: 'testimonials' },
    { label: 'Galerija', id: 'gallery' },
    { label: 'Kontakt', id: 'contact' },
  ]

  return (
    <>
      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a className="navbar-brand" href="#" onClick={() => scrollTo('hero')}>
            ROLO<span>DAGO</span>
          </a>
          <div className="nav-links">
            {navLinks.map(link => (
              <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollTo(link.id) }}>
                {link.label}
              </a>
            ))}
            <a href="tel:+381641295258" className="nav-phone">
              <PhoneIcon /> 064/129-5258
            </a>
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Otvori meni">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Zatvori meni">
          &#10005;
        </button>
        {navLinks.map(link => (
          <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollTo(link.id) }}>
            {link.label}
          </a>
        ))}
        <a href="tel:+381641295258" className="mobile-cta">
          Pozovite nas: 064/129-5258
        </a>
      </div>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <StarIcon /> Preko 20 godina iskustva
            </div>
            <h1>
              Roletne, zavese i komarnici{' '}
              <span className="highlight">po meri</span> za vaš dom
            </h1>
            <p>
              Prodaja, montaža i servis roletni, komarnika, venecijanera i zebra zavesa u Beogradu.
              Brza ugradnja, kvalitetni materijali i cene koje ne ruiniraju budžet.
            </p>
            <div className="hero-buttons">
              <a href="tel:+381641295258" className="btn btn-primary">
                <PhoneIcon /> Pozovite nas
              </a>
              <a href="#contact" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>
                Besplatna procena
              </a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <h3>20+</h3>
                <p>Godina iskustva</p>
              </div>
              <div className="hero-stat">
                <h3>4.5+</h3>
                <p>Google ocena</p>
              </div>
              <div className="hero-stat">
                <h3>1000+</h3>
                <p>Zadovoljnih klijenata</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="container">
          <div className="trust-item">
            <span className="icon"><CheckIcon /></span> Besplatan izlazak na teren
          </div>
          <div className="trust-item">
            <span className="icon"><CheckIcon /></span> Montaža za 3-5 dana
          </div>
          <div className="trust-item">
            <span className="icon"><CheckIcon /></span> Garancija na sve proizvode
          </div>
          <div className="trust-item">
            <span className="icon"><CheckIcon /></span> Povoljne cene
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="services section" id="services">
        <div className="container">
          <div className="services-header">
            <p className="section-label">Naš Program</p>
            <h2 className="section-title">Proizvodi i usluge</h2>
            <p className="section-subtitle">
              Kompletna ponuda za zaštitu od sunca, insekata i neželjenih pogleda — od merenja do montaže.
            </p>
          </div>
          <div className="services-grid">
            <ServiceCard
              icon={<BlindIcon />}
              title="Aluminijumske roletne"
              desc="Punjene poliuretanskom penom za maksimalnu izolaciju. Dostupne u beloj, sivoj i braon boji. Unutrašnja ili spoljašnja montaža."
              price="od 80€/m²"
            />
            <ServiceCard
              icon={<BlindIcon />}
              title="PVC roletne"
              desc="Od tvrdog PVC materijala, idealne za prozore koji nisu direktno izloženi suncu. Povoljnija varijanta sa odličnim kvalitetom."
              price="od 65€/m²"
            />
            <ServiceCard
              icon={<ZebraIcon />}
              title="Zebra zavese"
              desc="Moderno zatamnjenje sa preko 30 boja. Dan-noć sistem koji pruža odličnu zaštitu od sunca i pogleda. Montaža na ram, zid ili plafon."
              price="od 45€/m²"
            />
            <ServiceCard
              icon={<MosquitoIcon />}
              title="Komarnici"
              desc="Fiksni, rolo i komarnici za vrata. Aluminijumski ram sa fiberglasnom mrežom. Ne smanjuju dnevnu svetlost."
              price="od 35€/m²"
            />
            <ServiceCard
              icon={<VenetianIcon />}
              title="Venecijaneri"
              desc="Aluminijumske lamele u preko 20 boja. Elegantna zaštita od sunca za prozore, vrata i izloge. Transparentna ili metalna šipka."
              price="od 25€/m²"
            />
            <ServiceCard
              icon={<DoorIcon />}
              title="Harmonika vrata"
              desc="PVC harmonika vrata za razdvajanje prostorija. Praktično rešenje koje štedi prostor."
              price="Po dogovoru"
            />
            <ServiceCard
              icon={<WindowIcon />}
              title="Podprozorske daske"
              desc="Aluminijumske podprozorske daske i okapnice. Kvalitetna završna obrada za svaki prozor."
              price="od 20€/m"
            />
            <ServiceCard
              icon={<ToolIcon />}
              title="Servis i popravke"
              desc="Zamena gurtni, automatika, zastora i vodilica. Popravka svih tipova roletni bez demontaže kutije."
              price="od 2.500 RSD"
            />
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-us section" id="why-us">
        <div className="container">
          <p className="section-label">Zašto ROLODAGO</p>
          <h2 className="section-title">Ono što nas izdvaja</h2>
          <p className="section-subtitle">
            Evo šta naši klijenti najčešće ističu u recenzijama.
          </p>
          <div className="why-us-grid">
            <div className="why-us-features">
              <FeatureItem
                num="01"
                title="Sve po dogovoru"
                desc={'Reč najčešće ponovljena u recenzijama: \u201Esve urađeno kako je dogovoreno\u201C. Poštujemo rokove, cene i specifikacije bez izuzetka.'}
              />
              <FeatureItem
                num="02"
                title="Brza realizacija"
                desc={'Od merenja do montaže za samo nekoliko dana. Klijenti su oduševljeni brzinom \u2014 \u201Emerenje u ponedeljak, montaža u četvrtak\u201C.'}
              />
              <FeatureItem
                num="03"
                title="Profesionalan tim"
                desc="Od prvog poziva do završene montaže: ljubaznost, stručnost i urednost. Pomažemo vam da izaberete najbolje rešenje za vaš prostor."
              />
              <FeatureItem
                num="04"
                title="Povoljne cene za kvalitet"
                desc={'\u201EIzuzetno povoljne cene u odnosu na kvalitet\u201C \u2014 naši klijenti prepoznaju odličan odnos cene i kvaliteta.'}
              />
            </div>
            <div className="why-us-stats">
              <StatBox value="20+" label="Godina na tržištu" />
              <StatBox value="4.5" label="Google ocena" />
              <StatBox value="98%" label="Zadovoljnih klijenata" />
              <StatBox value="3-5" label="Dana do montaže" />
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing section" id="pricing">
        <div className="container">
          <div className="pricing-header">
            <p className="section-label">Cenovnik</p>
            <h2 className="section-title">Transparentne cene</h2>
            <p className="section-subtitle">
              Okvirne cene po kvadratnom metru. Tačnu cenu dobijate nakon besplatnog merenja.
            </p>
          </div>
          <div className="pricing-grid">
            <PriceCard title="Alu. roletne" price="80" unit="€/m²" note="Sa alu. vodilicama" />
            <PriceCard title="PVC roletne" price="65" unit="€/m²" note="Sa PVC vodilicama" />
            <PriceCard title="Zebra zavese" price="45" unit="€/m²" note="Preko 30 boja" />
            <PriceCard title="Rolo zavese" price="50" unit="€/m²" note="Kvalitetni materijali" />
            <PriceCard title="Venecijaneri" price="25" unit="€/m²" note="20+ boja, aluminijum" />
            <PriceCard title="Fiksni komarnici" price="35" unit="€/m²" note="Aluminijumski ram" />
            <PriceCard title="Rolo komarnici" price="45" unit="€/m²" note="Za prozore i vrata" />
            <PriceCard title="Plise komarnici" price="60" unit="€/m²" note="Min. 2m², za vrata" />
          </div>
          <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            * Sve cene su okvirne. Izlazak na teren u Beogradu: 2.000 RSD. Pozovite za tačnu ponudu.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials section" id="testimonials">
        <div className="container">
          <div className="testimonials-header">
            <p className="section-label">Utisci klijenata</p>
            <h2 className="section-title">Šta kažu naši klijenti</h2>
            <p className="section-subtitle">
              Prave recenzije pravih klijenata sa Google-a.
            </p>
          </div>
          <div className="testimonials-grid">
            <TestimonialCard
              quote="Korektna komunikacija i još brža realizacija (harmonika vrata). Merenje u ponedeljak, montaža u četvrtak uz apsolutno poštovanje vremena i dogovora. Preporuka!"
              name="Dragan Trifunović"
              detail="Harmonika vrata"
            />
            <TestimonialCard
              quote="Odlična usluga za izradu i montažu zebra zavesa. Veoma ljubazni i susretljivi, pomažu i oko izbora boje za svaku prostoriju. Poštuju dogovor i montiraju u dogovorenom roku."
              name="Strahinja Radovanović"
              detail="Zebra zavese"
            />
            <TestimonialCard
              quote="Od prvog kontakta do završetka montaže komarnika i roletni, sve je bilo savršeno. Odličan tim!"
              name="Valentina Čopić"
              detail="Komarnici i roletne"
            />
            <TestimonialCard
              quote="Odlične zavese i roletne, odlična usluga, odličan asortiman. Profesionalan i prijatan tim za montažu... Izuzetno povoljne cene u odnosu na kvalitet."
              name="Igor Đorđević"
              detail="Zavese i roletne"
            />
            <TestimonialCard
              quote="Odlična, krajnje profesionalna usluga, od prvog poziva do same izrade. Ljudi koji znaju da komuniciraju, da predstave svoje proizvode i koji rade savesno i pošteno!"
              name="Marina Jovičić"
              detail="Stalni klijent"
            />
            <TestimonialCard
              quote="Korisnik njihovih usluga sam godinama i nemam ništa osim pohvala. Fantastičan tim i veoma profesionalni. Prezadovoljni smo zebra zavesama i komarnicima. Sve preporuke."
              name="Tijana Ivanović"
              detail="Dugogodišnji klijent"
            />
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery section" id="gallery">
        <div className="container">
          <div className="gallery-header">
            <p className="section-label">Galerija</p>
            <h2 className="section-title">Naši radovi</h2>
            <p className="section-subtitle">
              Pogledajte primere naših montaža i proizvoda u domovima naših klijenata.
            </p>
          </div>
          <div className="gallery-grid">
            {[
              { label: 'Zebra zavese', img: '/gallery/zebra-zavesa-2.jpg' },
              { label: 'Aluminijumske roletne', img: '/gallery/aluminijum-pvc-roletne-cena-ugradnja-6.jpg' },
              { label: 'Komarnici', img: '/gallery/komarnici.jpg' },
              { label: 'Venecijaneri', img: '/gallery/venecijaneri.jpg' },
              { label: 'Harmonika vrata', img: '/gallery/harmonika.jpg' },
              { label: 'Tende i nadstrešnice', img: '/gallery/tenda.jpg' },
            ].map((item, i) => (
              <div className="gallery-item" key={i}>
                <img src={item.img} alt={item.label} className="gallery-img" />
                <span className="gallery-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>Spremni za nove roletne ili zavese?</h2>
          <p>
            Pozovite nas ili pošaljite poruku — odgovaramo odmah. Besplatna procena i savet za vaš prostor.
          </p>
          <div className="cta-buttons">
            <a href="tel:+381641295258" className="btn btn-primary">
              <PhoneIcon /> Pozovite: 064/129-5258
            </a>
            <a href="https://wa.me/381641295258" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <WhatsAppIcon /> WhatsApp poruka
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section" id="contact">
        <div className="container">
          <div className="contact-header">
            <p className="section-label">Kontakt</p>
            <h2 className="section-title">Javite nam se</h2>
            <p className="section-subtitle">
              Pošaljite upit ili nas pozovite — odgovaramo brzo i konkretno.
            </p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon"><PhoneIcon /></div>
                <div>
                  <h4>Telefon</h4>
                  <a href="tel:+381641295258">064/129-5258</a>
                  <br />
                  <a href="tel:+381113587861">011/3587-861</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><EmailIcon /></div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:rolodago.info@gmail.com">rolodago.info@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><LocationIcon /></div>
                <div>
                  <h4>Adresa</h4>
                  <p>Bogdana Žerajića 32,<br />11000 Beograd - Rakovica</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><WhatsAppIcon /></div>
                <div>
                  <h4>WhatsApp</h4>
                  <a href="https://wa.me/381641295258" target="_blank" rel="noopener noreferrer">
                    Pošaljite poruku
                  </a>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Ime i prezime</label>
                  <input type="text" id="name" name="name" required value={formData.name} onChange={handleFormChange} placeholder="Vaše ime" />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Telefon</label>
                  <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleFormChange} placeholder="Vaš broj telefona" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleFormChange} placeholder="Vaša email adresa" />
              </div>
              <div className="form-group">
                <label htmlFor="service">Šta vas zanima?</label>
                <select id="service" name="service" value={formData.service} onChange={handleFormChange}>
                  <option value="">Izaberite uslugu...</option>
                  <option value="Aluminijumske roletne">Aluminijumske roletne</option>
                  <option value="PVC roletne">PVC roletne</option>
                  <option value="Zebra zavese">Zebra zavese</option>
                  <option value="Rolo zavese">Rolo zavese</option>
                  <option value="Venecijaneri">Venecijaneri</option>
                  <option value="Komarnici">Komarnici</option>
                  <option value="Harmonika vrata">Harmonika vrata</option>
                  <option value="Podprozorske daske">Podprozorske daske</option>
                  <option value="Servis i popravke">Servis i popravke</option>
                  <option value="Ostalo">Ostalo</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Poruka</label>
                <textarea id="message" name="message" required value={formData.message} onChange={handleFormChange} placeholder="Opišite šta vam treba — dimenzije, tip proizvoda, broj prozora..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                Pošaljite upit preko WhatsApp-a
              </button>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                Ili nas pozovite direktno: <a href="tel:+381641295258" style={{ color: 'var(--accent)', fontWeight: '600' }}>064/129-5258</a>
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>ROLO<span>DAGO</span></h3>
              <p>
                Prodaja, montaža i servis roletni, komarnika, venecijanera i zavesa u Beogradu. Sa vama od 2003. godine.
              </p>
            </div>
            <div className="footer-col">
              <h4>Proizvodi</h4>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services') }}>Roletne</a>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services') }}>Zebra zavese</a>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services') }}>Komarnici</a>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services') }}>Venecijaneri</a>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services') }}>Harmonika vrata</a>
            </div>
            <div className="footer-col">
              <h4>Kontakt</h4>
              <a href="tel:+381641295258">064/129-5258</a>
              <a href="tel:+381113587861">011/3587-861</a>
              <a href="mailto:rolodago.info@gmail.com">rolodago.info@gmail.com</a>
              <a href="https://www.facebook.com/Rolodago-865522843507849/" target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2003 - {new Date().getFullYear()} ROLODAGO. Sva prava zadržana.</span>
            <span>Bogdana Žerajića 32, Beograd - Rakovica</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/381641295258"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed', bottom: '24px', right: '24px', width: '56px', height: '56px',
          borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center',
          justifyContent: 'center', boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
          zIndex: 900, transition: 'transform 0.3s ease'
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        aria-label="WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  )
}

/* ============ SMALL COMPONENTS ============ */

function ServiceCard({ icon, title, desc, price }) {
  return (
    <div className="service-card">
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <span className="service-price">{price}</span>
    </div>
  )
}

function FeatureItem({ num, title, desc }) {
  return (
    <div className="feature-item">
      <div className="feature-number">{num}</div>
      <div>
        <h4>{title}</h4>
        <p>{desc}</p>
      </div>
    </div>
  )
}

function StatBox({ value, label }) {
  return (
    <div className="stat-box">
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  )
}

function PriceCard({ title, price, unit, note }) {
  return (
    <div className="price-card">
      <h4>{title}</h4>
      <div className="price-value">
        {price} <span>{unit}</span>
      </div>
      <p className="price-note">{note}</p>
    </div>
  )
}

function TestimonialCard({ quote, name, detail }) {
  const initials = name.split(' ').map(w => w[0]).join('')
  return (
    <div className="testimonial-card">
      <div className="testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
      <blockquote>"{quote}"</blockquote>
      <div className="testimonial-author">
        <div className="testimonial-avatar">{initials}</div>
        <div className="testimonial-author-info">
          <h5>{name}</h5>
          <p>{detail}</p>
        </div>
      </div>
    </div>
  )
}

/* ============ SVG ICONS ============ */

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#25a244" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent)" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  )
}

function BlindIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="13" x2="21" y2="13"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  )
}

function ZebraIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="11" x2="21" y2="11"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="3" y1="19" x2="21" y2="19"/>
    </svg>
  )
}

function MosquitoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <line x1="3" y1="3" x2="21" y2="21" strokeWidth="0.5"/><line x1="21" y1="3" x2="3" y2="21" strokeWidth="0.5"/>
      <line x1="12" y1="3" x2="12" y2="21" strokeWidth="0.5"/><line x1="3" y1="12" x2="21" y2="12" strokeWidth="0.5"/>
    </svg>
  )
}

function VenetianIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <line x1="5" y1="7" x2="19" y2="7"/><line x1="5" y1="10" x2="19" y2="10"/><line x1="5" y1="13" x2="19" y2="13"/><line x1="5" y1="16" x2="19" y2="16"/><line x1="12" y1="3" x2="12" y2="7" strokeWidth="1.5"/>
    </svg>
  )
}

function DoorIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <rect x="4" y="2" width="16" height="20" rx="1"/><line x1="12" y1="2" x2="12" y2="22"/><circle cx="15" cy="12" r="1" fill="#fff"/>
    </svg>
  )
}

function WindowIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/>
    </svg>
  )
}

function ToolIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,7 12,13 2,7"/>
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

export default App
