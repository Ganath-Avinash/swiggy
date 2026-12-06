import { useState } from 'react'
import { ArrowRight, Building2, CheckCircle2, GraduationCap, Info, Loader2, MapPin, Phone, ShieldCheck, User, Wifi } from 'lucide-react'
import { AMRITA_CAMPUS, COLLEGES } from '../data/catalog.js'
import { SWIGGY_MCP_ENDPOINTS } from '../services/swiggyMcp.js'

const HOSTEL_BLOCKS = [
  'B-Block Boys Hostel',
  'A-Block Boys Hostel',
  'C-Block Boys Hostel',
  'Girls Hostel · Main Block',
  'Day Scholar · Hostel Gate Desk',
]

export default function StudentLogin({ initialProfile, onSubmit, LogoComponent }) {
  const [name, setName] = useState(initialProfile?.name || 'Aarav Mehta')
  const [phone, setPhone] = useState(initialProfile?.phone || '9876543210')
  const [collegeId, setCollegeId] = useState(initialProfile?.collegeId || AMRITA_CAMPUS.id)
  const [hostel, setHostel] = useState(initialProfile?.hostel || HOSTEL_BLOCKS[0])
  const [room, setRoom] = useState(initialProfile?.room || 'B-204')
  const [showMcpAdvanced, setShowMcpAdvanced] = useState(false)
  const [mcpEnabled, setMcpEnabled] = useState(false)
  const [proxyBaseUrl, setProxyBaseUrl] = useState('http://localhost:8787/mcp')
  const [oauthToken, setOauthToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const selectedCollege = COLLEGES.find((c) => c.id === collegeId) || COLLEGES[0]
  const isSupported = selectedCollege.supported

  const handleSubmit = async (e) => {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanPhone = phone.replace(/\D/g, '')
    if (cleanName.length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (!isSupported) {
      setError('Campus Pool is currently live only for Amrita Vishwa Vidyapeetham, Chennai Campus. Switch your college below to continue.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await onSubmit(
        {
          name: cleanName,
          phone: cleanPhone,
          collegeId: selectedCollege.id,
          collegeName: selectedCollege.name,
          hostel,
          room: room.trim() || 'Gate Pickup',
        },
        mcpEnabled ? { enabled: true, proxyBaseUrl: proxyBaseUrl.trim(), oauthToken: oauthToken.trim() } : null,
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-overlay" role="dialog" aria-label="Student Campus Pool Login">
      <div className="login-card">
        <div className="login-brand-row">
          <LogoComponent />
          <span className="login-zone-pill"><MapPin size={12} /> 25 km Campus Radius</span>
        </div>

        <div className="login-header">
          <span className="section-kicker">STUDENT CAMPUS POOL SIGN-IN</span>
          <h1>Fetch city food &amp; Instamart for your hostel.</h1>
          <p>
            Enter your student details so we can check nearby kitchens &amp; Instamart pods within <strong>25 km</strong> and print your hostel container label.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-grid-two">
            <label className="login-field">
              <span><User size={13} /> Student Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Mehta"
                required
              />
            </label>
            <label className="login-field">
              <span><Phone size={13} /> Mobile Number</span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="10-digit mobile"
                required
              />
            </label>
          </div>

          <label className="login-field">
            <span><GraduationCap size={13} /> College / Campus</span>
            <select value={collegeId} onChange={(e) => { setCollegeId(e.target.value); setError('') }}>
              {COLLEGES.map((college) => (
                <option key={college.id} value={college.id}>
                  {college.name} — {college.supported ? 'LIVE (25 km Pool)' : 'Waitlist'}
                </option>
              ))}
            </select>
          </label>

          {!isSupported ? (
            <div className="login-college-alert">
              <Info size={16} />
              <div>
                <b>Pilot restricted to Amrita Chennai Campus</b>
                <p>Swiggy MCP requires user-scoped OAuth 2.1 PKCE for arbitrary locations. Live Campus Pool data is currently configured for <strong>Amrita Vishwa Vidyapeetham, Chennai (Vengal)</strong>.</p>
                <button
                  type="button"
                  className="switch-amrita-btn"
                  onClick={() => { setCollegeId(AMRITA_CAMPUS.id); setError('') }}
                >
                  Switch to Amrita Chennai Campus <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ) : (
            <div className="login-grid-two">
              <label className="login-field">
                <span><Building2 size={13} /> Hostel Block</span>
                <select value={hostel} onChange={(e) => setHostel(e.target.value)}>
                  {HOSTEL_BLOCKS.map((block) => (
                    <option key={block} value={block}>{block}</option>
                  ))}
                </select>
              </label>
              <label className="login-field">
                <span>Room / Label ID</span>
                <input
                  type="text"
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  placeholder="e.g. B-204"
                  maxLength={16}
                />
              </label>
            </div>
          )}

          <div className="mcp-box">
            <button
              type="button"
              className="mcp-toggle-btn"
              onClick={() => setShowMcpAdvanced((v) => !v)}
            >
              <span><Wifi size={14} /> Swiggy MCP Connector (Optional · Free Local OAuth)</span>
              <small>{showMcpAdvanced ? 'Hide' : 'Configure'}</small>
            </button>
            {showMcpAdvanced && (
              <div className="mcp-panel-body">
                <p>
                  Swiggy Builders Club provides free local prototyping via <code>{SWIGGY_MCP_ENDPOINTS.food}</code> and <code>{SWIGGY_MCP_ENDPOINTS.instamart}</code> (OAuth 2.1 PKCE). Without a local OAuth proxy, Campus Pool automatically uses the verified Amrita Vengal 25 km feed.
                </p>
                <label className="mcp-checkbox">
                  <input type="checkbox" checked={mcpEnabled} onChange={(e) => setMcpEnabled(e.target.checked)} />
                  <span>Try live local Swiggy MCP bridge first</span>
                </label>
                {mcpEnabled && (
                  <div className="login-grid-two">
                    <label className="login-field">
                      <span>Local MCP Proxy Base URL</span>
                      <input type="url" value={proxyBaseUrl} onChange={(e) => setProxyBaseUrl(e.target.value)} />
                    </label>
                    <label className="login-field">
                      <span>Swiggy OAuth Bearer Token</span>
                      <input type="password" value={oauthToken} onChange={(e) => setOauthToken(e.target.value)} placeholder="Paste token" />
                    </label>
                  </div>
                )}
              </div>
            )}
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="button button-orange button-full login-submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={17} className="spin-icon" />
                Fetching nearby Food &amp; Instamart (≤ 25 km)...
              </>
            ) : (
              <>
                Fetch Nearby Food &amp; Instamart <ArrowRight size={17} />
              </>
            )}
          </button>

          <div className="login-trust-row">
            <span><ShieldCheck size={14} /> No payment until 10 students join</span>
            <span><CheckCircle2 size={14} /> Labelled hostel pickup</span>
          </div>
        </form>
      </div>
    </div>
  )
}
