export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="nav-logo">
          Auditores<span>&amp;</span>Asesores <span>SPA</span>
        </div>
        <ul className="nav-links">
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#profesional">Equipo</a></li>
          <li><a href="#por-que">¿Por qué nosotros?</a></li>
          <li><a href="#contacto" className="nav-cta">Contacto</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">Firma Multidisciplinaria · Concepción, Chile</div>
          <h1>
            Tu empresa,<br />
            <span>en buenas</span><br />
            manos.
          </h1>
          <p className="hero-sub">
            Soluciones integrales en auditoría, contabilidad, asesoría legal y gestión laboral.
            Acompañamos a startups y empresas en cada etapa de su crecimiento.
          </p>
          <div className="hero-btns">
            <a href="#servicios" className="btn-primary">Ver servicios</a>
            <a href="#contacto" className="btn-outline">Contáctanos</a>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-avatar">LH</div>
          <div className="hero-card-info">
            <h3>Luis Hidalgo Meza</h3>
            <p>Ing. Comercial · Contador Auditor</p>
            <span className="contact-chip">📞 (56) 9 28765526</span>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="stats-bar">
        <div className="stat">
          <div className="stat-num">2<span>+</span></div>
          <div className="stat-label">Ámbitos de servicio</div>
        </div>
        <div className="stat">
          <div className="stat-num">15<span>+</span></div>
          <div className="stat-label">Servicios disponibles</div>
        </div>
        <div className="stat">
          <div className="stat-num">100<span>%</span></div>
          <div className="stat-label">Compromiso</div>
        </div>
        <div className="stat">
          <div className="stat-num">24<span>/7</span></div>
          <div className="stat-label">Asesoría disponible</div>
        </div>
      </div>

      {/* SERVICIOS */}
      <section id="servicios">
        <div className="section-tag">Lo que ofrecemos</div>
        <h2 className="section-title">Nuestros <span>Servicios</span></h2>
        <p className="section-desc">
          Cubrimos todas las necesidades de tu empresa con soluciones profesionales en dos grandes áreas de acción.
        </p>

        <div className="services-grid">
          {/* Card 1: Legal y Laboral */}
          <div className="service-card">
            <div className="card-header">
              <div className="card-icon">⚖️</div>
              <h3>Ámbito Legal<br />y Laboral</h3>
              <p>Formalizamos, protegemos y gestionamos el marco legal de tu empresa.</p>
            </div>
            <div className="card-body">
              <ul className="service-list">
                <li>Redacción de escritura de constitución</li>
                <li>Modificación de estatutos</li>
                <li>Apertura de Libros de Accionistas</li>
                <li>Acuerdos con Dueños o Accionistas</li>
                <li>Confección de contratos de trabajo</li>
                <li>Confección de anexos al contrato de trabajo</li>
                <li>Gestión y tramitación de licencias médicas</li>
                <li>Control de asistencias</li>
                <li>Control de vacaciones proporcionales</li>
                <li>Obtención de certificados laborales y previsionales</li>
                <li>Obtención de certificado de cumplimiento de obligaciones laborales</li>
                <li>Obtención de certificado de cotizaciones previsionales mensuales</li>
                <li>Gestiones en Dirección del Trabajo</li>
                <li>Obtención de certificados de deudas vigentes</li>
              </ul>
            </div>
          </div>

          {/* Card 2: Financiero y Contable */}
          <div className="service-card">
            <div className="card-header">
              <div className="card-icon">📊</div>
              <h3>Ámbito Financiero<br />y Contable</h3>
              <p>Mantenemos la salud financiera de tu empresa con reportes periódicos y análisis estratégico.</p>
            </div>
            <div className="card-body">
              <ul className="service-list">
                <li>Asesoría en determinaciones contables</li>
                <li>Elaboración de libros contables</li>
                <li>Análisis de cuentas contables</li>
                <li>Elaboración de Estados Financieros</li>
                <li>Elaboración de flujos de cajas</li>
                <li>Elaboración de flujos proyectados de cajas</li>
                <li>Determinación de punto de equilibrio</li>
                <li>Confección de liquidaciones de sueldos</li>
                <li>Creación de nómina de trabajadores y declaración de imposiciones mensuales</li>
                <li>Confección de libro de remuneraciones electrónicos en Dirección del Trabajo</li>
                <li>Cálculo de finiquitos laborales</li>
                <li>Confección de auxiliares contables</li>
                <li>Elaboración de informes financieros</li>
                <li>Determinación e interpretación de análisis financiero</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESIONAL */}
      <section id="profesional">
        <div className="about-inner">
          <div className="about-text">
            <div className="section-tag" style={{ color: "var(--accent)" }}>Nuestro Equipo</div>
            <h2 className="section-title" style={{ color: "white" }}>
              Profesional<br /><span>de confianza</span>
            </h2>
            <p className="section-desc">
              Somos una firma multidisciplinaria dedicada a entregar soluciones de alto nivel,
              con un equipo comprometido con el éxito de cada cliente.
            </p>
            <div className="about-info-grid">
              <div className="info-chip">
                <div className="label">Carrera</div>
                <div className="value">Ing. Comercial</div>
              </div>
              <div className="info-chip">
                <div className="label">Especialidad</div>
                <div className="value">Contador Auditor</div>
              </div>
              <div className="info-chip">
                <div className="label">Ubicación</div>
                <div className="value">Concepción, Chile</div>
              </div>
              <div className="info-chip">
                <div className="label">Empresa</div>
                <div className="value">Auditores y Asesores SPA</div>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="profile-box">
              <div className="profile-avatar">LH</div>
              <div className="profile-name">Luis Hidalgo Meza</div>
              <div className="profile-title">Ingeniero Comercial · Contador Auditor</div>
              <div className="profile-contacts">
                <div className="contact-row">
                  <span className="c-icon">📱</span>
                  <span>(56) 9 28765526</span>
                </div>
                <div className="contact-row">
                  <span className="c-icon">✉️</span>
                  <span>luishidalgo.adm@gmail.com</span>
                </div>
                <div className="contact-row">
                  <span className="c-icon">📸</span>
                  <span>@auditores_asesoresspa</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POR QUÉ */}
      <section id="por-que">
        <div style={{ textAlign: "center" }}>
          <div className="section-tag">Nuestros diferenciadores</div>
          <h2 className="section-title">¿Por qué <span>elegirnos?</span></h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Nos distingue nuestro enfoque integral, la dedicación personalizada
            y el compromiso con los resultados de cada cliente.
          </p>
        </div>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">🎯</div>
            <h4>Enfoque Integral</h4>
            <p>Cubrimos aspectos contables, financieros, legales y laborales en una sola firma.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🚀</div>
            <h4>Apoyo a Startups</h4>
            <p>Acompañamos desde la constitución de tu empresa hasta su pleno funcionamiento.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">📋</div>
            <h4>Reportes Periódicos</h4>
            <p>Mantén el control de tu empresa con informes financieros y análisis continuos.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🤝</div>
            <h4>Trato Personalizado</h4>
            <p>Cada cliente es único. Adaptamos nuestros servicios a tu realidad empresarial.</p>
          </div>
        </div>
      </section>

      {/* CONTACTO / CTA */}
      <section id="contacto">
        <div className="cta-inner">
          <div className="section-tag">Hablemos</div>
          <h2 className="section-title" style={{ color: "white" }}>
            ¿Listo para dar<br /><span>el siguiente paso?</span>
          </h2>
          <p className="section-desc">
            Contáctanos hoy y recibe una asesoría inicial. Estamos aquí para ayudarte a hacer crecer tu negocio.
          </p>

          <div className="contact-cards">
            <div className="contact-card">
              <div className="cc-label">📱 Teléfono / WhatsApp</div>
              <div className="cc-value">
                <a href="tel:+56928765526">(56) 92876-5526</a>
              </div>
            </div>
            <div className="contact-card">
              <div className="cc-label">✉️ Correo electrónico</div>
              <div className="cc-value">
                <a href="mailto:meza.luis0905@gmail.com">meza.luis0905@gmail.com</a>
              </div>
            </div>
            <div className="contact-card">
              <div className="cc-label">📸 Instagram</div>
              <div className="cc-value">
                <a
                  href="https://instagram.com/auditores_asesoresspa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @auditores_asesoresspa
                </a>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/56928765526?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20asesor%C3%ADa."
            className="whatsapp-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 &nbsp;Escribir por WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        © 2025 <span>Auditores y Asesores SPA</span> · Todos los derechos reservados · Concepción, Chile
      </footer>
    </>
  );
}
